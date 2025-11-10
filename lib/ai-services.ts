import OpenAI from 'openai'
import { prisma } from './prisma'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

// AI Service Types
export interface PredictionResult {
  prediction: number
  confidence: number
  factors: string[]
  recommendations: string[]
}

export interface StudentRiskAnalysis {
  studentId: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  riskScore: number
  factors: {
    attendance: number
    grades: number
    engagement: number
    financial: number
  }
  recommendations: string[]
  interventions: string[]
}

export interface ChatbotResponse {
  message: string
  intent: string
  confidence: number
  actions?: any[]
  followUp?: string[]
}

export interface DocumentAnalysis {
  documentType: string
  isValid: boolean
  confidence: number
  extractedData: Record<string, any>
  issues: string[]
}

// ============================================================================
// PREDICTIVE ANALYTICS
// ============================================================================

export class PredictiveAnalytics {
  
  // Predict student dropout risk
  static async analyzeStudentRisk(studentId: string): Promise<StudentRiskAnalysis> {
    try {
      // Fetch student data
      const student = await prisma.student.findUnique({
        where: { id: studentId },
        include: {
          user: true,
          grades: true,
          attendanceRecords: true,
          feeRecords: true,
          enrollments: true
        }
      })

      if (!student) {
        throw new Error('Student not found')
      }

      // Calculate risk factors
      const attendanceScore = this.calculateAttendanceScore(student.attendanceRecords)
      const gradeScore = this.calculateGradeScore(student.grades)
      const engagementScore = this.calculateEngagementScore(student)
      const financialScore = this.calculateFinancialScore(student.feeRecords)

      // Calculate overall risk score (weighted average)
      const riskScore = (
        attendanceScore * 0.3 +
        gradeScore * 0.35 +
        engagementScore * 0.2 +
        financialScore * 0.15
      )

      // Determine risk level
      let riskLevel: 'low' | 'medium' | 'high' | 'critical'
      if (riskScore >= 80) riskLevel = 'low'
      else if (riskScore >= 60) riskLevel = 'medium'
      else if (riskScore >= 40) riskLevel = 'high'
      else riskLevel = 'critical'

      // Generate recommendations
      const recommendations = this.generateRecommendations(riskLevel, {
        attendance: attendanceScore,
        grades: gradeScore,
        engagement: engagementScore,
        financial: financialScore
      })

      // Generate interventions
      const interventions = this.generateInterventions(riskLevel, recommendations)

      return {
        studentId,
        riskLevel,
        riskScore,
        factors: {
          attendance: attendanceScore,
          grades: gradeScore,
          engagement: engagementScore,
          financial: financialScore
        },
        recommendations,
        interventions
      }
    } catch (error) {
      console.error('Error analyzing student risk:', error)
      throw error
    }
  }

  // Predict enrollment trends
  static async predictEnrollmentTrends(course: string, years: number = 3): Promise<PredictionResult> {
    try {
      // Fetch historical enrollment data
      const historicalData = await prisma.enrollment.groupBy({
        by: ['academicYear'],
        where: {
          course: {
            name: course
          }
        },
        _count: {
          id: true
        },
        orderBy: {
          academicYear: 'asc'
        }
      })

      // Simple linear regression for trend prediction
      const enrollments = historicalData.map(d => d._count.id)
      const trend = this.calculateTrend(enrollments)
      
      // Predict future enrollments
      const futureEnrollments = []
      for (let i = 1; i <= years; i++) {
        const predicted = enrollments[enrollments.length - 1] + (trend * i)
        futureEnrollments.push(Math.max(0, Math.round(predicted)))
      }

      const confidence = this.calculateConfidence(enrollments, trend)
      
      return {
        prediction: futureEnrollments[0],
        confidence,
        factors: ['Historical trends', 'Market demand', 'Course popularity'],
        recommendations: this.generateEnrollmentRecommendations(trend, confidence)
      }
    } catch (error) {
      console.error('Error predicting enrollment trends:', error)
      throw error
    }
  }

