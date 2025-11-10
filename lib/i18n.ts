import { TenantContext } from './multi-tenant'

// Internationalization Types
export interface Translation {
  key: string
  locale: string
  value: string
  namespace?: string
  context?: string
}

export interface Locale {
  code: string
  name: string
  nativeName: string
  direction: 'ltr' | 'rtl'
  dateFormat: string
  timeFormat: string
  numberFormat: {
    decimal: string
    thousands: string
    currency: string
  }
}

export interface I18nConfig {
  defaultLocale: string
  supportedLocales: string[]
  fallbackLocale: string
  namespaces: string[]
  interpolation: {
    prefix: string
    suffix: string
  }
}

// Supported Locales
export const SUPPORTED_LOCALES: Record<string, Locale> = {
  'en': {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    direction: 'ltr',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: 'hh:mm A',
    numberFormat: {
      decimal: '.',
      thousands: ',',
      currency: '$'
    }
  },
  'hi': {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिंदी',
    direction: 'ltr',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    numberFormat: {
      decimal: '.',
      thousands: ',',
      currency: '₹'
    }
  },
  'ta': {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    direction: 'ltr',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    numberFormat: {
      decimal: '.',
      thousands: ',',
      currency: '₹'
    }
  },
  'te': {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    direction: 'ltr',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    numberFormat: {
      decimal: '.',
      thousands: ',',
      currency: '₹'
    }
  },
  'bn': {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    direction: 'ltr',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    numberFormat: {
      decimal: '.',
      thousands: ',',
      currency: '₹'
    }
  },
  'gu': {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    direction: 'ltr',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    numberFormat: {
      decimal: '.',
      thousands: ',',
      currency: '₹'
    }
  },
  'mr': {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    direction: 'ltr',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    numberFormat: {
      decimal: '.',
      thousands: ',',
      currency: '₹'
    }
  },
  'kn': {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    direction: 'ltr',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    numberFormat: {
      decimal: '.',
      thousands: ',',
      currency: '₹'
    }
  }
}

