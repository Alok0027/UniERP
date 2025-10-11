import bcrypt from 'bcryptjs'

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(12)
  return bcrypt.hash(password, salt)
}

export const verifyPassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword)
}

export const generateStudentId = (course: string, year: number, sequence: number): string => {
  const courseCode = course.substring(0, 3).toUpperCase()
  const yearCode = year.toString().slice(-2)
  const seqCode = sequence.toString().padStart(4, '0')
  return `${courseCode}${yearCode}${seqCode}`
}

export const generateAdmissionNumber = (year: number, sequence: number): string => {
  const yearCode = year.toString()
  const seqCode = sequence.toString().padStart(6, '0')
  return `ADM${yearCode}${seqCode}`
}

export const calculateAge = (dateOfBirth: Date): number => {
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return age
}

export const calculateGrade = (marks: number, maxMarks: number): string => {
  const percentage = (marks / maxMarks) * 100
  
  if (percentage >= 90) return 'A+'
  if (percentage >= 80) return 'A'
  if (percentage >= 70) return 'B+'
  if (percentage >= 60) return 'B'
  if (percentage >= 50) return 'C+'
  if (percentage >= 40) return 'C'
  return 'F'
}

export const calculateSGPA = (results: { marksObtained: number; maxMarks: number; credits: number }[]): number => {
  let totalCredits = 0
  let weightedSum = 0
  
  results.forEach(result => {
    const gradePoint = getGradePoint(result.marksObtained, result.maxMarks)
    weightedSum += gradePoint * result.credits
    totalCredits += result.credits
  })
  
  return totalCredits > 0 ? Number((weightedSum / totalCredits).toFixed(2)) : 0
}

export const getGradePoint = (marks: number, maxMarks: number): number => {
  const percentage = (marks / maxMarks) * 100
  
  if (percentage >= 90) return 10
  if (percentage >= 80) return 9
  if (percentage >= 70) return 8
  if (percentage >= 60) return 7
  if (percentage >= 50) return 6
  if (percentage >= 40) return 5
  return 0
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount)
}

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export const formatDateTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[6-9]\d{9}$/
  return phoneRegex.test(phone)
}

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-')
}