  // Predict fee collection rates
  static async predictFeeCollection(semester: string, academicYear: string): Promise<PredictionResult> {
    try {
      // Fetch historical fee collection data
      const feeData = await prisma.feeRecord.findMany({
        where: {
          semester,
          academicYear
        },
        include: {
          payments: true
        }
      })

      const totalFees = feeData.reduce((sum, fee) => sum + fee.amount, 0)
      const collectedFees = feeData.reduce((sum, fee) => sum + fee.paidAmount, 0)
      const collectionRate = totalFees > 0 ? (collectedFees / totalFees) * 100 : 0

      // Predict based on historical patterns and current trends
      const prediction = Math.min(100, collectionRate + this.calculateSeasonalAdjustment())
      const confidence = this.calculateCollectionConfidence(feeData)

      return {
        prediction,
        confidence,
        factors: ['Payment history', 'Economic conditions', 'Seasonal patterns'],
        recommendations: this.generateCollectionRecommendations(collectionRate, prediction)
      }
    } catch (error) {
      console.error('Error predicting fee collection:', error)
      throw error
    }
  }

  // Helper methods for calculations
  private static calculateAttendanceScore(attendanceRecords: any[]): number {
    if (attendanceRecords.length === 0) return 50
    
    const presentCount = attendanceRecords.filter(r => r.status === 'PRESENT').length
    const totalCount = attendanceRecords.length
    return (presentCount / totalCount) * 100
  }

  private static calculateGradeScore(grades: any[]): number {
    if (grades.length === 0) return 50
    
    const avgPercentage = grades.reduce((sum, grade) => sum + grade.percentage, 0) / grades.length
    return Math.min(100, avgPercentage)
  }

  private static calculateEngagementScore(student: any): number {
    // Mock engagement calculation based on various factors
    let score = 70 // Base score
    
    // Adjust based on login frequency, assignment submissions, etc.
    if (student.user.lastLogin) {
      const daysSinceLogin = Math.floor((Date.now() - new Date(student.user.lastLogin).getTime()) / (1000 * 60 * 60 * 24))
      if (daysSinceLogin > 7) score -= 20
      else if (daysSinceLogin > 3) score -= 10
    }
    
    return Math.max(0, Math.min(100, score))
  }

  private static calculateFinancialScore(feeRecords: any[]): number {
    if (feeRecords.length === 0) return 100
    
    const totalDue = feeRecords.reduce((sum, fee) => sum + fee.amount, 0)
    const totalPaid = feeRecords.reduce((sum, fee) => sum + fee.paidAmount, 0)
    
    return totalDue > 0 ? (totalPaid / totalDue) * 100 : 100
  }

  private static generateRecommendations(riskLevel: string, factors: any): string[] {
    const recommendations = []
    
    if (factors.attendance < 75) {
      recommendations.push('Implement attendance monitoring and intervention')
    }
    if (factors.grades < 60) {
      recommendations.push('Provide academic support and tutoring')
    }
    if (factors.engagement < 50) {
      recommendations.push('Increase student engagement activities')
    }
    if (factors.financial < 80) {
      recommendations.push('Offer financial counseling and payment plans')
    }
    
    return recommendations
  }

  private static generateInterventions(riskLevel: string, recommendations: string[]): string[] {
    const interventions = []
    
    switch (riskLevel) {
      case 'critical':
        interventions.push('Immediate counselor meeting', 'Parent notification', 'Academic probation review')
        break
      case 'high':
        interventions.push('Weekly check-ins', 'Peer mentoring assignment', 'Study group enrollment')
        break
      case 'medium':
        interventions.push('Monthly progress review', 'Optional tutoring', 'Career guidance')
        break
      case 'low':
        interventions.push('Quarterly review', 'Leadership opportunities')
        break
    }
    
    return interventions
  }

