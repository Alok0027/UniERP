import { prisma } from './prisma'
import { TenantContext } from './multi-tenant'
import { AnalyticsService } from './analytics'

// Report Builder Types
export interface ReportBuilder {
  id: string
  name: string
  description: string
  dataSource: DataSource
  fields: ReportField[]
  filters: ReportFilter[]
  groupBy: string[]
  orderBy: ReportSort[]
  aggregations: ReportAggregation[]
  formatting: ReportFormatting
  schedule?: ReportSchedule
  permissions: string[]
  isPublic: boolean
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

export interface DataSource {
  type: DataSourceType
  table: string
  joins?: DataJoin[]
  customQuery?: string
}

export interface DataJoin {
  type: JoinType
  table: string
  on: string
  alias?: string
}

export interface ReportField {
  name: string
  alias?: string
  dataType: FieldDataType
  aggregation?: AggregationFunction
  formatting?: FieldFormatting
  isVisible: boolean
  order: number
}

export interface ReportFilter {
  field: string
  operator: FilterOperator
  value: any
  condition: FilterCondition
  group?: string
}

export interface ReportSort {
  field: string
  direction: SortDirection
  priority: number
}

export interface ReportAggregation {
  field: string
  function: AggregationFunction
  alias?: string
}

export interface ReportFormatting {
  pageSize: PageSize
  orientation: PageOrientation
  margins: PageMargins
  header?: ReportHeader
  footer?: ReportFooter
  styling: ReportStyling
}

export interface ReportHeader {
  title: string
  subtitle?: string
  logo?: string
  showDate: boolean
  showPageNumbers: boolean
}

export interface ReportFooter {
  text?: string
  showGeneratedBy: boolean
  showTimestamp: boolean
}

export interface ReportStyling {
  theme: ReportTheme
  colors: ColorScheme
  fonts: FontSettings
  tableStyle: TableStyle
}

export interface PageMargins {
  top: number
  right: number
  bottom: number
  left: number
}

export interface ColorScheme {
  primary: string
  secondary: string
  accent: string
  background: string
  text: string
}

export interface FontSettings {
  headerFont: string
  bodyFont: string
  headerSize: number
  bodySize: number
}

export interface TableStyle {
  showBorders: boolean
  alternateRows: boolean
  headerBackground: string
  headerTextColor: string
}

export interface FieldFormatting {
  type: FormattingType
  options: Record<string, any>
}

export interface ReportExecution {
  id: string
  reportId: string
  parameters: Record<string, any>
  status: ExecutionStatus
  startTime: Date
  endTime?: Date
  resultCount?: number
  fileSize?: number
  downloadUrl?: string
  error?: string
}

export interface ReportParameter {
  name: string
  label: string
  type: ParameterType
  required: boolean
  defaultValue?: any
  options?: ParameterOption[]
  validation?: ParameterValidation
}

export interface ParameterOption {
  label: string
  value: any
}

export interface ParameterValidation {
  min?: number
  max?: number
  pattern?: string
  message?: string
}

export enum DataSourceType {
  TABLE = 'table',
  VIEW = 'view',
  QUERY = 'query',
  API = 'api'
}

export enum JoinType {
  INNER = 'inner',
  LEFT = 'left',
  RIGHT = 'right',
  FULL = 'full'
}

export enum FieldDataType {
  STRING = 'string',
  NUMBER = 'number',
  DATE = 'date',
  BOOLEAN = 'boolean',
  CURRENCY = 'currency',
  PERCENTAGE = 'percentage'
}

export enum AggregationFunction {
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
  BETWEEN = 'between',
  IS_NULL = 'is_null',
  IS_NOT_NULL = 'is_not_null'
}

export enum FilterCondition {
  AND = 'and',
  OR = 'or'
}

export enum SortDirection {
  ASC = 'asc',
  DESC = 'desc'
}

export enum PageSize {
  A4 = 'a4',
  A3 = 'a3',
  LETTER = 'letter',
  LEGAL = 'legal'
}

export enum PageOrientation {
  PORTRAIT = 'portrait',
  LANDSCAPE = 'landscape'
}

export enum ReportTheme {
  DEFAULT = 'default',
  MODERN = 'modern',
  CLASSIC = 'classic',
  MINIMAL = 'minimal'
}

export enum FormattingType {
  CURRENCY = 'currency',
  PERCENTAGE = 'percentage',
  DATE = 'date',
  NUMBER = 'number',
  TEXT = 'text'
}

export enum ExecutionStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export enum ParameterType {
  STRING = 'string',
  NUMBER = 'number',
  DATE = 'date',
  DATE_RANGE = 'date_range',
  BOOLEAN = 'boolean',
  SELECT = 'select',
  MULTI_SELECT = 'multi_select',
  USER = 'user',
  DEPARTMENT = 'department'
}

// Report Builder Service
export class ReportBuilderService {
  private static instance: ReportBuilderService

