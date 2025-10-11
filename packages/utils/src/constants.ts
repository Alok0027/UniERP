export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
] as const

export const BLOOD_GROUPS = [
  'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'
] as const

export const RELIGIONS = [
  'Hinduism',
  'Islam',
  'Christianity',
  'Sikhism',
  'Buddhism',
  'Jainism',
  'Zoroastrianism',
  'Judaism',
  'Other'
] as const

export const RELATIONSHIPS = [
  'Father',
  'Mother',
  'Guardian',
  'Uncle',
  'Aunt',
  'Grandfather',
  'Grandmother',
  'Brother',
  'Sister',
  'Other'
] as const

export const COURSE_TYPES = [
  'B.Tech',
  'B.E.',
  'B.Sc',
  'B.Com',
  'B.A.',
  'BBA',
  'BCA',
  'M.Tech',
  'M.E.',
  'M.Sc',
  'M.Com',
  'M.A.',
  'MBA',
  'MCA',
  'Ph.D'
] as const

export const DEPARTMENTS = [
  'Computer Science and Engineering',
  'Information Technology',
  'Electronics and Communication Engineering',
  'Electrical and Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'Aerospace Engineering',
  'Biotechnology',
  'Mathematics',
  'Physics',
  'Chemistry',
  'English',
  'Commerce',
  'Management',
  'Economics'
] as const

export const DESIGNATIONS = [
  'Professor',
  'Associate Professor',
  'Assistant Professor',
  'Lecturer',
  'Senior Lecturer',
  'Principal',
  'Vice Principal',
  'Head of Department',
  'Dean',
  'Director',
  'Registrar',
  'Controller of Examinations',
  'Librarian',
  'Lab Assistant',
  'Administrative Officer',
  'Accountant',
  'Clerk',
  'Security Guard',
  'Maintenance Staff'
] as const

export const ACADEMIC_YEARS = (() => {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let i = currentYear - 5; i <= currentYear + 5; i++) {
    years.push(`${i}-${i + 1}`)
  }
  return years
})()

export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8] as const

export const SECTIONS = ['A', 'B', 'C', 'D', 'E'] as const

export const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
] as const

export const TIME_SLOTS = [
  '09:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-13:00',
  '13:00-14:00',
  '14:00-15:00',
  '15:00-16:00',
  '16:00-17:00'
] as const

export const GRADE_POINTS = {
  'A+': 10,
  'A': 9,
  'B+': 8,
  'B': 7,
  'C+': 6,
  'C': 5,
  'D': 4,
  'F': 0
} as const

export const PAYMENT_METHODS = [
  'Cash',
  'Cheque',
  'Demand Draft',
  'UPI',
  'Net Banking',
  'Credit Card',
  'Debit Card'
] as const

export const DOCUMENT_TYPES = [
  'Photo',
  'Signature',
  'Class 10 Certificate',
  'Class 12 Certificate',
  'Transfer Certificate',
  'Migration Certificate',
  'Caste Certificate',
  'Income Certificate',
  'Domicile Certificate',
  'Aadhaar Card',
  'PAN Card',
  'Passport'
] as const

export const NOTIFICATION_TYPES = [
  'Admission',
  'Fee',
  'Examination',
  'Attendance',
  'Library',
  'Hostel',
  'Transport',
  'General',
  'Emergency'
] as const
