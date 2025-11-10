import { prisma } from './prisma'
import { TenantContext } from './multi-tenant'

// Performance Metrics Types
export interface PerformanceMetric {
  id: string
  name: string
  description: string
  category: MetricCategory
  type: MetricType
  formula: string
  target?: number
  unit: string
  frequency: UpdateFrequency
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface MetricValue {
  id: string
  metricId: string
  value: number
  timestamp: Date
  period: string
  metadata?: Record<string, any>
}

export interface KPIDashboard {
  id: string
  name: string
  description: string
  metrics: KPIWidget[]
  layout: DashboardLayout
  permissions: string[]
  isDefault: boolean
}

export interface KPIWidget {
  id: string
  metricId: string
  title: string
  visualization: VisualizationType
  position: WidgetPosition
  config: WidgetConfig
  alerts: AlertConfig[]
}

export interface AlertConfig {
  id: string
  condition: AlertCondition
  threshold: number
  severity: AlertSeverity
  recipients: string[]
  isActive: boolean
}

export interface PerformanceReport {
  id: string
  title: string
  period: ReportPeriod
  metrics: MetricSummary[]
  insights: string[]
  recommendations: string[]
  generatedAt: Date
}

export interface MetricSummary {
  metricId: string
  name: string
  currentValue: number
  previousValue: number
  change: number
  trend: TrendDirection
  status: MetricStatus
}

export enum MetricCategory {
  ACADEMIC = 'academic',
  FINANCIAL = 'financial',
  OPERATIONAL = 'operational',
  STUDENT_ENGAGEMENT = 'student_engagement',
  FACULTY_PERFORMANCE = 'faculty_performance',
  INFRASTRUCTURE = 'infrastructure'
}

export enum MetricType {
  COUNT = 'count',
  PERCENTAGE = 'percentage',
  RATIO = 'ratio',
  AVERAGE = 'average',
  SUM = 'sum',
  RATE = 'rate'
}

export enum UpdateFrequency {
  REAL_TIME = 'real_time',
  HOURLY = 'hourly',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly'
}

export enum VisualizationType {
  NUMBER = 'number',
  GAUGE = 'gauge',
  PROGRESS = 'progress',
  TREND = 'trend',
  CHART = 'chart'
}

export enum AlertCondition {
  GREATER_THAN = 'gt',
  LESS_THAN = 'lt',
  EQUALS = 'eq',
  CHANGE_GREATER = 'change_gt',
  CHANGE_LESS = 'change_lt'
}

export enum AlertSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum TrendDirection {
  UP = 'up',
  DOWN = 'down',
  STABLE = 'stable'
}

export enum MetricStatus {
  EXCELLENT = 'excellent',
  GOOD = 'good',
  WARNING = 'warning',
  CRITICAL = 'critical'
}

export enum ReportPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly'
}

// Performance Metrics Service
export class PerformanceMetricsService {
  private static instance: PerformanceMetricsService

  private constructor() {}

  static getInstance(): PerformanceMetricsService {
    if (!PerformanceMetricsService.instance) {
      PerformanceMetricsService.instance = new PerformanceMetricsService()
    }
    return PerformanceMetricsService.instance
  }