  private constructor() {}

  static getInstance(): ReportBuilderService {
    if (!ReportBuilderService.instance) {
      ReportBuilderService.instance = new ReportBuilderService()
    }
    return ReportBuilderService.instance
  }

  // Report Management
  async createReport(reportData: Omit<ReportBuilder, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const report = await prisma.reportBuilder.create({
        data: {
          tenantId,
          name: reportData.name,
          description: reportData.description,
          dataSource: JSON.stringify(reportData.dataSource),
          fields: JSON.stringify(reportData.fields),
          filters: JSON.stringify(reportData.filters),
          groupBy: reportData.groupBy,
          orderBy: JSON.stringify(reportData.orderBy),
          aggregations: JSON.stringify(reportData.aggregations),
          formatting: JSON.stringify(reportData.formatting),
          schedule: reportData.schedule ? JSON.stringify(reportData.schedule) : null,
          permissions: reportData.permissions,
          isPublic: reportData.isPublic,
          createdBy: reportData.createdBy
        }
      })

      return report.id
    } catch (error) {
      console.error('Error creating report:', error)
      throw error
    }
  }

  async getReports(userId?: string): Promise<ReportBuilder[]> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) return []

      const reports = await prisma.reportBuilder.findMany({
        where: {
          tenantId,
          ...(userId && {
            OR: [
              { isPublic: true },
              { createdBy: userId }
            ]
          })
        },
        orderBy: { createdAt: 'desc' }
      })

      return reports.map(this.mapPrismaReport)
    } catch (error) {
      console.error('Error getting reports:', error)
      return []
    }
  }

  async getReport(reportId: string): Promise<ReportBuilder | null> {
    try {
      const report = await prisma.reportBuilder.findUnique({
        where: { id: reportId }
      })

      return report ? this.mapPrismaReport(report) : null
    } catch (error) {
      console.error('Error getting report:', error)
      return null
    }
  }

  // Query Building
  async buildQuery(report: ReportBuilder, parameters: Record<string, any> = {}): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      let query = ''

      // Build SELECT clause
      const selectFields = this.buildSelectFields(report.fields, report.aggregations)
      query += `SELECT ${selectFields}`

      // Build FROM clause
      query += ` FROM ${report.dataSource.table}`

      // Add tenant filter
      query += ` WHERE tenantId = '${tenantId}'`

      // Add JOINs
      if (report.dataSource.joins) {
        for (const join of report.dataSource.joins) {
          query += ` ${join.type.toUpperCase()} JOIN ${join.table}`
          if (join.alias) query += ` AS ${join.alias}`
          query += ` ON ${join.on}`
        }
      }

      // Add filters
      const filterConditions = this.buildFilterConditions(report.filters, parameters)
      if (filterConditions) {
        query += ` AND ${filterConditions}`
      }

      // Add GROUP BY
      if (report.groupBy.length > 0) {
        query += ` GROUP BY ${report.groupBy.join(', ')}`
      }

      // Add ORDER BY
      if (report.orderBy.length > 0) {
        const orderClauses = report.orderBy
          .sort((a, b) => a.priority - b.priority)
          .map(sort => `${sort.field} ${sort.direction.toUpperCase()}`)
        query += ` ORDER BY ${orderClauses.join(', ')}`
      }

      return query
    } catch (error) {
      console.error('Error building query:', error)
      throw error
    }
  }

  private buildSelectFields(fields: ReportField[], aggregations: ReportAggregation[]): string {
    const fieldClauses: string[] = []

    // Add regular fields
    fields
      .filter(field => field.isVisible)
      .sort((a, b) => a.order - b.order)
      .forEach(field => {
        let clause = field.name
        if (field.alias) {
          clause += ` AS ${field.alias}`
        }
        fieldClauses.push(clause)
      })

    // Add aggregation fields
    aggregations.forEach(agg => {
      let clause = `${agg.function.toUpperCase()}(${agg.field})`
      if (agg.alias) {
        clause += ` AS ${agg.alias}`
      }
      fieldClauses.push(clause)
    })

    return fieldClauses.length > 0 ? fieldClauses.join(', ') : '*'
  }

  private buildFilterConditions(filters: ReportFilter[], parameters: Record<string, any>): string {
    if (filters.length === 0) return ''

    const conditions: string[] = []
    let currentGroup: string[] = []
    let currentCondition = FilterCondition.AND

    filters.forEach((filter, index) => {
      const value = parameters[filter.field] || filter.value
      const condition = this.buildSingleFilter(filter, value)

      if (filter.condition !== currentCondition && currentGroup.length > 0) {
        conditions.push(`(${currentGroup.join(` ${currentCondition.toUpperCase()} `)})`)
        currentGroup = []
      }

      currentGroup.push(condition)
      currentCondition = filter.condition
    })

    if (currentGroup.length > 0) {
      conditions.push(`(${currentGroup.join(` ${currentCondition.toUpperCase()} `)})`)
    }

    return conditions.join(' AND ')
  }

  private buildSingleFilter(filter: ReportFilter, value: any): string {
    switch (filter.operator) {
      case FilterOperator.EQUALS:
        return `${filter.field} = '${value}'`
      case FilterOperator.NOT_EQUALS:
        return `${filter.field} != '${value}'`
      case FilterOperator.GREATER_THAN:
        return `${filter.field} > ${value}`
      case FilterOperator.LESS_THAN:
        return `${filter.field} < ${value}`
      case FilterOperator.GREATER_EQUAL:
        return `${filter.field} >= ${value}`
      case FilterOperator.LESS_EQUAL:
        return `${filter.field} <= ${value}`
      case FilterOperator.CONTAINS:
        return `${filter.field} ILIKE '%${value}%'`
      case FilterOperator.STARTS_WITH:
        return `${filter.field} ILIKE '${value}%'`
      case FilterOperator.ENDS_WITH:
        return `${filter.field} ILIKE '%${value}'`
      case FilterOperator.IN:
        const inValues = Array.isArray(value) ? value : [value]
        return `${filter.field} IN (${inValues.map(v => `'${v}'`).join(', ')})`
      case FilterOperator.NOT_IN:
        const notInValues = Array.isArray(value) ? value : [value]
        return `${filter.field} NOT IN (${notInValues.map(v => `'${v}'`).join(', ')})`
      case FilterOperator.BETWEEN:
        return `${filter.field} BETWEEN '${value[0]}' AND '${value[1]}'`
      case FilterOperator.IS_NULL:
        return `${filter.field} IS NULL`
      case FilterOperator.IS_NOT_NULL:
        return `${filter.field} IS NOT NULL`
      default:
        return `${filter.field} = '${value}'`
    }
  }

  // Report Execution
  async executeReport(reportId: string, parameters: Record<string, any> = {}, format: string = 'json'): Promise<ReportExecution> {
    try {
      const report = await this.getReport(reportId)
      if (!report) throw new Error('Report not found')

      const execution = await prisma.reportExecution.create({
        data: {
          reportId,
          parameters: JSON.stringify(parameters),
          status: ExecutionStatus.PENDING,
          startTime: new Date()
        }
      })

      // Execute in background
      this.executeReportAsync(execution.id, report, parameters, format)

      return {
        id: execution.id,
        reportId,
        parameters,
        status: ExecutionStatus.PENDING,
        startTime: execution.startTime
      }
    } catch (error) {
      console.error('Error executing report:', error)
      throw error
    }
  }

  private async executeReportAsync(executionId: string, report: ReportBuilder, parameters: Record<string, any>, format: string): Promise<void> {
    try {
      await prisma.reportExecution.update({
        where: { id: executionId },
        data: { status: ExecutionStatus.RUNNING }
      })

      // Build and execute query
      const query = await this.buildQuery(report, parameters)
      const data = await this.executeQuery(query)

      // Format data based on report formatting
      const formattedData = this.formatReportData(data, report)

      // Generate file based on format
      const fileBuffer = await this.generateReportFile(formattedData, report, format)
      const downloadUrl = await this.saveReportFile(executionId, fileBuffer, format)

      await prisma.reportExecution.update({
        where: { id: executionId },
        data: {
          status: ExecutionStatus.COMPLETED,
          endTime: new Date(),
          resultCount: data.length,
          fileSize: fileBuffer.length,
          downloadUrl
        }
      })
    } catch (error) {
      console.error('Report execution error:', error)
      
      await prisma.reportExecution.update({
        where: { id: executionId },
        data: {
          status: ExecutionStatus.FAILED,
          endTime: new Date(),
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      })
    }
  }

  private async executeQuery(query: string): Promise<any[]> {
    try {
      const result = await prisma.$queryRawUnsafe(query)
      return Array.isArray(result) ? result : [result]
    } catch (error) {
      console.error('Query execution error:', error)
      throw error
    }
  }

  private formatReportData(data: any[], report: ReportBuilder): any[] {
    return data.map(row => {
      const formattedRow: any = {}
      
      report.fields.forEach(field => {
        if (field.isVisible && row[field.name] !== undefined) {
          let value = row[field.name]
          
          if (field.formatting) {
            value = this.formatFieldValue(value, field.formatting)
          }
          
          formattedRow[field.alias || field.name] = value
        }
      })
      
      return formattedRow
    })
  }

  private formatFieldValue(value: any, formatting: FieldFormatting): any {
    switch (formatting.type) {
      case FormattingType.CURRENCY:
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: formatting.options.currency || 'USD'
        }).format(value)
      
      case FormattingType.PERCENTAGE:
        return new Intl.NumberFormat('en-US', {
          style: 'percent',
          minimumFractionDigits: formatting.options.decimals || 2
        }).format(value / 100)
      
      case FormattingType.DATE:
        return new Date(value).toLocaleDateString('en-US', formatting.options)
      
      case FormattingType.NUMBER:
        return new Intl.NumberFormat('en-US', formatting.options).format(value)
      
      default:
        return value
    }
  }

  private async generateReportFile(data: any[], report: ReportBuilder, format: string): Promise<any> {
    switch (format.toLowerCase()) {
      case 'json':
        return JSON.stringify(data, null, 2)
      case 'csv':
        return this.generateCSV(data)
      case 'excel':
        return await this.generateExcel(data, report)
      case 'pdf':
        return await this.generatePDF(data, report)
      default:
        throw new Error(`Unsupported format: ${format}`)
    }
  }

  private generateCSV(data: any[]): string {
    if (data.length === 0) return ''
    
    const headers = Object.keys(data[0])
    const csvRows = [headers.join(',')]
    
    data.forEach(row => {
      const values = headers.map(header => {
        const value = row[header]
        return typeof value === 'string' ? `"${value.replace(/"/g, '""')}"` : value
      })
      csvRows.push(values.join(','))
    })
    
    return csvRows.join('\n')
  }

  private async generateExcel(data: any[], report: ReportBuilder): Promise<any> {
    // Implementation would use a library like ExcelJS
    console.log('Generating Excel report for:', report.name)
    return Buffer.from('Excel content placeholder')
  }

  private async generatePDF(data: any[], report: ReportBuilder): Promise<any> {
    // Implementation would use a library like PDFKit or Puppeteer
    console.log('Generating PDF report for:', report.name)
    return Buffer.from('PDF content placeholder')
  }

  private async saveReportFile(executionId: string, fileBuffer: any, format: string): Promise<string> {
    // Implementation would save to cloud storage or local filesystem
    const filename = `report_${executionId}.${format}`
    const url = `/downloads/reports/${filename}`
    
    // Save file logic here
    
    return url
  }

  // Data Source Management
  async getAvailableDataSources(): Promise<DataSource[]> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) return []

      // Get available tables/views from database
      const tables = await prisma.$queryRaw`
        SELECT table_name, table_type 
        FROM information_schema.tables 
        WHERE table_schema = 'public'
        ORDER BY table_name
      `

      return (tables as any[]).map(table => ({
        type: table.table_type === 'VIEW' ? DataSourceType.VIEW : DataSourceType.TABLE,
        table: table.table_name,
        joins: []
      }))
    } catch (error) {
      console.error('Error getting data sources:', error)
      return []
    }
  }

  async getTableFields(tableName: string): Promise<ReportField[]> {
    try {
      const columns = await prisma.$queryRaw`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_name = ${tableName}
        ORDER BY ordinal_position
      `

      return (columns as any[]).map((col, index) => ({
        name: col.column_name,
        dataType: this.mapDataType(col.data_type),
        isVisible: true,
        order: index
      }))
    } catch (error) {
      console.error('Error getting table fields:', error)
      return []
    }
  }

  private mapDataType(sqlType: string): FieldDataType {
    switch (sqlType.toLowerCase()) {
      case 'integer':
      case 'bigint':
      case 'decimal':
      case 'numeric':
      case 'real':
      case 'double precision':
        return FieldDataType.NUMBER
      case 'boolean':
        return FieldDataType.BOOLEAN
      case 'date':
      case 'timestamp':
      case 'timestamptz':
        return FieldDataType.DATE
      default:
        return FieldDataType.STRING
    }
  }

  private mapPrismaReport(report: any): ReportBuilder {
    return {
      id: report.id,
      name: report.name,
      description: report.description,
      dataSource: JSON.parse(report.dataSource),
      fields: JSON.parse(report.fields),
      filters: JSON.parse(report.filters),
      groupBy: report.groupBy,
      orderBy: JSON.parse(report.orderBy),
      aggregations: JSON.parse(report.aggregations),
      formatting: JSON.parse(report.formatting),
      schedule: report.schedule ? JSON.parse(report.schedule) : undefined,
      permissions: report.permissions,
      isPublic: report.isPublic,
      createdBy: report.createdBy,
      createdAt: report.createdAt,
      updatedAt: report.updatedAt
    }
  }
}

export {
  ReportBuilderService,
  ReportBuilder,
  DataSource,
  ReportField,
  ReportFilter,
  ReportExecution,
  DataSourceType,
  FieldDataType,
  FilterOperator,
  ExecutionStatus
}