  private static calculateTrend(data: number[]): number {
    if (data.length < 2) return 0
    
    const n = data.length
    const sumX = (n * (n - 1)) / 2
    const sumY = data.reduce((a, b) => a + b, 0)
    const sumXY = data.reduce((sum, y, x) => sum + x * y, 0)
    const sumX2 = data.reduce((sum, _, x) => sum + x * x, 0)
    
    return (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
  }

  private static calculateConfidence(data: number[], trend: number): number {
    // Simple confidence calculation based on data consistency
    const variance = this.calculateVariance(data)
    const confidence = Math.max(0.5, Math.min(0.95, 1 - (variance / 1000)))
    return Math.round(confidence * 100)
  }

  private static calculateVariance(data: number[]): number {
    const mean = data.reduce((a, b) => a + b, 0) / data.length
    return data.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / data.length
  }

  private static calculateSeasonalAdjustment(): number {
    const month = new Date().getMonth()
    // Higher collection rates at beginning of semester
    if (month === 6 || month === 0) return 5 // July or January
    if (month === 7 || month === 1) return 3 // August or February
    return 0
  }

  private static calculateCollectionConfidence(feeData: any[]): number {
    // Confidence based on data completeness and consistency
    const completeness = feeData.length > 10 ? 90 : feeData.length * 9
    return Math.min(95, completeness)
  }

  private static generateEnrollmentRecommendations(trend: number, confidence: number): string[] {
    const recommendations = []
    
    if (trend > 0) {
      recommendations.push('Increase capacity planning', 'Enhance marketing efforts')
    } else if (trend < 0) {
      recommendations.push('Review curriculum relevance', 'Improve course marketing', 'Consider program updates')
    }
    
    if (confidence < 70) {
      recommendations.push('Collect more historical data', 'Implement better tracking')
    }
    
    return recommendations
  }

  private static generateCollectionRecommendations(current: number, predicted: number): string[] {
    const recommendations = []
    
    if (current < 80) {
      recommendations.push('Implement automated reminders', 'Offer payment plans')
    }
    if (predicted < current) {
      recommendations.push('Early intervention needed', 'Review fee structure')
    }
    
    return recommendations
  }
}

// ============================================================================
// CHATBOT SERVICE
// ============================================================================

export class ChatbotService {
  
  static async processMessage(message: string, userId: string, context?: any): Promise<ChatbotResponse> {
    try {
      // Determine intent using simple keyword matching (can be enhanced with NLP)
      const intent = this.determineIntent(message)
      
      // Generate response based on intent
      const response = await this.generateResponse(message, intent, userId, context)
      
      return response
    } catch (error) {
      console.error('Error processing chatbot message:', error)
      return {
        message: 'I apologize, but I encountered an error. Please try again or contact support.',
        intent: 'error',
        confidence: 0
      }
    }
  }

  private static determineIntent(message: string): string {
    const lowerMessage = message.toLowerCase()
    
    if (lowerMessage.includes('grade') || lowerMessage.includes('marks') || lowerMessage.includes('result')) {
      return 'grades_inquiry'
    }
    if (lowerMessage.includes('attendance') || lowerMessage.includes('absent') || lowerMessage.includes('present')) {
      return 'attendance_inquiry'
    }
    if (lowerMessage.includes('fee') || lowerMessage.includes('payment') || lowerMessage.includes('due')) {
      return 'fees_inquiry'
    }
    if (lowerMessage.includes('schedule') || lowerMessage.includes('timetable') || lowerMessage.includes('class')) {
      return 'schedule_inquiry'
    }
    if (lowerMessage.includes('library') || lowerMessage.includes('book') || lowerMessage.includes('issue')) {
      return 'library_inquiry'
    }
    if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return 'help_request'
    }
    
    return 'general_inquiry'
  }

  private static async generateResponse(
    message: string, 
    intent: string, 
    userId: string, 
    context?: any
  ): Promise<ChatbotResponse> {
    
    switch (intent) {
      case 'grades_inquiry':
        return await this.handleGradesInquiry(userId)
      
      case 'attendance_inquiry':
        return await this.handleAttendanceInquiry(userId)
      
      case 'fees_inquiry':
        return await this.handleFeesInquiry(userId)
      
      case 'schedule_inquiry':
        return await this.handleScheduleInquiry(userId)
      
      case 'library_inquiry':
        return await this.handleLibraryInquiry(userId)
      
      case 'help_request':
        return this.handleHelpRequest()
      
      default:
        return await this.handleGeneralInquiry(message, userId)
    }
  }