  // Metric Management
  async createMetric(metricData: Omit<PerformanceMetric, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const metric = await prisma.performanceMetric.create({
        data: {
          tenantId,
          name: metricData.name,
          description: metricData.description,
          category: metricData.category,
          type: metricData.type,
          formula: metricData.formula,
          target: metricData.target,
          unit: metricData.unit,
          frequency: metricData.frequency,
          isActive: metricData.isActive
        }
      })

      return metric.id
    } catch (error) {
      console.error('Error creating metric:', error)
      throw error
    }
  }

  async getMetrics(category?: MetricCategory): Promise<PerformanceMetric[]> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) return []

      const metrics = await prisma.performanceMetric.findMany({
        where: {
          tenantId,
          isActive: true,
          ...(category && { category })
        },
        orderBy: { name: 'asc' }
      })

      return metrics.map(this.mapPrismaMetric)
    } catch (error) {
      console.error('Error getting metrics:', error)
      return []
    }
  }

  // Metric Calculation
  async calculateMetric(metricId: string, period?: string): Promise<number> {
    try {
      const metric = await prisma.performanceMetric.findUnique({
        where: { id: metricId }
      })

      if (!metric) throw new Error('Metric not found')

      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      return await this.executeMetricFormula(metric.formula, tenantId, period)
    } catch (error) {
      console.error('Error calculating metric:', error)
      return 0
    }
  }

  private async executeMetricFormula(formula: string, tenantId: string, period?: string): Promise<number> {
    try {
      // Parse and execute the formula
      // This is a simplified implementation - in production, you'd use a proper formula parser
      
      const formulaMap: Record<string, () => Promise<number>> = {
        'total_students': () => this.getTotalStudents(tenantId),
        'active_students': () => this.getActiveStudents(tenantId),
        'average_attendance': () => this.getAverageAttendance(tenantId, period),
        'fee_collection_rate': () => this.getFeeCollectionRate(tenantId, period),
        'student_faculty_ratio': () => this.getStudentFacultyRatio(tenantId),
        'course_completion_rate': () => this.getCourseCompletionRate(tenantId, period),
        'library_utilization': () => this.getLibraryUtilization(tenantId, period),
        'exam_pass_rate': () => this.getExamPassRate(tenantId, period)
      }

      const calculator = formulaMap[formula]
      return calculator ? await calculator() : 0
    } catch (error) {
      console.error('Error executing formula:', error)
      return 0
    }
  }

  // Individual metric calculations
  private async getTotalStudents(tenantId: string): Promise<number> {
    return await prisma.student.count({ where: { tenantId } })
  }

  private async getActiveStudents(tenantId: string): Promise<number> {
    return await prisma.student.count({ 
      where: { tenantId, status: 'ACTIVE' } 
    })
  }

  private async getAverageAttendance(tenantId: string, period?: string): Promise<number> {
    const whereClause: any = { tenantId }
    
    if (period) {
      const startDate = this.getPeriodStartDate(period)
      whereClause.date = { gte: startDate }
    }

    const result = await prisma.attendanceRecord.groupBy({
      by: ['studentId'],
      where: whereClause,
      _count: { status: true },
      _sum: { status: true } // Assuming status is 1 for present, 0 for absent
    })

    if (result.length === 0) return 0

    const totalRecords = result.reduce((sum, r) => sum + r._count.status, 0)
    const presentRecords = result.reduce((sum, r) => sum + (r._sum.status || 0), 0)

    return totalRecords > 0 ? (presentRecords / totalRecords) * 100 : 0
  }

  private async getFeeCollectionRate(tenantId: string, period?: string): Promise<number> {
    const whereClause: any = { tenantId }
    
    if (period) {
      const startDate = this.getPeriodStartDate(period)
      whereClause.dueDate = { gte: startDate }
    }

    const totalFees = await prisma.feeRecord.aggregate({
      where: whereClause,
      _sum: { amount: true }
    })

    const collectedFees = await prisma.feeRecord.aggregate({
      where: { ...whereClause, status: 'PAID' },
      _sum: { amount: true }
    })

    const total = totalFees._sum.amount || 0
    const collected = collectedFees._sum.amount || 0

    return total > 0 ? (collected / total) * 100 : 0
  }

  private async getStudentFacultyRatio(tenantId: string): Promise<number> {
    const studentCount = await prisma.student.count({ where: { tenantId } })
    const facultyCount = await prisma.faculty.count({ where: { tenantId } })

    return facultyCount > 0 ? studentCount / facultyCount : 0
  }

  private async getCourseCompletionRate(tenantId: string, period?: string): Promise<number> {
    const whereClause: any = { tenantId }
    
    if (period) {
      const startDate = this.getPeriodStartDate(period)
      whereClause.createdAt = { gte: startDate }
    }

    const totalEnrollments = await prisma.enrollment.count({ where: whereClause })
    const completedEnrollments = await prisma.enrollment.count({
      where: { ...whereClause, status: 'COMPLETED' }
    })

    return totalEnrollments > 0 ? (completedEnrollments / totalEnrollments) * 100 : 0
  }

  private async getLibraryUtilization(tenantId: string, period?: string): Promise<number> {
    const whereClause: any = { tenantId }
    
    if (period) {
      const startDate = this.getPeriodStartDate(period)
      whereClause.issueDate = { gte: startDate }
    }

    const totalBooks = await prisma.book.count({ where: { tenantId } })
    const issuedBooks = await prisma.libraryIssue.count({ where: whereClause })

    return totalBooks > 0 ? (issuedBooks / totalBooks) * 100 : 0
  }

  private async getExamPassRate(tenantId: string, period?: string): Promise<number> {
    const whereClause: any = { tenantId }
    
    if (period) {
      const startDate = this.getPeriodStartDate(period)
      whereClause.createdAt = { gte: startDate }
    }

    const totalResults = await prisma.examResult.count({ where: whereClause })
    const passedResults = await prisma.examResult.count({
      where: { ...whereClause, status: 'PASSED' }
    })

    return totalResults > 0 ? (passedResults / totalResults) * 100 : 0
  }

  // Metric Value Management
  async recordMetricValue(metricId: string, value: number, period: string, metadata?: Record<string, any>): Promise<void> {
    try {
      await prisma.metricValue.create({
        data: {
          metricId,
          value,
          period,
          timestamp: new Date(),
          metadata: metadata ? JSON.stringify(metadata) : null
        }
      })
    } catch (error) {
      console.error('Error recording metric value:', error)
    }
  }

  async getMetricValues(metricId: string, limit: number = 30): Promise<MetricValue[]> {
    try {
      const values = await prisma.metricValue.findMany({
        where: { metricId },
        orderBy: { timestamp: 'desc' },
        take: limit
      })

      return values.map(v => ({
        id: v.id,
        metricId: v.metricId,
        value: v.value,
        timestamp: v.timestamp,
        period: v.period,
        metadata: v.metadata ? JSON.parse(v.metadata) : undefined
      }))
    } catch (error) {
      console.error('Error getting metric values:', error)
      return []
    }
  }

  // KPI Dashboard
  async createKPIDashboard(dashboardData: Omit<KPIDashboard, 'id'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const dashboard = await prisma.kpiDashboard.create({
        data: {
          tenantId,
          name: dashboardData.name,
          description: dashboardData.description,
          metrics: JSON.stringify(dashboardData.metrics),
          layout: JSON.stringify(dashboardData.layout),
          permissions: dashboardData.permissions,
          isDefault: dashboardData.isDefault
        }
      })

      return dashboard.id
    } catch (error) {
      console.error('Error creating KPI dashboard:', error)
      throw error
    }
  }

  async getKPIDashboards(): Promise<KPIDashboard[]> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) return []

      const dashboards = await prisma.kpiDashboard.findMany({
        where: { tenantId },
        orderBy: { name: 'asc' }
      })

      return dashboards.map(d => ({
        id: d.id,
        name: d.name,
        description: d.description,
        metrics: JSON.parse(d.metrics || '[]'),
        layout: JSON.parse(d.layout || '{}'),
        permissions: d.permissions,
        isDefault: d.isDefault
      }))
    } catch (error) {
      console.error('Error getting KPI dashboards:', error)
      return []
    }
  }

  // Performance Reports
  async generatePerformanceReport(period: ReportPeriod): Promise<PerformanceReport> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const metrics = await this.getMetrics()
      const metricSummaries: MetricSummary[] = []

      for (const metric of metrics) {
        const currentValue = await this.calculateMetric(metric.id, this.getCurrentPeriod(period))
        const previousValue = await this.calculateMetric(metric.id, this.getPreviousPeriod(period))
        
        const change = previousValue > 0 ? ((currentValue - previousValue) / previousValue) * 100 : 0
        const trend = this.determineTrend(change)
        const status = this.determineStatus(currentValue, metric.target)

        metricSummaries.push({
          metricId: metric.id,
          name: metric.name,
          currentValue,
          previousValue,
          change,
          trend,
          status
        })
      }

      const insights = this.generateInsights(metricSummaries)
      const recommendations = this.generateRecommendations(metricSummaries)

      return {
        id: `report_${Date.now()}`,
        title: `Performance Report - ${period}`,
        period,
        metrics: metricSummaries,
        insights,
        recommendations,
        generatedAt: new Date()
      }
    } catch (error) {
      console.error('Error generating performance report:', error)
      throw error
    }
  }

  // Alert Management
  async checkAlerts(): Promise<void> {
    try {
      const dashboards = await this.getKPIDashboards()
      
      for (const dashboard of dashboards) {
        for (const widget of dashboard.metrics) {
          for (const alert of widget.alerts) {
            if (alert.isActive) {
              await this.evaluateAlert(widget.metricId, alert)
            }
          }
        }
      }
    } catch (error) {
      console.error('Error checking alerts:', error)
    }
  }

  private async evaluateAlert(metricId: string, alert: AlertConfig): Promise<void> {
    const currentValue = await this.calculateMetric(metricId)
    let shouldAlert = false

    switch (alert.condition) {
      case AlertCondition.GREATER_THAN:
        shouldAlert = currentValue > alert.threshold
        break
      case AlertCondition.LESS_THAN:
        shouldAlert = currentValue < alert.threshold
        break
      case AlertCondition.EQUALS:
        shouldAlert = currentValue === alert.threshold
        break
    }

    if (shouldAlert) {
      await this.triggerAlert(alert, currentValue)
    }
  }

  private async triggerAlert(alert: AlertConfig, value: number): Promise<void> {
    // Implementation would send notifications to recipients
    console.log(`Alert triggered: ${alert.severity} - Value: ${value}, Threshold: ${alert.threshold}`)
  }

  // Utility Methods
  private getPeriodStartDate(period: string): Date {
    const now = new Date()
    switch (period) {
      case 'today':
        return new Date(now.getFullYear(), now.getMonth(), now.getDate())
      case 'week':
        return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      case 'month':
        return new Date(now.getFullYear(), now.getMonth(), 1)
      case 'quarter':
        return new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1)
      case 'year':
        return new Date(now.getFullYear(), 0, 1)
      default:
        return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    }
  }

  private getCurrentPeriod(period: ReportPeriod): string {
    const now = new Date()
    switch (period) {
      case ReportPeriod.DAILY:
        return now.toISOString().split('T')[0]
      case ReportPeriod.WEEKLY:
        return `${now.getFullYear()}-W${this.getWeekNumber(now)}`
      case ReportPeriod.MONTHLY:
        return `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}`
      case ReportPeriod.QUARTERLY:
        return `${now.getFullYear()}-Q${Math.floor(now.getMonth() / 3) + 1}`
      case ReportPeriod.YEARLY:
        return now.getFullYear().toString()
      default:
        return 'current'
    }
  }

  private getPreviousPeriod(period: ReportPeriod): string {
    const now = new Date()
    switch (period) {
      case ReportPeriod.DAILY:
        const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000)
        return yesterday.toISOString().split('T')[0]
      case ReportPeriod.WEEKLY:
        const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        return `${lastWeek.getFullYear()}-W${this.getWeekNumber(lastWeek)}`
      case ReportPeriod.MONTHLY:
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)
        return `${lastMonth.getFullYear()}-${(lastMonth.getMonth() + 1).toString().padStart(2, '0')}`
      default:
        return 'previous'
    }
  }

  private getWeekNumber(date: Date): number {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1)
    const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7)
  }

  private determineTrend(change: number): TrendDirection {
    if (change > 5) return TrendDirection.UP
    if (change < -5) return TrendDirection.DOWN
    return TrendDirection.STABLE
  }

  private determineStatus(value: number, target?: number): MetricStatus {
    if (!target) return MetricStatus.GOOD
    
    const percentage = (value / target) * 100
    
    if (percentage >= 95) return MetricStatus.EXCELLENT
    if (percentage >= 80) return MetricStatus.GOOD
    if (percentage >= 60) return MetricStatus.WARNING
    return MetricStatus.CRITICAL
  }

  private generateInsights(metrics: MetricSummary[]): string[] {
    const insights: string[] = []
    
    const improvingMetrics = metrics.filter(m => m.trend === TrendDirection.UP).length
    const decliningMetrics = metrics.filter(m => m.trend === TrendDirection.DOWN).length
    
    if (improvingMetrics > decliningMetrics) {
      insights.push('Overall performance is trending positively with more metrics improving than declining.')
    } else if (decliningMetrics > improvingMetrics) {
      insights.push('Performance shows concerning trends with several metrics declining.')
    }
    
    const criticalMetrics = metrics.filter(m => m.status === MetricStatus.CRITICAL)
    if (criticalMetrics.length > 0) {
      insights.push(`${criticalMetrics.length} metrics require immediate attention.`)
    }
    
    return insights
  }

  private generateRecommendations(metrics: MetricSummary[]): string[] {
    const recommendations: string[] = []
    
    metrics.forEach(metric => {
      if (metric.status === MetricStatus.CRITICAL) {
        recommendations.push(`Immediate action required for ${metric.name} - current performance is significantly below target.`)
      } else if (metric.trend === TrendDirection.DOWN) {
        recommendations.push(`Monitor ${metric.name} closely as it shows a declining trend.`)
      }
    })
    
    return recommendations
  }

  private mapPrismaMetric(metric: any): PerformanceMetric {
    return {
      id: metric.id,
      name: metric.name,
      description: metric.description,
      category: metric.category,
      type: metric.type,
      formula: metric.formula,
      target: metric.target,
      unit: metric.unit,
      frequency: metric.frequency,
      isActive: metric.isActive,
      createdAt: metric.createdAt,
      updatedAt: metric.updatedAt
    }
  }
}

export {
  PerformanceMetricsService,
  PerformanceMetric,
  MetricValue,
  KPIDashboard,
  PerformanceReport,
  MetricCategory,
  MetricType,
  ReportPeriod,
  MetricStatus
}