// Default Translations
const DEFAULT_TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    // Common
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.view': 'View',
    'common.add': 'Add',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.export': 'Export',
    'common.import': 'Import',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.warning': 'Warning',
    'common.info': 'Information',
    'common.yes': 'Yes',
    'common.no': 'No',
    'common.ok': 'OK',
    'common.close': 'Close',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.submit': 'Submit',
    'common.reset': 'Reset',
    'common.clear': 'Clear',
    'common.select': 'Select',
    'common.all': 'All',
    'common.none': 'None',
    
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.students': 'Students',
    'nav.faculty': 'Faculty',
    'nav.courses': 'Courses',
    'nav.examinations': 'Examinations',
    'nav.attendance': 'Attendance',
    'nav.grades': 'Grades',
    'nav.fees': 'Fees',
    'nav.library': 'Library',
    'nav.reports': 'Reports',
    'nav.settings': 'Settings',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',
    
    // Authentication
    'auth.login': 'Login',
    'auth.logout': 'Logout',
    'auth.register': 'Register',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.forgotPassword': 'Forgot Password?',
    'auth.resetPassword': 'Reset Password',
    'auth.rememberMe': 'Remember Me',
    'auth.loginSuccess': 'Login successful',
    'auth.loginError': 'Invalid credentials',
    'auth.logoutSuccess': 'Logged out successfully',
    
    // Student Management
    'student.title': 'Student Management',
    'student.add': 'Add Student',
    'student.edit': 'Edit Student',
    'student.delete': 'Delete Student',
    'student.name': 'Student Name',
    'student.id': 'Student ID',
    'student.email': 'Email',
    'student.phone': 'Phone',
    'student.course': 'Course',
    'student.semester': 'Semester',
    'student.status': 'Status',
    'student.admissionDate': 'Admission Date',
    'student.dateOfBirth': 'Date of Birth',
    'student.address': 'Address',
    'student.guardian': 'Guardian',
    
    // Faculty Management
    'faculty.title': 'Faculty Management',
    'faculty.add': 'Add Faculty',
    'faculty.edit': 'Edit Faculty',
    'faculty.name': 'Faculty Name',
    'faculty.id': 'Faculty ID',
    'faculty.department': 'Department',
    'faculty.designation': 'Designation',
    'faculty.qualification': 'Qualification',
    'faculty.experience': 'Experience',
    'faculty.subjects': 'Subjects',
    
    // Course Management
    'course.title': 'Course Management',
    'course.add': 'Add Course',
    'course.edit': 'Edit Course',
    'course.name': 'Course Name',
    'course.code': 'Course Code',
    'course.credits': 'Credits',
    'course.description': 'Description',
    'course.prerequisites': 'Prerequisites',
    'course.faculty': 'Faculty',
    
    // Examination
    'exam.title': 'Examinations',
    'exam.add': 'Add Examination',
    'exam.edit': 'Edit Examination',
    'exam.name': 'Exam Name',
    'exam.date': 'Exam Date',
    'exam.time': 'Time',
    'exam.duration': 'Duration',
    'exam.maxMarks': 'Maximum Marks',
    'exam.passingMarks': 'Passing Marks',
    'exam.venue': 'Venue',
    'exam.instructions': 'Instructions',
    
    // Attendance
    'attendance.title': 'Attendance',
    'attendance.mark': 'Mark Attendance',
    'attendance.present': 'Present',
    'attendance.absent': 'Absent',
    'attendance.late': 'Late',
    'attendance.excused': 'Excused',
    'attendance.percentage': 'Attendance Percentage',
    'attendance.date': 'Date',
    'attendance.status': 'Status',
    
    // Grades
    'grade.title': 'Grades',
    'grade.add': 'Add Grade',
    'grade.edit': 'Edit Grade',
    'grade.subject': 'Subject',
    'grade.marks': 'Marks',
    'grade.maxMarks': 'Maximum Marks',
    'grade.percentage': 'Percentage',
    'grade.grade': 'Grade',
    'grade.gpa': 'GPA',
    'grade.cgpa': 'CGPA',
    
    // Fees
    'fee.title': 'Fee Management',
    'fee.pay': 'Pay Fees',
    'fee.amount': 'Amount',
    'fee.dueDate': 'Due Date',
    'fee.status': 'Status',
    'fee.paid': 'Paid',
    'fee.pending': 'Pending',
    'fee.overdue': 'Overdue',
    'fee.receipt': 'Receipt',
    'fee.history': 'Payment History',
    
    // Library
    'library.title': 'Library Management',
    'library.books': 'Books',
    'library.issue': 'Issue Book',
    'library.return': 'Return Book',
    'library.search': 'Search Books',
    'library.isbn': 'ISBN',
    'library.author': 'Author',
    'library.publisher': 'Publisher',
    'library.category': 'Category',
    'library.available': 'Available',
    'library.issued': 'Issued',
    
    // Reports
    'report.title': 'Reports',
    'report.generate': 'Generate Report',
    'report.student': 'Student Report',
    'report.attendance': 'Attendance Report',
    'report.grade': 'Grade Report',
    'report.fee': 'Fee Report',
    'report.export': 'Export Report',
    
    // Settings
    'settings.title': 'Settings',
    'settings.profile': 'Profile Settings',
    'settings.account': 'Account Settings',
    'settings.security': 'Security Settings',
    'settings.notifications': 'Notification Settings',
    'settings.language': 'Language',
    'settings.timezone': 'Timezone',
    'settings.theme': 'Theme',
    
    // Messages
    'message.saveSuccess': 'Data saved successfully',
    'message.saveError': 'Error saving data',
    'message.deleteSuccess': 'Data deleted successfully',
    'message.deleteError': 'Error deleting data',
    'message.deleteConfirm': 'Are you sure you want to delete this item?',
    'message.noData': 'No data available',
    'message.loadingError': 'Error loading data',
    'message.networkError': 'Network error occurred',
    'message.validationError': 'Please check the form for errors',
    
    // Validation
    'validation.required': 'This field is required',
    'validation.email': 'Please enter a valid email address',
    'validation.phone': 'Please enter a valid phone number',
    'validation.minLength': 'Minimum length is {{min}} characters',
    'validation.maxLength': 'Maximum length is {{max}} characters',
    'validation.numeric': 'Please enter a valid number',
    'validation.date': 'Please enter a valid date',
    'validation.password': 'Password must be at least 8 characters long',
    'validation.passwordMatch': 'Passwords do not match'
  },
  
  hi: {
    // Common
    'common.save': 'सेव करें',
    'common.cancel': 'रद्द करें',
    'common.delete': 'हटाएं',
    'common.edit': 'संपादित करें',
    'common.view': 'देखें',
    'common.add': 'जोड़ें',
    'common.search': 'खोजें',
    'common.filter': 'फिल्टर',
    'common.export': 'निर्यात',
    'common.import': 'आयात',
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'त्रुटि',
    'common.success': 'सफलता',
    'common.warning': 'चेतावनी',
    'common.info': 'जानकारी',
    'common.yes': 'हाँ',
    'common.no': 'नहीं',
    'common.ok': 'ठीक है',
    'common.close': 'बंद करें',
    'common.back': 'वापस',
    'common.next': 'अगला',
    'common.previous': 'पिछला',
    'common.submit': 'जमा करें',
    'common.reset': 'रीसेट',
    'common.clear': 'साफ़ करें',
    'common.select': 'चुनें',
    'common.all': 'सभी',
    'common.none': 'कोई नहीं',
    
    // Navigation
    'nav.dashboard': 'डैशबोर्ड',
    'nav.students': 'छात्र',
    'nav.faculty': 'संकाय',
    'nav.courses': 'पाठ्यक्रम',
    'nav.examinations': 'परीक्षा',
    'nav.attendance': 'उपस्थिति',
    'nav.grades': 'ग्रेड',
    'nav.fees': 'शुल्क',
    'nav.library': 'पुस्तकालय',
    'nav.reports': 'रिपोर्ट',
    'nav.settings': 'सेटिंग्स',
    'nav.profile': 'प्रोफ़ाइल',
    'nav.logout': 'लॉग आउट',
    
    // Authentication
    'auth.login': 'लॉगिन',
    'auth.logout': 'लॉग आउट',
    'auth.register': 'पंजीकरण',
    'auth.email': 'ईमेल',
    'auth.password': 'पासवर्ड',
    'auth.confirmPassword': 'पासवर्ड की पुष्टि करें',
    'auth.forgotPassword': 'पासवर्ड भूल गए?',
    'auth.resetPassword': 'पासवर्ड रीसेट करें',
    'auth.rememberMe': 'मुझे याद रखें',
    'auth.loginSuccess': 'लॉगिन सफल',
    'auth.loginError': 'गलत क्रेडेंशियल',
    'auth.logoutSuccess': 'सफलतापूर्वक लॉग आउट',
    
    // Student Management
    'student.title': 'छात्र प्रबंधन',
    'student.add': 'छात्र जोड़ें',
    'student.edit': 'छात्र संपादित करें',
    'student.delete': 'छात्र हटाएं',
    'student.name': 'छात्र का नाम',
    'student.id': 'छात्र आईडी',
    'student.email': 'ईमेल',
    'student.phone': 'फोन',
    'student.course': 'पाठ्यक्रम',
    'student.semester': 'सेमेस्टर',
    'student.status': 'स्थिति',
    'student.admissionDate': 'प्रवेश तिथि',
    'student.dateOfBirth': 'जन्म तिथि',
    'student.address': 'पता',
    'student.guardian': 'अभिभावक'
  }
  // Add more languages as needed
}

