#!/bin/bash

# College ERP System Setup Script
echo "🚀 Setting up College ERP System..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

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

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

print_status "Node.js version check passed: $(node -v)"

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    print_warning "pnpm is not installed. Installing pnpm..."
    npm install -g pnpm
fi

print_status "pnpm is available: $(pnpm -v)"

# Install dependencies
print_info "Installing dependencies..."
pnpm install

if [ $? -ne 0 ]; then
    print_error "Failed to install dependencies"
    exit 1
fi

print_status "Dependencies installed successfully"

# Check if .env file exists
if [ ! -f ".env" ]; then
    print_warning ".env file not found. Creating from .env.example..."
    cp .env.example .env
    print_info "Please update the .env file with your configuration"
fi

# Check if PostgreSQL is running
if command -v psql &> /dev/null; then
    print_status "PostgreSQL is available"
else
    print_warning "PostgreSQL not found. Please install and configure PostgreSQL"
    print_info "You can use Docker: docker run --name postgres-erp -e POSTGRES_PASSWORD=password -d -p 5432:5432 postgres"
fi

# Generate Prisma client
print_info "Generating Prisma client..."
pnpm exec prisma generate

if [ $? -ne 0 ]; then
    print_error "Failed to generate Prisma client"
    exit 1
fi

print_status "Prisma client generated successfully"

# Push database schema
print_info "Pushing database schema..."
pnpm exec prisma db push

if [ $? -ne 0 ]; then
    print_warning "Failed to push database schema. Make sure PostgreSQL is running and DATABASE_URL is correct in .env"
else
    print_status "Database schema pushed successfully"
fi

# Run database setup script
print_info "Setting up initial data..."
pnpm exec ts-node scripts/setup-database.ts

if [ $? -ne 0 ]; then
    print_warning "Failed to setup initial data. You can run this manually later."
else
    print_status "Initial data setup completed"
fi

# Build the project
print_info "Building the project..."
pnpm build

if [ $? -ne 0 ]; then
    print_warning "Build failed. You can fix issues and run 'pnpm build' manually."
else
    print_status "Project built successfully"
fi

echo ""
echo "🎉 College ERP System setup completed!"
echo ""
echo "📋 Next steps:"
echo "1. Update .env file with your database and service configurations"
echo "2. Start the development server: pnpm dev"
echo "3. Access the application at http://localhost:3000"
echo ""
echo "🔑 Default login credentials:"
echo "Admin: admin@college.edu / admin123"
echo "Faculty: faculty@college.edu / faculty123"
echo "Student: student@college.edu / student123"
echo "Parent: parent@college.edu / parent123"
echo ""
echo "📚 Available portals:"
echo "• Main Portal: http://localhost:3000"
echo "• Admin Portal: http://localhost:3000/admin-portal"
echo "• Student Portal: http://localhost:3000/student-portal"
echo "• Faculty Portal: http://localhost:3000/faculty-portal"
echo "• Parent Portal: http://localhost:3000/parent-portal"
echo ""
echo "🛠️ Useful commands:"
echo "• Start development: pnpm dev"
echo "• Build project: pnpm build"
echo "• Database studio: pnpm exec prisma studio"
echo "• Reset database: pnpm exec prisma db push --force-reset"
echo ""
print_status "Setup complete! Happy coding! 🚀"
