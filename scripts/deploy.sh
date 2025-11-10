#!/bin/bash

# UniERP Production Deployment Script
# This script handles the complete deployment of UniERP system

set -euo pipefail

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
ENVIRONMENT=${ENVIRONMENT:-production}
NAMESPACE="unierp-${ENVIRONMENT}"
DOCKER_REGISTRY=${DOCKER_REGISTRY:-ghcr.io}
IMAGE_TAG=${IMAGE_TAG:-latest}
BACKUP_ENABLED=${BACKUP_ENABLED:-true}

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Function to check prerequisites
check_prerequisites() {
    print_info "Checking prerequisites..."
    
    # Check if required tools are installed
    local tools=("docker" "kubectl" "helm" "terraform")
    for tool in "${tools[@]}"; do
        if ! command -v "$tool" &> /dev/null; then
            print_error "$tool is not installed or not in PATH"
            exit 1
        fi
    done
    
    # Check if kubectl is configured
    if ! kubectl cluster-info &> /dev/null; then
        print_error "kubectl is not configured or cluster is not accessible"
        exit 1
    fi
    
    # Check if Docker is running
    if ! docker info &> /dev/null; then
        print_error "Docker is not running"
        exit 1
    fi
    
    print_status "Prerequisites check passed"
}

# Function to create namespace if it doesn't exist
create_namespace() {
    print_info "Creating namespace: $NAMESPACE"
    
    if kubectl get namespace "$NAMESPACE" &> /dev/null; then
        print_warning "Namespace $NAMESPACE already exists"
    else
        kubectl create namespace "$NAMESPACE"
        kubectl label namespace "$NAMESPACE" environment="$ENVIRONMENT"
        print_status "Namespace $NAMESPACE created"
    fi
}

# Function to deploy secrets
deploy_secrets() {
    print_info "Deploying secrets..."
    
    # Check if secrets exist
    if kubectl get secret unierp-secrets -n "$NAMESPACE" &> /dev/null; then
        print_warning "Secrets already exist, skipping creation"
        return
    fi
    
    # Create secrets from environment variables or prompt user
    local database_url="${DATABASE_URL:-}"
    local nextauth_secret="${NEXTAUTH_SECRET:-}"
    local redis_url="${REDIS_URL:-}"
    
    if [[ -z "$database_url" ]]; then
        read -rsp "Enter DATABASE_URL: " database_url
        echo
    fi
    
    if [[ -z "$nextauth_secret" ]]; then
        read -rsp "Enter NEXTAUTH_SECRET: " nextauth_secret
        echo
    fi
    
    if [[ -z "$redis_url" ]]; then
        read -rsp "Enter REDIS_URL: " redis_url
        echo
    fi
    
    kubectl create secret generic unierp-secrets \
        --from-literal=database-url="$database_url" \
        --from-literal=nextauth-secret="$nextauth_secret" \
        --from-literal=redis-url="$redis_url" \
        -n "$NAMESPACE"
    
    print_status "Secrets deployed"
}

# Function to deploy infrastructure with Terraform
deploy_infrastructure() {
    print_info "Deploying infrastructure with Terraform..."
    
    cd infrastructure
    
    # Initialize Terraform
    terraform init
    
    # Plan deployment
    terraform plan -var="environment=$ENVIRONMENT" -out=tfplan
    
    # Apply deployment
    terraform apply tfplan
    
    cd ..
    
    print_status "Infrastructure deployed"
}

# Function to build and push Docker images
build_and_push_images() {
    print_info "Building and pushing Docker images..."
    
    local apps=("web" "admin-portal" "student-portal" "faculty-portal" "parent-portal" "worker")
    
    for app in "${apps[@]}"; do
        print_info "Building $app..."
        
        local image_name="$DOCKER_REGISTRY/unierp-$app:$IMAGE_TAG"
        
        # Build image
        docker build -f "apps/$app/Dockerfile" -t "$image_name" .
        
        # Push image
        docker push "$image_name"
        
        print_status "$app image built and pushed"
    done
}

# Function to create database backup before deployment
create_backup() {
    if [[ "$BACKUP_ENABLED" == "true" ]]; then
        print_info "Creating database backup..."
        
        # Run backup job
        kubectl create job --from=cronjob/backup-job "backup-pre-deploy-$(date +%s)" -n "$NAMESPACE"
        
        # Wait for backup to complete
        kubectl wait --for=condition=complete job "backup-pre-deploy-$(date +%s)" -n "$NAMESPACE" --timeout=600s
        
        print_status "Database backup completed"
    else
        print_warning "Backup disabled, skipping..."
    fi
}

# Function to deploy applications
deploy_applications() {
    print_info "Deploying applications..."
    
    # Substitute environment variables in deployment files
    envsubst < "k8s/$ENVIRONMENT/deployment.yaml" | kubectl apply -f -
    
    # Wait for deployments to be ready
    local deployments=("unierp-web" "unierp-admin" "unierp-student" "unierp-faculty" "unierp-parent" "unierp-worker")
    
    for deployment in "${deployments[@]}"; do
        print_info "Waiting for $deployment to be ready..."
        kubectl rollout status deployment/"$deployment" -n "$NAMESPACE" --timeout=600s
        print_status "$deployment is ready"
    done
}