// I18n Service
export class I18nService {
  private static instance: I18nService
  private currentLocale: string = 'en'
  private translations: Map<string, Map<string, string>> = new Map()
  private config: I18nConfig = {
    defaultLocale: 'en',
    supportedLocales: ['en', 'hi', 'ta', 'te', 'bn', 'gu', 'mr', 'kn'],
    fallbackLocale: 'en',
    namespaces: ['common', 'auth', 'student', 'faculty', 'course', 'exam', 'attendance', 'grade', 'fee', 'library', 'report', 'settings'],
    interpolation: {
      prefix: '{{',
      suffix: '}}'
    }
  }

  private constructor() {
    this.loadDefaultTranslations()
  }

  static getInstance(): I18nService {
    if (!I18nService.instance) {
      I18nService.instance = new I18nService()
    }
    return I18nService.instance
  }

  // Initialize with tenant-specific locale
  async initialize(tenantId?: string): Promise<void> {
    try {
      const tenant = TenantContext.getInstance().getCurrentTenant()
      if (tenant) {
        this.currentLocale = tenant.locale || this.config.defaultLocale
      }

      // Load tenant-specific translations if available
      if (tenantId) {
        await this.loadTenantTranslations(tenantId)
      }
    } catch (error) {
      console.error('Error initializing i18n:', error)
      this.currentLocale = this.config.defaultLocale
    }
  }

