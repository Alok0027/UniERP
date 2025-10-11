import { format, formatDistance, formatRelative } from 'date-fns'

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-IN').format(num)
}

export const formatPercentage = (value: number, total: number): string => {
  const percentage = (value / total) * 100
  return `${percentage.toFixed(1)}%`
}

export const formatDate = (date: Date | string, formatStr: string = 'dd/MM/yyyy'): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return format(dateObj, formatStr)
}

export const formatDateTime = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return format(dateObj, 'dd/MM/yyyy HH:mm')
}

export const formatTime = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return format(dateObj, 'HH:mm')
}

export const formatRelativeTime = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return formatDistance(dateObj, new Date(), { addSuffix: true })
}

export const formatRelativeDate = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return formatRelative(dateObj, new Date())
}

export const formatPhone = (phone: string): string => {
  // Format Indian phone numbers
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`
  }
  return phone
}

export const formatStudentId = (id: string): string => {
  // Format student ID with proper spacing
  if (id.length >= 9) {
    return `${id.slice(0, 3)} ${id.slice(3, 5)} ${id.slice(5)}`
  }
  return id
}

export const formatGrade = (marks: number, maxMarks: number): string => {
  const percentage = (marks / maxMarks) * 100
  
  if (percentage >= 90) return 'A+'
  if (percentage >= 80) return 'A'
  if (percentage >= 70) return 'B+'
  if (percentage >= 60) return 'B'
  if (percentage >= 50) return 'C+'
  if (percentage >= 40) return 'C'
  return 'F'
}

export const formatGPA = (gpa: number): string => {
  return gpa.toFixed(2)
}

export const formatFileSize = (bytes: number): string => {
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  if (bytes === 0) return '0 Bytes'
  
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${Math.round(bytes / Math.pow(1024, i) * 100) / 100} ${sizes[i]}`
}

export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  
  if (hours === 0) return `${mins}m`
  if (mins === 0) return `${hours}h`
  return `${hours}h ${mins}m`
}

export const formatInitials = (firstName: string, lastName: string): string => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
}

export const formatFullName = (firstName: string, lastName: string): string => {
  return `${firstName} ${lastName}`
}

export const truncateText = (text: string, length: number): string => {
  if (text.length <= length) return text
  return `${text.slice(0, length)}...`
}

export const formatAddress = (address: {
  street: string
  city: string
  state: string
  pincode: string
  country?: string
}): string => {
  const { street, city, state, pincode, country = 'India' } = address
  return `${street}, ${city}, ${state} ${pincode}, ${country}`
}

export const formatSemester = (semester: number): string => {
  const suffixes = ['th', 'st', 'nd', 'rd']
  const remainder = semester % 100
  
  if (remainder >= 11 && remainder <= 13) {
    return `${semester}th Semester`
  }
  
  const suffix = suffixes[semester % 10] || 'th'
  return `${semester}${suffix} Semester`
}