  private static async handleGradesInquiry(userId: string): Promise<ChatbotResponse> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          student: {
            include: {
              grades: {
                orderBy: { date: 'desc' },
                take: 5
              }
            }
          }
        }
      })

      if (!user?.student) {
        return {
          message: 'I can only provide grade information to students. Please contact your academic advisor for assistance.',
          intent: 'grades_inquiry',
          confidence: 90
        }
      }

      const recentGrades = user.student.grades
      if (recentGrades.length === 0) {
        return {
          message: 'No grades found in your record yet. Please check back after your assessments are graded.',
          intent: 'grades_inquiry',
          confidence: 95
        }
      }

      const gradesSummary = recentGrades.map(g => 
        `${g.subject}: ${g.grade} (${g.percentage}%)`
      ).join('\n')

      return {
        message: `Here are your recent grades:\n\n${gradesSummary}\n\nYour current CGPA is ${user.student.currentCGPA || 'not calculated yet'}.`,
        intent: 'grades_inquiry',
        confidence: 95,
        actions: [{ type: 'view_detailed_grades', url: '/student-portal/grades' }]
      }
    } catch (error) {
      return {
        message: 'I encountered an error retrieving your grades. Please try again later.',
        intent: 'grades_inquiry',
        confidence: 50
      }
    }
  }

  private static async handleAttendanceInquiry(userId: string): Promise<ChatbotResponse> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          student: {
            include: {
              attendanceRecords: {
                orderBy: { date: 'desc' },
                take: 10
              }
            }
          }
        }
      })

      if (!user?.student) {
        return {
          message: 'I can only provide attendance information to students.',
          intent: 'attendance_inquiry',
          confidence: 90
        }
      }

      const attendancePercentage = user.student.attendance || 0
      const recentRecords = user.student.attendanceRecords

      let statusMessage = ''
      if (attendancePercentage >= 85) {
        statusMessage = 'Excellent attendance! Keep it up! 🎉'
      } else if (attendancePercentage >= 75) {
        statusMessage = 'Good attendance, but there\'s room for improvement.'
      } else {
        statusMessage = '⚠️ Your attendance is below the required minimum. Please attend classes regularly.'
      }

      return {
        message: `Your current attendance is ${attendancePercentage}%.\n\n${statusMessage}`,
        intent: 'attendance_inquiry',
        confidence: 95,
        actions: [{ type: 'view_detailed_attendance', url: '/student-portal/attendance' }]
      }
    } catch (error) {
      return {
        message: 'I encountered an error retrieving your attendance. Please try again later.',
        intent: 'attendance_inquiry',
        confidence: 50
      }
    }
  }

  private static async handleFeesInquiry(userId: string): Promise<ChatbotResponse> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          student: {
            include: {
              feeRecords: {
                where: { status: { not: 'PAID' } },
                orderBy: { dueDate: 'asc' }
              }
            }
          }
        }
      })

      if (!user?.student) {
        return {
          message: 'I can only provide fee information to students.',
          intent: 'fees_inquiry',
          confidence: 90
        }
      }

      const pendingFees = user.student.feeRecords
      if (pendingFees.length === 0) {
        return {
          message: '✅ Great news! You have no pending fees. All your payments are up to date.',
          intent: 'fees_inquiry',
          confidence: 95
        }
      }

      const totalDue = pendingFees.reduce((sum, fee) => sum + (fee.amount - fee.paidAmount), 0)
      const nextDue = pendingFees[0]

      return {
        message: `You have ${pendingFees.length} pending fee(s) totaling ₹${totalDue.toLocaleString()}.\n\nNext due: ${nextDue.feeType} - ₹${(nextDue.amount - nextDue.paidAmount).toLocaleString()} by ${new Date(nextDue.dueDate).toLocaleDateString()}`,
        intent: 'fees_inquiry',
        confidence: 95,
        actions: [{ type: 'pay_fees', url: '/student-portal/fees' }],
        followUp: ['Would you like to make a payment now?', 'Do you need information about payment methods?']
      }
    } catch (error) {
      return {
        message: 'I encountered an error retrieving your fee information. Please try again later.',
        intent: 'fees_inquiry',
        confidence: 50
      }
    }
  }

  private static async handleScheduleInquiry(userId: string): Promise<ChatbotResponse> {
    // Mock schedule response - would integrate with actual timetable system
    return {
      message: 'Here\'s your schedule for today:\n\n9:00 AM - Data Structures (Room 101)\n11:00 AM - Database Systems (Lab 2)\n2:00 PM - Computer Networks (Room 205)\n\nFor your complete timetable, visit the student portal.',
      intent: 'schedule_inquiry',
      confidence: 80,
      actions: [{ type: 'view_full_schedule', url: '/student-portal/schedule' }]
    }
  }

  private static async handleLibraryInquiry(userId: string): Promise<ChatbotResponse> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          student: {
            include: {
              libraryIssues: {
                where: { status: 'ISSUED' },
                include: { book: true }
              }
            }
          }
        }
      })

      if (!user?.student) {
        return {
          message: 'I can only provide library information to students.',
          intent: 'library_inquiry',
          confidence: 90
        }
      }

      const issuedBooks = user.student.libraryIssues
      if (issuedBooks.length === 0) {
        return {
          message: 'You currently have no books issued from the library. You can search and reserve books through the library portal.',
          intent: 'library_inquiry',
          confidence: 95,
          actions: [{ type: 'browse_library', url: '/student-portal/library' }]
        }
      }

      const booksList = issuedBooks.map(issue => 
        `📚 ${issue.book.title} (Due: ${new Date(issue.dueDate).toLocaleDateString()})`
      ).join('\n')

      return {
        message: `You have ${issuedBooks.length} book(s) currently issued:\n\n${booksList}\n\nPlease return books on time to avoid fines.`,
        intent: 'library_inquiry',
        confidence: 95,
        actions: [{ type: 'view_library_account', url: '/student-portal/library' }]
      }
    } catch (error) {
      return {
        message: 'I encountered an error retrieving your library information. Please try again later.',
        intent: 'library_inquiry',
        confidence: 50
      }
    }
  }

  private static handleHelpRequest(): ChatbotResponse {
    return {
      message: `I'm here to help! I can assist you with:

📊 Grades and academic performance
📅 Attendance records
💰 Fee payments and due dates
📚 Library books and reservations
🕐 Class schedules
❓ General college information

Just ask me anything about these topics, and I'll do my best to help!`,
      intent: 'help_request',
      confidence: 100,
      followUp: ['What would you like to know about?', 'Is there something specific I can help you with?']
    }
  }

  private static async handleGeneralInquiry(message: string, userId: string): Promise<ChatbotResponse> {
    try {
      // Use OpenAI for general inquiries if API key is available
      if (process.env.OPENAI_API_KEY) {
        const completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content: "You are a helpful college ERP assistant. Provide concise, helpful responses about college-related topics. If you don't know something specific about the college, suggest contacting the appropriate department."
            },
            {
              role: "user",
              content: message
            }
          ],
          max_tokens: 150,
          temperature: 0.7
        })

        return {
          message: completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response. Please try again.',
          intent: 'general_inquiry',
          confidence: 80
        }
      }
    } catch (error) {
      console.error('OpenAI API error:', error)
    }

    // Fallback response
    return {
      message: 'I understand you have a question, but I might need more specific information to help you better. Could you please rephrase your question or ask about grades, attendance, fees, library, or schedule?',
      intent: 'general_inquiry',
      confidence: 60,
      followUp: ['Try asking about your grades', 'Check your attendance', 'View pending fees']
    }
  }
}