# Function to deploy monitoring stack
deploy_monitoring() {
    print_info "Deploying monitoring stack..."
    
    # Deploy Prometheus
    helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
    helm repo update
    
    helm upgrade --install prometheus prometheus-community/kube-prometheus-stack \
        --namespace monitoring \
        --create-namespace \
        --values monitoring/prometheus-values.yaml \
        --wait
    
    # Deploy custom dashboards
    kubectl apply -f monitoring/grafana/dashboards/ -n monitoring
    
    print_status "Monitoring stack deployed"
}

# Function to run health checks
run_health_checks() {
    print_info "Running health checks..."
    
    local services=("unierp-web-service" "unierp-admin-service" "unierp-student-service" "unierp-faculty-service" "unierp-parent-service")
    
    for service in "${services[@]}"; do
        local service_ip
        service_ip=$(kubectl get service "$service" -n "$NAMESPACE" -o jsonpath='{.spec.clusterIP}')
        
        if curl -f "http://$service_ip/api/health" &> /dev/null; then
            print_status "$service health check passed"
        else
            print_error "$service health check failed"
            exit 1
        fi
    done
}

# Function to run smoke tests
run_smoke_tests() {
    print_info "Running smoke tests..."
    
    # Get ingress URL
    local ingress_url
    ingress_url=$(kubectl get ingress unierp-ingress -n "$NAMESPACE" -o jsonpath='{.spec.rules[0].host}')
    
    # Run basic connectivity tests
    if curl -f "https://$ingress_url" &> /dev/null; then
        print_status "Main application smoke test passed"
    else
        print_error "Main application smoke test failed"
        exit 1
    fi
    
    # Run API tests
    if curl -f "https://$ingress_url/api/health" &> /dev/null; then
        print_status "API smoke test passed"
    else
        print_error "API smoke test failed"
        exit 1
    fi
}

# Function to setup CDN and DNS
setup_cdn() {
    print_info "Setting up CDN and DNS..."
    
    # Apply Terraform CDN configuration
    cd infrastructure
    terraform apply -target=aws_cloudfront_distribution.main -auto-approve
    cd ..
    
    print_status "CDN setup completed"
}

# Function to cleanup old resources
cleanup_old_resources() {
    print_info "Cleaning up old resources..."
    
    # Remove old ReplicaSets
    kubectl delete replicaset --all -n "$NAMESPACE" --cascade=orphan
    
    # Remove old Docker images
    docker image prune -af --filter "until=72h"
    
    print_status "Cleanup completed"
}

# Function to send deployment notification
send_notification() {
    local status=$1
    local message="UniERP deployment to $ENVIRONMENT: $status"
    
    if [[ -n "${SLACK_WEBHOOK_URL:-}" ]]; then
        curl -X POST -H 'Content-type: application/json' \
            --data "{\"text\":\"$message\"}" \
            "$SLACK_WEBHOOK_URL"
    fi
    
    if [[ -n "${DISCORD_WEBHOOK_URL:-}" ]]; then
        curl -X POST -H 'Content-type: application/json' \
            --data "{\"content\":\"$message\"}" \
            "$DISCORD_WEBHOOK_URL"
    fi
}

# Function to rollback deployment
rollback_deployment() {
    print_error "Deployment failed, initiating rollback..."
    
    local deployments=("unierp-web" "unierp-admin" "unierp-student" "unierp-faculty" "unierp-parent" "unierp-worker")
    
    for deployment in "${deployments[@]}"; do
        kubectl rollout undo deployment/"$deployment" -n "$NAMESPACE"
        kubectl rollout status deployment/"$deployment" -n "$NAMESPACE"
    done
    
    print_status "Rollback completed"
    send_notification "FAILED (Rolled back)"
}

# Main deployment function
main() {
    print_info "Starting UniERP deployment to $ENVIRONMENT environment..."
    print_info "Image tag: $IMAGE_TAG"
    print_info "Namespace: $NAMESPACE"
    
    # Trap errors and rollback
    trap rollback_deployment ERR
    
    # Run deployment steps
    check_prerequisites
    create_namespace
    deploy_secrets
    
    if [[ "$ENVIRONMENT" == "production" ]]; then
        deploy_infrastructure
        setup_cdn
    fi
    
    build_and_push_images
    create_backup
    deploy_applications
    
    if [[ "$ENVIRONMENT" == "production" ]]; then
        deploy_monitoring
    fi
    
    run_health_checks
    run_smoke_tests
    cleanup_old_resources
    
    print_status "Deployment completed successfully!"
    send_notification "SUCCESS"
    
    # Display access information
    echo
    print_info "Access URLs:"
    local ingress_url
    ingress_url=$(kubectl get ingress unierp-ingress -n "$NAMESPACE" -o jsonpath='{.spec.rules[0].host}')
    echo "Main Portal: https://$ingress_url"
    echo "Admin Portal: https://admin.$ingress_url"
    echo "Student Portal: https://student.$ingress_url"
    echo "Faculty Portal: https://faculty.$ingress_url"
    echo "Parent Portal: https://parent.$ingress_url"
    
    if [[ "$ENVIRONMENT" == "production" ]]; then
        echo "Monitoring: https://grafana.$ingress_url"
        echo "Prometheus: https://prometheus.$ingress_url"
    fi
}

# Script entry point
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi
