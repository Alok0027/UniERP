import { prisma } from './prisma'
import { TenantContext } from './multi-tenant'
import { AuditTrailService } from './audit-trail'

// Analytics Types
export interface DashboardWidget {
  id: string
  title: string
  type: WidgetType
  config: WidgetConfig
  position: WidgetPosition
  refreshInterval: number
  permissions: string[]
  isActive: boolean
}

export interface WidgetConfig {
  query: string
  chartType?: ChartType
  aggregation?: AggregationType
  filters?: FilterConfig[]
  groupBy?: string[]
  timeRange?: TimeRange
  customOptions?: Record<string, any>
}

export interface WidgetPosition {
  x: number
  y: number
  width: number
  height: number
}

export interface FilterConfig {
  field: string
  operator: FilterOperator
  value: any
  label?: string
}

export interface TimeRange {
  start: Date | string
  end: Date | string
  preset?: TimePreset
}

export interface MetricData {
  timestamp: Date
  value: number
  label?: string
  metadata?: Record<string, any>
}

export interface ChartData {
  labels: string[]
  datasets: ChartDataset[]
  options?: Record<string, any>
}

export interface ChartDataset {
  label: string
  data: number[]
  backgroundColor?: string | string[]
  borderColor?: string | string[]
  borderWidth?: number
  type?: ChartType
}

export interface KPIMetric {
  id: string
  name: string
  description: string
  value: number
  previousValue?: number
  target?: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  category: KPICategory
  lastUpdated: Date
}

export interface ReportTemplate {
  id: string
  name: string
  description: string
  category: string
  query: string
  parameters: ReportParameter[]
  schedule?: ReportSchedule
  format: ReportFormat[]
  recipients?: string[]
  isActive: boolean
}

export interface ReportParameter {
  name: string
  type: ParameterType
  label: string
  required: boolean
  defaultValue?: any
  options?: any[]
}

export interface ReportSchedule {
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly'
  time: string
  dayOfWeek?: number
  dayOfMonth?: number
  timezone: string
}

export enum WidgetType {
  METRIC = 'metric',
  CHART = 'chart',
  TABLE = 'table',
  GAUGE = 'gauge',
  MAP = 'map',
  TEXT = 'text',
  LIST = 'list'
}

export enum ChartType {
  LINE = 'line',
  BAR = 'bar',
  PIE = 'pie',
  DOUGHNUT = 'doughnut',
  AREA = 'area',
  SCATTER = 'scatter',
  RADAR = 'radar',
  HEATMAP = 'heatmap'
}

export enum AggregationType {
  COUNT = 'count',
  SUM = 'sum',
  AVG = 'avg',
  MIN = 'min',
  MAX = 'max',
  DISTINCT = 'distinct'
}

export enum FilterOperator {
  EQUALS = 'equals',
  NOT_EQUALS = 'not_equals',
  GREATER_THAN = 'gt',
  LESS_THAN = 'lt',
  GREATER_EQUAL = 'gte',
  LESS_EQUAL = 'lte',
  CONTAINS = 'contains',
  STARTS_WITH = 'starts_with',
  ENDS_WITH = 'ends_with',
  IN = 'in',
  NOT_IN = 'not_in',
  BETWEEN = 'between'
}

export enum TimePreset {
  LAST_HOUR = 'last_hour',
  LAST_24_HOURS = 'last_24_hours',
  LAST_7_DAYS = 'last_7_days',
  LAST_30_DAYS = 'last_30_days',
  LAST_90_DAYS = 'last_90_days',
  LAST_YEAR = 'last_year',
  THIS_MONTH = 'this_month',
  THIS_QUARTER = 'this_quarter',
  THIS_YEAR = 'this_year'
}

export enum KPICategory {
  ACADEMIC = 'academic',
  FINANCIAL = 'financial',
  OPERATIONAL = 'operational',
  ENGAGEMENT = 'engagement',
  PERFORMANCE = 'performance'
}

export enum ReportFormat {
  PDF = 'pdf',
  EXCEL = 'excel',
  CSV = 'csv',
  JSON = 'json'
}

export enum ParameterType {
  STRING = 'string',
  NUMBER = 'number',
  DATE = 'date',
  BOOLEAN = 'boolean',
  SELECT = 'select',
  MULTI_SELECT = 'multi_select'
}