// ============================================================================
// COMPUTER VISION SERVICE
// ============================================================================

export class ComputerVisionService {
  
  // Analyze document for verification
  static async analyzeDocument(imageData: string, documentType: string): Promise<DocumentAnalysis> {
    try {
      // Mock document analysis - in production, this would use actual CV services
      const analysis = await this.mockDocumentAnalysis(imageData, documentType)
      
      return analysis
    } catch (error) {
      console.error('Error analyzing document:', error)
      throw error
    }
  }

  // Verify biometric data
  static async verifyBiometric(biometricData: string, userId: string): Promise<{
    verified: boolean
    confidence: number
    message: string
  }> {
    try {
      // Mock biometric verification - in production, this would use actual biometric services
      const verification = await this.mockBiometricVerification(biometricData, userId)
      
      return verification
    } catch (error) {
      console.error('Error verifying biometric:', error)
      throw error
    }
  }

  // Extract text from images (OCR)
  static async extractText(imageData: string): Promise<{
    text: string
    confidence: number
    boundingBoxes: any[]
  }> {
    try {
      // Mock OCR - in production, this would use services like Google Vision API or AWS Textract
      const extraction = await this.mockTextExtraction(imageData)
      
      return extraction
    } catch (error) {
      console.error('Error extracting text:', error)
      throw error
    }
  }