  // Set current locale
  setLocale(locale: string): void {
    if (this.config.supportedLocales.includes(locale)) {
      this.currentLocale = locale
    } else {
      console.warn(`Unsupported locale: ${locale}. Using default: ${this.config.defaultLocale}`)
      this.currentLocale = this.config.defaultLocale
    }
  }

  // Get current locale
  getCurrentLocale(): string {
    return this.currentLocale
  }

  // Get locale information
  getLocaleInfo(locale?: string): Locale | null {
    const localeCode = locale || this.currentLocale
    return SUPPORTED_LOCALES[localeCode] || null
  }

  // Get all supported locales
  getSupportedLocales(): Locale[] {
    return this.config.supportedLocales
      .map(code => SUPPORTED_LOCALES[code])
      .filter(Boolean)
  }

  // Translate function
  t(key: string, options?: {
    locale?: string
    interpolation?: Record<string, any>
    defaultValue?: string
    count?: number
  }): string {
    const locale = options?.locale || this.currentLocale
    const localeTranslations = this.translations.get(locale)
    
    let translation = localeTranslations?.get(key)
    
    // Fallback to default locale if translation not found
    if (!translation && locale !== this.config.fallbackLocale) {
      const fallbackTranslations = this.translations.get(this.config.fallbackLocale)
      translation = fallbackTranslations?.get(key)
    }
    
    // Use default value or key if no translation found
    if (!translation) {
      translation = options?.defaultValue || key
    }

    // Handle pluralization
    if (options?.count !== undefined) {
      translation = this.handlePluralization(translation, options.count, locale)
    }

    // Handle interpolation
    if (options?.interpolation) {
      translation = this.interpolate(translation, options.interpolation)
    }

    return translation
  }

  // Add translation
  addTranslation(locale: string, key: string, value: string): void {
    if (!this.translations.has(locale)) {
      this.translations.set(locale, new Map())
    }
    
    const localeTranslations = this.translations.get(locale)!
    localeTranslations.set(key, value)
  }

  // Add multiple translations
  addTranslations(locale: string, translations: Record<string, string>): void {
    if (!this.translations.has(locale)) {
      this.translations.set(locale, new Map())
    }
    
    const localeTranslations = this.translations.get(locale)!
    Object.entries(translations).forEach(([key, value]) => {
      localeTranslations.set(key, value)
    })
  }

  // Load translations from external source
  async loadTranslations(locale: string, namespace?: string): Promise<void> {
    try {
      // In a real implementation, this would load from database or API
      const translations = DEFAULT_TRANSLATIONS[locale] || {}
      this.addTranslations(locale, translations)
    } catch (error) {
      console.error(`Error loading translations for ${locale}:`, error)
    }
  }