// Analytics Service
export class AnalyticsService {
  private static instance: AnalyticsService
  private realtimeConnections: Map<string, WebSocket[]> = new Map()

  private constructor() {}

  static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService()
    }
    return AnalyticsService.instance
  }

  // Dashboard Management
  async createDashboard(name: string, description: string, widgets: DashboardWidget[]): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const dashboard = await prisma.dashboard.create({
        data: {
          tenantId,
          name,
          description,
          widgets: JSON.stringify(widgets),
          isActive: true
        }
      })

      await AuditTrailService.logEvent({
        userId: 'system',
        action: 'create_dashboard',
        resource: 'dashboard',
        resourceId: dashboard.id,
        newValues: { name, description, widgetCount: widgets.length }
      })

      return dashboard.id
    } catch (error) {
      console.error('Error creating dashboard:', error)
      throw error
    }
  }

  async getDashboards(userId?: string): Promise<any[]> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) return []

      const dashboards = await prisma.dashboard.findMany({
        where: {
          tenantId,
          isActive: true,
          ...(userId && { 
            OR: [
              { isPublic: true },
              { createdBy: userId }
            ]
          })
        },
        orderBy: { createdAt: 'desc' }
      })

      return dashboards.map(dashboard => ({
        ...dashboard,
        widgets: JSON.parse(dashboard.widgets || '[]')
      }))
    } catch (error) {
      console.error('Error getting dashboards:', error)
      return []
    }
  }

  // Widget Data Fetching
  async getWidgetData(widget: DashboardWidget): Promise<any> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      switch (widget.type) {
        case WidgetType.METRIC:
          return await this.getMetricData(widget.config, tenantId)
        case WidgetType.CHART:
          return await this.getChartData(widget.config, tenantId)
        case WidgetType.TABLE:
          return await this.getTableData(widget.config, tenantId)
        case WidgetType.GAUGE:
          return await this.getGaugeData(widget.config, tenantId)
        default:
          throw new Error(`Unsupported widget type: ${widget.type}`)
      }
    } catch (error) {
      console.error('Error getting widget data:', error)
      throw error
    }
  }

  private async getMetricData(config: WidgetConfig, tenantId: string): Promise<MetricData> {
    const query = this.buildQuery(config, tenantId)
    const result = await this.executeQuery(query)
    
    return {
      timestamp: new Date(),
      value: result[0]?.value || 0,
      label: config.customOptions?.label,
      metadata: result[0]
    }
  }

  private async getChartData(config: WidgetConfig, tenantId: string): Promise<ChartData> {
    const query = this.buildQuery(config, tenantId)
    const results = await this.executeQuery(query)
    
    const labels = results.map((r: any) => r.label || r.category || r.name)
    const data = results.map((r: any) => r.value || r.count)
    
    return {
      labels,
      datasets: [{
        label: config.customOptions?.label || 'Data',
        data,
        backgroundColor: this.generateColors(data.length),
        borderColor: this.generateColors(data.length, 0.8),
        borderWidth: 2
      }],
      options: config.customOptions
    }
  }

  private async getTableData(config: WidgetConfig, tenantId: string): Promise<any[]> {
    const query = this.buildQuery(config, tenantId)
    return await this.executeQuery(query)
  }

  private async getGaugeData(config: WidgetConfig, tenantId: string): Promise<{ value: number; max: number; min: number }> {
    const query = this.buildQuery(config, tenantId)
    const result = await this.executeQuery(query)
    
    return {
      value: result[0]?.value || 0,
      max: config.customOptions?.max || 100,
      min: config.customOptions?.min || 0
    }
  }

  // Query Building and Execution
  private buildQuery(config: WidgetConfig, tenantId: string): string {
    let query = config.query
    
    // Add tenant filter
    if (!query.toLowerCase().includes('where')) {
      query += ` WHERE tenantId = '${tenantId}'`
    } else {
      query = query.replace(/WHERE/i, `WHERE tenantId = '${tenantId}' AND`)
    }
    
    // Apply filters
    if (config.filters) {
      config.filters.forEach(filter => {
        query += ` AND ${this.buildFilterCondition(filter)}`
      })
    }
    
    // Apply time range
    if (config.timeRange) {
      const timeCondition = this.buildTimeCondition(config.timeRange)
      if (timeCondition) {
        query += ` AND ${timeCondition}`
      }
    }
    
    // Apply grouping
    if (config.groupBy && config.groupBy.length > 0) {
      query += ` GROUP BY ${config.groupBy.join(', ')}`
    }
    
    // Apply aggregation
    if (config.aggregation) {
      query = this.applyAggregation(query, config.aggregation)
    }
    
    return query
  }

  private buildFilterCondition(filter: FilterConfig): string {
    switch (filter.operator) {
      case FilterOperator.EQUALS:
        return `${filter.field} = '${filter.value}'`
      case FilterOperator.NOT_EQUALS:
        return `${filter.field} != '${filter.value}'`
      case FilterOperator.GREATER_THAN:
        return `${filter.field} > ${filter.value}`
      case FilterOperator.LESS_THAN:
        return `${filter.field} < ${filter.value}`
      case FilterOperator.CONTAINS:
        return `${filter.field} ILIKE '%${filter.value}%'`
      case FilterOperator.IN:
        return `${filter.field} IN (${Array.isArray(filter.value) ? filter.value.map(v => `'${v}'`).join(',') : `'${filter.value}'`})`
      case FilterOperator.BETWEEN:
        return `${filter.field} BETWEEN '${filter.value[0]}' AND '${filter.value[1]}'`
      default:
        return `${filter.field} = '${filter.value}'`
    }
  }

  private buildTimeCondition(timeRange: TimeRange): string {
    if (timeRange.preset) {
      const now = new Date()
      let startDate: Date
      
      switch (timeRange.preset) {
        case TimePreset.LAST_HOUR:
          startDate = new Date(now.getTime() - 60 * 60 * 1000)
          break
        case TimePreset.LAST_24_HOURS:
          startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000)
          break
        case TimePreset.LAST_7_DAYS:
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          break
        case TimePreset.LAST_30_DAYS:
          startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          break
        default:
          return ''
      }
      
      return `createdAt >= '${startDate.toISOString()}' AND createdAt <= '${now.toISOString()}'`
    }
    
    if (timeRange.start && timeRange.end) {
      return `createdAt >= '${timeRange.start}' AND createdAt <= '${timeRange.end}'`
    }
    
    return ''
  }

  private applyAggregation(query: string, aggregation: AggregationType): string {
    // This is a simplified implementation
    // In a real system, you'd parse and modify the SQL properly
    switch (aggregation) {
      case AggregationType.COUNT:
        return query.replace(/SELECT \*/, 'SELECT COUNT(*) as value')
      case AggregationType.SUM:
        return query.replace(/SELECT \*/, 'SELECT SUM(amount) as value')
      case AggregationType.AVG:
        return query.replace(/SELECT \*/, 'SELECT AVG(amount) as value')
      default:
        return query
    }
  }

  private async executeQuery(query: string): Promise<any[]> {
    try {
      // Use Prisma's raw query capability
      const result = await prisma.$queryRawUnsafe(query)
      return Array.isArray(result) ? result : [result]
    } catch (error) {
      console.error('Query execution error:', error)
      return []
    }
  }

  // KPI Management
  async getKPIs(category?: KPICategory): Promise<KPIMetric[]> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) return []

      // Calculate various KPIs
      const kpis: KPIMetric[] = []

      // Academic KPIs
      if (!category || category === KPICategory.ACADEMIC) {
        const totalStudents = await prisma.student.count({ where: { tenantId } })
        const activeStudents = await prisma.student.count({ 
          where: { tenantId, status: 'ACTIVE' } 
        })
        
        kpis.push({
          id: 'total_students',
          name: 'Total Students',
          description: 'Total number of enrolled students',
          value: totalStudents,
          unit: 'students',
          trend: 'up',
          category: KPICategory.ACADEMIC,
          lastUpdated: new Date()
        })

        kpis.push({
          id: 'active_students',
          name: 'Active Students',
          description: 'Number of currently active students',
          value: activeStudents,
          unit: 'students',
          trend: 'stable',
          category: KPICategory.ACADEMIC,
          lastUpdated: new Date()
        })
      }

      // Financial KPIs
      if (!category || category === KPICategory.FINANCIAL) {
        const totalRevenue = await prisma.feeRecord.aggregate({
          where: { tenantId, status: 'PAID' },
          _sum: { amount: true }
        })

        const pendingFees = await prisma.feeRecord.aggregate({
          where: { tenantId, status: 'PENDING' },
          _sum: { amount: true }
        })

        kpis.push({
          id: 'total_revenue',
          name: 'Total Revenue',
          description: 'Total collected fees',
          value: totalRevenue._sum.amount || 0,
          unit: 'currency',
          trend: 'up',
          category: KPICategory.FINANCIAL,
          lastUpdated: new Date()
        })

        kpis.push({
          id: 'pending_fees',
          name: 'Pending Fees',
          description: 'Outstanding fee payments',
          value: pendingFees._sum.amount || 0,
          unit: 'currency',
          trend: 'down',
          category: KPICategory.FINANCIAL,
          lastUpdated: new Date()
        })
      }

      // Operational KPIs
      if (!category || category === KPICategory.OPERATIONAL) {
        const avgAttendance = await this.calculateAverageAttendance(tenantId)
        const totalCourses = await prisma.course.count({ where: { tenantId } })

        kpis.push({
          id: 'avg_attendance',
          name: 'Average Attendance',
          description: 'Overall attendance percentage',
          value: avgAttendance,
          target: 85,
          unit: 'percentage',
          trend: avgAttendance >= 85 ? 'up' : 'down',
          category: KPICategory.OPERATIONAL,
          lastUpdated: new Date()
        })

        kpis.push({
          id: 'total_courses',
          name: 'Total Courses',
          description: 'Number of active courses',
          value: totalCourses,
          unit: 'courses',
          trend: 'stable',
          category: KPICategory.OPERATIONAL,
          lastUpdated: new Date()
        })
      }

      return kpis
    } catch (error) {
      console.error('Error getting KPIs:', error)
      return []
    }
  }

  private async calculateAverageAttendance(tenantId: string): Promise<number> {
    const result = await prisma.attendanceRecord.groupBy({
      by: ['studentId'],
      where: { tenantId },
      _count: { status: true },
      _sum: {
        status: true // This would need to be adjusted based on your schema
      }
    })

    if (result.length === 0) return 0

    const totalRecords = result.reduce((sum, r) => sum + r._count.status, 0)
    const presentRecords = result.reduce((sum, r) => sum + (r._sum.status || 0), 0)

    return totalRecords > 0 ? (presentRecords / totalRecords) * 100 : 0
  }

  // Real-time Updates
  addRealtimeConnection(dashboardId: string, websocket: WebSocket): void {
    if (!this.realtimeConnections.has(dashboardId)) {
      this.realtimeConnections.set(dashboardId, [])
    }
    this.realtimeConnections.get(dashboardId)!.push(websocket)
  }

  removeRealtimeConnection(dashboardId: string, websocket: WebSocket): void {
    const connections = this.realtimeConnections.get(dashboardId)
    if (connections) {
      const index = connections.indexOf(websocket)
      if (index > -1) {
        connections.splice(index, 1)
      }
    }
  }

  async broadcastUpdate(dashboardId: string, widgetId: string, data: any): Promise<void> {
    const connections = this.realtimeConnections.get(dashboardId)
    if (connections) {
      const message = JSON.stringify({
        type: 'widget_update',
        widgetId,
        data,
        timestamp: new Date().toISOString()
      })

      connections.forEach(ws => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(message)
        }
      })
    }
  }

  // Utility Methods
  private generateColors(count: number, alpha: number = 0.6): string[] {
    const colors = [
      `rgba(54, 162, 235, ${alpha})`,
      `rgba(255, 99, 132, ${alpha})`,
      `rgba(255, 205, 86, ${alpha})`,
      `rgba(75, 192, 192, ${alpha})`,
      `rgba(153, 102, 255, ${alpha})`,
      `rgba(255, 159, 64, ${alpha})`,
      `rgba(199, 199, 199, ${alpha})`,
      `rgba(83, 102, 255, ${alpha})`
    ]

    const result = []
    for (let i = 0; i < count; i++) {
      result.push(colors[i % colors.length])
    }
    return result
  }

  // Scheduled Reports
  async scheduleReport(template: ReportTemplate): Promise<void> {
    // Implementation would integrate with a job scheduler
    console.log('Scheduling report:', template.name)
  }

  async generateReport(templateId: string, parameters: Record<string, any>): Promise<Buffer> {
    // Implementation would generate actual reports
    return Buffer.from('Report content')
  }
}

export {
  AnalyticsService,
  DashboardWidget,
  WidgetConfig,
  MetricData,
  ChartData,
  KPIMetric,
  ReportTemplate,
  WidgetType,
  ChartType,
  KPICategory,
  TimePreset
}
