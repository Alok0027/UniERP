import { z } from 'zod'

// User schemas
export const createUserSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).optional(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().optional(),
  role: z.enum(['SUPER_ADMIN', 'ADMIN', 'PRINCIPAL', 'HOD', 'FACULTY', 'STAFF', 'STUDENT', 'PARENT', 'ALUMNI']),
})

export const updateUserSchema = createUserSchema.partial().omit({ password: true })

export const changePasswordSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string().min(8),
  confirmPassword: z.string().min(8),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

// Student schemas
export const createStudentSchema = z.object({
  userId: z.string(),
  studentId: z.string(),
  admissionNumber: z.string(),
  admissionDate: z.date(),
  course: z.string(),
  semester: z.number().min(1).max(8),
  section: z.string().optional(),
  batch: z.string(),
  category: z.enum(['GENERAL', 'OBC', 'SC', 'ST', 'EWS']),
  bloodGroup: z.string().optional(),
  dateOfBirth: z.date(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  nationality: z.string().default('Indian'),
  religion: z.string().optional(),
  caste: z.string().optional(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    pincode: z.string(),
    country: z.string().default('India'),
  }),
  emergencyContact: z.object({
    name: z.string(),
    relation: z.string(),
    phone: z.string(),
    email: z.string().email().optional(),
  }),
  parentId: z.string().optional(),
})

export const updateStudentSchema = createStudentSchema.partial()

// Admission schemas
export const createAdmissionFormSchema = z.object({
  studentId: z.string(),
  applicationNumber: z.string(),
  course: z.string(),
  category: z.enum(['GENERAL', 'OBC', 'SC', 'ST', 'EWS']),
  marks: z.object({
    class10: z.number().min(0).max(100),
    class12: z.number().min(0).max(100),
    entrance: z.number().min(0).max(100).optional(),
  }),
  documents: z.object({
    photo: z.string(),
    signature: z.string(),
    class10Certificate: z.string(),
    class12Certificate: z.string(),
    casteCertificate: z.string().optional(),
    incomeCertificate: z.string().optional(),
  }),
})

// Fee schemas
export const createFeeRecordSchema = z.object({
  studentId: z.string(),
  semester: z.number().min(1).max(8),
  academicYear: z.string(),
  totalAmount: z.number().positive(),
  dueDate: z.date(),
})

export const payFeeSchema = z.object({
  feeRecordId: z.string(),
  amount: z.number().positive(),
  paymentMethod: z.string(),
  transactionId: z.string(),
})

// Attendance schemas
export const markAttendanceSchema = z.object({
  studentId: z.string(),
  subjectId: z.string(),
  facultyId: z.string(),
  date: z.date(),
  status: z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']),
  remarks: z.string().optional(),
})

// Examination schemas
export const createExaminationSchema = z.object({
  name: z.string(),
  subjectId: z.string(),
  facultyId: z.string(),
  examType: z.enum(['INTERNAL', 'SEMESTER', 'ANNUAL', 'SUPPLEMENTARY']),
  date: z.date(),
  startTime: z.string(),
  endTime: z.string(),
  room: z.string(),
  maxMarks: z.number().positive(),
  passingMarks: z.number().positive(),
  semester: z.number().min(1).max(8),
})

export const createExamResultSchema = z.object({
  studentId: z.string(),
  examinationId: z.string(),
  marksObtained: z.number().min(0),
  grade: z.string().optional(),
  remarks: z.string().optional(),
})

// Library schemas
export const createBookSchema = z.object({
  isbn: z.string(),
  title: z.string(),
  author: z.string(),
  publisher: z.string(),
  category: z.string(),
  totalCopies: z.number().positive(),
  price: z.number().positive(),
  location: z.string(),
})

export const issueBookSchema = z.object({
  studentId: z.string(),
  bookId: z.string(),
  dueDate: z.date(),
})

// Hostel schemas
export const createHostelSchema = z.object({
  name: z.string(),
  type: z.enum(['BOYS', 'GIRLS', 'MIXED']),
  totalRooms: z.number().positive(),
  warden: z.string(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    pincode: z.string(),
  }),
})

export const createRoomSchema = z.object({
  hostelId: z.string(),
  roomNumber: z.string(),
  capacity: z.number().positive(),
  rent: z.number().positive(),
})

export const allocateRoomSchema = z.object({
  studentId: z.string(),
  roomId: z.string(),
})

// Transport schemas
export const createVehicleSchema = z.object({
  vehicleNumber: z.string(),
  type: z.enum(['BUS', 'VAN', 'CAR']),
  capacity: z.number().positive(),
  driver: z.string(),
  route: z.string(),
})

export const bookTransportSchema = z.object({
  studentId: z.string(),
  vehicleId: z.string(),
  pickup: z.string(),
  drop: z.string(),
  fee: z.number().positive(),
})

// Communication schemas
export const createNotificationSchema = z.object({
  userId: z.string(),
  title: z.string(),
  message: z.string(),
  type: z.enum(['INFO', 'WARNING', 'SUCCESS', 'ERROR', 'REMINDER']),
})

export const createAnnouncementSchema = z.object({
  title: z.string(),
  content: z.string(),
  targetRole: z.enum(['SUPER_ADMIN', 'ADMIN', 'PRINCIPAL', 'HOD', 'FACULTY', 'STAFF', 'STUDENT', 'PARENT', 'ALUMNI']).optional(),
})

// Type exports
export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>
export type CreateStudentInput = z.infer<typeof createStudentSchema>
export type UpdateStudentInput = z.infer<typeof updateStudentSchema>
export type CreateAdmissionFormInput = z.infer<typeof createAdmissionFormSchema>
export type CreateFeeRecordInput = z.infer<typeof createFeeRecordSchema>
export type PayFeeInput = z.infer<typeof payFeeSchema>
export type MarkAttendanceInput = z.infer<typeof markAttendanceSchema>
export type CreateExaminationInput = z.infer<typeof createExaminationSchema>
export type CreateExamResultInput = z.infer<typeof createExamResultSchema>
export type CreateBookInput = z.infer<typeof createBookSchema>
export type IssueBookInput = z.infer<typeof issueBookSchema>
export type CreateHostelInput = z.infer<typeof createHostelSchema>
export type CreateRoomInput = z.infer<typeof createRoomSchema>
export type AllocateRoomInput = z.infer<typeof allocateRoomSchema>
export type CreateVehicleInput = z.infer<typeof createVehicleSchema>
export type BookTransportInput = z.infer<typeof bookTransportSchema>
export type CreateNotificationInput = z.infer<typeof createNotificationSchema>
export type CreateAnnouncementInput = z.infer<typeof createAnnouncementSchema>