  // Format date according to locale
  formatDate(date: Date, locale?: string): string {
    const localeCode = locale || this.currentLocale
    const localeInfo = this.getLocaleInfo(localeCode)
    
    if (!localeInfo) {
      return date.toLocaleDateString()
    }

    try {
      return new Intl.DateTimeFormat(localeCode, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(date)
    } catch (error) {
      return date.toLocaleDateString()
    }
  }

  // Format time according to locale
  formatTime(date: Date, locale?: string): string {
    const localeCode = locale || this.currentLocale
    
    try {
      return new Intl.DateTimeFormat(localeCode, {
        hour: '2-digit',
        minute: '2-digit'
      }).format(date)
    } catch (error) {
      return date.toLocaleTimeString()
    }
  }

  // Format number according to locale
  formatNumber(number: number, locale?: string, options?: Intl.NumberFormatOptions): string {
    const localeCode = locale || this.currentLocale
    
    try {
      return new Intl.NumberFormat(localeCode, options).format(number)
    } catch (error) {
      return number.toString()
    }
  }

  // Format currency according to locale
  formatCurrency(amount: number, locale?: string, currency?: string): string {
    const localeCode = locale || this.currentLocale
    const localeInfo = this.getLocaleInfo(localeCode)
    const currencyCode = currency || (localeCode.startsWith('en') ? 'USD' : 'INR')
    
    try {
      return new Intl.NumberFormat(localeCode, {
        style: 'currency',
        currency: currencyCode
      }).format(amount)
    } catch (error) {
      const symbol = localeInfo?.numberFormat.currency || '$'
      return `${symbol}${amount.toLocaleString()}`
    }
  }

  // Get text direction for locale
  getTextDirection(locale?: string): 'ltr' | 'rtl' {
    const localeCode = locale || this.currentLocale
    const localeInfo = this.getLocaleInfo(localeCode)
    return localeInfo?.direction || 'ltr'
  }

  // Private methods
  private loadDefaultTranslations(): void {
    Object.entries(DEFAULT_TRANSLATIONS).forEach(([locale, translations]) => {
      this.addTranslations(locale, translations)
    })
  }

  private async loadTenantTranslations(tenantId: string): Promise<void> {
    try {
      // Load custom translations from database
      // This would be implemented based on your database schema
      console.log(`Loading tenant translations for ${tenantId}`)
    } catch (error) {
      console.error('Error loading tenant translations:', error)
    }
  }

  private handlePluralization(translation: string, count: number, locale: string): string {
    // Simple pluralization - can be extended for complex rules
    if (count === 1) {
      return translation
    }
    
    // Add 's' for English plurals (very basic)
    if (locale === 'en' && !translation.endsWith('s')) {
      return translation + 's'
    }
    
    return translation
  }

  private interpolate(translation: string, values: Record<string, any>): string {
    let result = translation
    
    Object.entries(values).forEach(([key, value]) => {
      const placeholder = `${this.config.interpolation.prefix}${key}${this.config.interpolation.suffix}`
      result = result.replace(new RegExp(placeholder, 'g'), String(value))
    })
    
    return result
  }
}

// React Hook for i18n
export function useTranslation(namespace?: string) {
  const i18n = I18nService.getInstance()
  
  const t = (key: string, options?: Parameters<typeof i18n.t>[1]) => {
    const fullKey = namespace ? `${namespace}.${key}` : key
    return i18n.t(fullKey, options)
  }

  return {
    t,
    locale: i18n.getCurrentLocale(),
    setLocale: i18n.setLocale.bind(i18n),
    formatDate: i18n.formatDate.bind(i18n),
    formatTime: i18n.formatTime.bind(i18n),
    formatNumber: i18n.formatNumber.bind(i18n),
    formatCurrency: i18n.formatCurrency.bind(i18n),
    getTextDirection: i18n.getTextDirection.bind(i18n),
    getSupportedLocales: i18n.getSupportedLocales.bind(i18n)
  }
}

// Middleware for locale detection
export function localeMiddleware(req: any, res: any, next: any) {
  try {
    // Detect locale from various sources
    const locale = 
      req.query.locale || // URL parameter
      req.headers['accept-language']?.split(',')[0]?.split('-')[0] || // Browser language
      req.cookies?.locale || // Cookie
      'en' // Default

    // Set locale in i18n service
    const i18n = I18nService.getInstance()
    i18n.setLocale(locale)
    
    // Add locale to request object
    req.locale = locale
    
    next()
  } catch (error) {
    console.error('Locale middleware error:', error)
    next()
  }
}

export {
  I18nService,
  Translation,
  Locale,
  I18nConfig,
  SUPPORTED_LOCALES,
  DEFAULT_TRANSLATIONS
}
