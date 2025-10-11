import { format } from 'date-fns'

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

export const generateEmployeeId = (type: 'FAC' | 'STF', sequence: number): string => {
  const seqCode = sequence.toString().padStart(4, '0')
  return `${type}${seqCode}`
}

export const generateApplicationNumber = (year: number, sequence: number): string => {
  const yearCode = year.toString().slice(-2)
  const seqCode = sequence.toString().padStart(6, '0')
  return `APP${yearCode}${seqCode}`
}

export const generateReceiptNumber = (type: 'FEE' | 'LIB' | 'HST', sequence: number): string => {
  const date = format(new Date(), 'yyyyMMdd')
  const seqCode = sequence.toString().padStart(4, '0')
  return `${type}${date}${seqCode}`
}

export const generateBookId = (category: string, sequence: number): string => {
  const categoryCode = category.substring(0, 3).toUpperCase()
  const seqCode = sequence.toString().padStart(5, '0')
  return `${categoryCode}${seqCode}`
}

export const generateRoomNumber = (hostelCode: string, floor: number, room: number): string => {
  const floorCode = floor.toString()
  const roomCode = room.toString().padStart(2, '0')
  return `${hostelCode}${floorCode}${roomCode}`
}

export const generateVehicleCode = (type: 'BUS' | 'VAN' | 'CAR', sequence: number): string => {
  const seqCode = sequence.toString().padStart(3, '0')
  return `${type}${seqCode}`
}

export const generateExamHallTicket = (studentId: string, examCode: string): string => {
  return `${examCode}${studentId}`
}

export const generateTransactionId = (): string => {
  const timestamp = Date.now().toString()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `TXN${timestamp}${random}`
}

export const generateOTP = (length: number = 6): string => {
  const digits = '0123456789'
  let otp = ''
  for (let i = 0; i < length; i++) {
    otp += digits[Math.floor(Math.random() * digits.length)]
  }
  return otp
}

export const generatePassword = (length: number = 12): string => {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz'
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numbers = '0123456789'
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?'
  
  const allChars = lowercase + uppercase + numbers + symbols
  let password = ''
  
  // Ensure at least one character from each category
  password += lowercase[Math.floor(Math.random() * lowercase.length)]
  password += uppercase[Math.floor(Math.random() * uppercase.length)]
  password += numbers[Math.floor(Math.random() * numbers.length)]
  password += symbols[Math.floor(Math.random() * symbols.length)]
  
  // Fill the rest randomly
  for (let i = 4; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)]
  }
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('')
}

export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const generateUsername = (firstName: string, lastName: string, sequence?: number): string => {
  const base = `${firstName.toLowerCase()}.${lastName.toLowerCase()}`
  return sequence ? `${base}${sequence}` : base
}

export const generateEmailFromName = (firstName: string, lastName: string, domain: string = 'college.edu'): string => {
  const username = generateUsername(firstName, lastName)
  return `${username}@${domain}`
}

export const generateQRCodeData = (type: string, id: string, data?: Record<string, any>): string => {
  const qrData = {
    type,
    id,
    timestamp: Date.now(),
    ...data
  }
  return JSON.stringify(qrData)
}

export const generateBarcodeData = (type: string, id: string): string => {
  return `${type}:${id}`
}

export const generateSessionId = (): string => {
  return `sess_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`
}

export const generateApiKey = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export const generateCourseCode = (courseName: string, department: string): string => {
  const courseCode = courseName.substring(0, 3).toUpperCase()
  const deptCode = department.substring(0, 2).toUpperCase()
  return `${deptCode}${courseCode}`
}

export const generateSubjectCode = (subjectName: string, semester: number, credits: number): string => {
  const subjectCode = subjectName.substring(0, 3).toUpperCase()
  const semCode = semester.toString()
  const creditCode = credits.toString()
  return `${subjectCode}${semCode}${creditCode}`
}

export const generateRollNumber = (course: string, year: number, section: string, sequence: number): string => {
  const courseCode = course.substring(0, 2).toUpperCase()
  const yearCode = year.toString().slice(-2)
  const seqCode = sequence.toString().padStart(3, '0')
  return `${courseCode}${yearCode}${section}${seqCode}`
}

export const generateLibraryCardNumber = (studentId: string): string => {
  return `LIB${studentId}`
}

export const generateHostelRoomKey = (hostelId: string, roomNumber: string): string => {
  return `${hostelId}_${roomNumber}`
}

export const generateAttendanceId = (studentId: string, subjectId: string, date: string): string => {
  return `${studentId}_${subjectId}_${date.replace(/-/g, '')}`
}

export const generateExamId = (subjectId: string, examType: string, semester: number, year: number): string => {
  return `${subjectId}_${examType}_${semester}_${year}`
}

export const generateFeeReceiptNumber = (studentId: string, semester: number, year: string): string => {
  const timestamp = format(new Date(), 'yyyyMMdd')
  return `FEE${timestamp}${studentId}${semester}${year.slice(-2)}`
}