  // Mock implementations (replace with actual CV services)
  private static async mockDocumentAnalysis(imageData: string, documentType: string): Promise<DocumentAnalysis> {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockResults: Record<string, DocumentAnalysis> = {
      'aadhaar': {
        documentType: 'Aadhaar Card',
        isValid: true,
        confidence: 92,
        extractedData: {
          name: 'Rahul Sharma',
          aadhaarNumber: '1234-5678-9012',
          dateOfBirth: '15/05/2002',
          address: '123 Main Street, Gurgaon, Haryana'
        },
        issues: []
      },
      'marksheet': {
        documentType: '12th Marksheet',
        isValid: true,
        confidence: 88,
        extractedData: {
          studentName: 'Rahul Sharma',
          rollNumber: '1234567',
          board: 'CBSE',
          year: '2021',
          percentage: '95.2%',
          subjects: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Computer Science']
        },
        issues: ['Minor image quality issues']
      },
      'passport': {
        documentType: 'Passport',
        isValid: true,
        confidence: 95,
        extractedData: {
          passportNumber: 'A1234567',
          name: 'Rahul Sharma',
          dateOfBirth: '15/05/2002',
          nationality: 'Indian',
          issueDate: '01/01/2020',
          expiryDate: '01/01/2030'
        },
        issues: []
      }
    }
    
    return mockResults[documentType] || {
      documentType: 'Unknown',
      isValid: false,
      confidence: 0,
      extractedData: {},
      issues: ['Document type not recognized']
    }
  }

  private static async mockBiometricVerification(biometricData: string, userId: string): Promise<{
    verified: boolean
    confidence: number
    message: string
  }> {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock verification result
    const confidence = Math.random() * 30 + 70 // 70-100% confidence
    const verified = confidence > 80
    
    return {
      verified,
      confidence: Math.round(confidence),
      message: verified 
        ? `Biometric verification successful with ${Math.round(confidence)}% confidence`
        : `Biometric verification failed. Confidence: ${Math.round(confidence)}%`
    }
  }

  private static async mockTextExtraction(imageData: string): Promise<{
    text: string
    confidence: number
    boundingBoxes: any[]
  }> {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // Mock extracted text
    const mockTexts = [
      "GOVERNMENT OF INDIA\nAadhaar\n1234 5678 9012\nRahul Sharma\nDOB: 15/05/2002",
      "CENTRAL BOARD OF SECONDARY EDUCATION\nSENIOR SCHOOL CERTIFICATE\nRoll No: 1234567\nRahul Sharma\nPercentage: 95.2%",
      "PASSPORT\nRepublic of India\nA1234567\nRahul Sharma\nDate of Birth: 15/05/2002"
    ]
    
    const randomText = mockTexts[Math.floor(Math.random() * mockTexts.length)]
    
    return {
      text: randomText,
      confidence: Math.round(Math.random() * 20 + 80), // 80-100% confidence
      boundingBoxes: [] // Mock bounding boxes would be here
    }
  }
}

// Export all AI services
export {
  PredictiveAnalytics,
  ChatbotService,
  ComputerVisionService
}
