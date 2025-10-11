import { z } from 'zod'

export const emailSchema = z.string().email('Invalid email address')

export const phoneSchema = z.string().regex(
  /^[6-9]\d{9}$/,
  'Phone number must be 10 digits starting with 6-9'
)

export const pincodeSchema = z.string().regex(
  /^\d{6}$/,
  'Pincode must be 6 digits'
)

export const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/\d/, 'Password must contain at least one number')
  .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character')

export const nameSchema = z.string()
  .min(1, 'Name is required')
  .max(50, 'Name must be less than 50 characters')
  .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces')

export const studentIdSchema = z.string()
  .regex(/^[A-Z]{3}\d{2}\d{4}$/, 'Invalid student ID format')

export const admissionNumberSchema = z.string()
  .regex(/^ADM\d{10}$/, 'Invalid admission number format')

export const employeeIdSchema = z.string()
  .regex(/^EMP\d{6}$/, 'Invalid employee ID format')

export const isbnSchema = z.string()
  .regex(/^(?:ISBN(?:-1[03])?:? )?(?=[0-9X]{10}$|(?=(?:[0-9]+[- ]){3})[- 0-9X]{13}$|97[89][0-9]{10}$|(?=(?:[0-9]+[- ]){4})[- 0-9]{17}$)(?:97[89][- ]?)?[0-9]{1,5}[- ]?[0-9]+[- ]?[0-9]+[- ]?[0-9X]$/, 'Invalid ISBN format')

export const vehicleNumberSchema = z.string()
  .regex(/^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/, 'Invalid vehicle number format')

export const aadhaarSchema = z.string()
  .regex(/^\d{12}$/, 'Aadhaar number must be 12 digits')

export const panSchema = z.string()
  .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format')

export const ifscSchema = z.string()
  .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC code format')

export const gstSchema = z.string()
  .regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Invalid GST number format')

export const markSchema = z.number()
  .min(0, 'Marks cannot be negative')
  .max(100, 'Marks cannot exceed 100')

export const percentageSchema = z.number()
  .min(0, 'Percentage cannot be negative')
  .max(100, 'Percentage cannot exceed 100')

export const gpaSchema = z.number()
  .min(0, 'GPA cannot be negative')
  .max(10, 'GPA cannot exceed 10')

export const semesterSchema = z.number()
  .min(1, 'Semester must be at least 1')
  .max(8, 'Semester cannot exceed 8')

export const academicYearSchema = z.string()
  .regex(/^\d{4}-\d{4}$/, 'Academic year format should be YYYY-YYYY')

export const timeSchema = z.string()
  .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Time format should be HH:MM')

export const dateSchema = z.string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date format should be YYYY-MM-DD')

export const urlSchema = z.string().url('Invalid URL format')

export const fileSchema = z.object({
  name: z.string(),
  size: z.number().max(10 * 1024 * 1024, 'File size cannot exceed 10MB'),
  type: z.string(),
})

export const imageSchema = fileSchema.extend({
  type: z.string().regex(/^image\/(jpeg|jpg|png|gif|webp)$/, 'Invalid image format'),
})

export const documentSchema = fileSchema.extend({
  type: z.string().regex(/^(application\/pdf|image\/(jpeg|jpg|png))$/, 'Only PDF and image files are allowed'),
})

// Validation functions
export const isValidEmail = (email: string): boolean => {
  return emailSchema.safeParse(email).success
}

export const isValidPhone = (phone: string): boolean => {
  return phoneSchema.safeParse(phone).success
}

export const isValidPincode = (pincode: string): boolean => {
  return pincodeSchema.safeParse(pincode).success
}

export const isValidPassword = (password: string): boolean => {
  return passwordSchema.safeParse(password).success
}

export const isValidStudentId = (studentId: string): boolean => {
  return studentIdSchema.safeParse(studentId).success
}

export const isValidAadhaar = (aadhaar: string): boolean => {
  return aadhaarSchema.safeParse(aadhaar).success
}

export const isValidPAN = (pan: string): boolean => {
  return panSchema.safeParse(pan).success
}

export const isValidIFSC = (ifsc: string): boolean => {
  return ifscSchema.safeParse(ifsc).success
}

export const isValidGST = (gst: string): boolean => {
  return gstSchema.safeParse(gst).success
}

export const isValidISBN = (isbn: string): boolean => {
  return isbnSchema.safeParse(isbn).success
}

export const isValidVehicleNumber = (vehicleNumber: string): boolean => {
  return vehicleNumberSchema.safeParse(vehicleNumber).success
}

export const isValidMarks = (marks: number): boolean => {
  return markSchema.safeParse(marks).success
}

export const isValidGPA = (gpa: number): boolean => {
  return gpaSchema.safeParse(gpa).success
}

export const isValidSemester = (semester: number): boolean => {
  return semesterSchema.safeParse(semester).success
}

export const isValidAcademicYear = (year: string): boolean => {
  return academicYearSchema.safeParse(year).success
}

export const isValidTime = (time: string): boolean => {
  return timeSchema.safeParse(time).success
}

export const isValidDate = (date: string): boolean => {
  return dateSchema.safeParse(date).success
}

export const isValidURL = (url: string): boolean => {
  return urlSchema.safeParse(url).success
}
