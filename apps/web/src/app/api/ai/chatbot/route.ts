import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { message, context, conversationId } = body

    // Process the user's message and generate AI response
    const aiResponse = await processUserMessage(message, context, session.user)

    // Store conversation in database (commented out - chatConversation model doesn't exist in schema)
    // const conversation = await db.chatConversation.create({
    //   data: {
    //     userId: session.user.id,
    //     conversationId: conversationId || generateConversationId(),
    //     userMessage: message,
    //     aiResponse: aiResponse.message,
    //     context: context || {},
    //     intent: aiResponse.intent,
    //     confidence: aiResponse.confidence,
    //     metadata: {
    //       timestamp: new Date().toISOString(),
    //       userRole: session.user.role,
    //       responseTime: aiResponse.responseTime
    //     }
    //   }
    // })

    const conversationIdToReturn = conversationId || generateConversationId()

    return NextResponse.json({
      success: true,
      response: aiResponse.message,
      intent: aiResponse.intent,
      confidence: aiResponse.confidence,
      suggestions: aiResponse.suggestions,
      actions: aiResponse.actions,
      conversationId: conversationIdToReturn
    })

  } catch (error) {
    console.error('Chatbot error:', error)
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}

async function processUserMessage(message: string, context: any, user: any) {
  const startTime = Date.now()
  
  // Analyze user intent
  const intent = analyzeIntent(message)
  const confidence = calculateConfidence(message, intent)
  
  let response = ''
  let suggestions: string[] = []
  let actions: any[] = []

  switch (intent) {
    case 'ATTENDANCE_QUERY':
      response = await handleAttendanceQuery(message, user)
      suggestions = [
        'Show my attendance for this month',
        'What is my overall attendance percentage?',
        'Which subjects have low attendance?'
      ]
      actions = [
        { type: 'VIEW_ATTENDANCE', label: 'View Full Attendance', url: '/attendance' }
      ]
      break

    case 'EXAM_QUERY':
      response = await handleExamQuery(message, user)
      suggestions = [
        'Show my latest exam results',
        'What are upcoming exams?',
        'What is my GPA?'
      ]
      actions = [
        { type: 'VIEW_RESULTS', label: 'View Results', url: '/results' },
        { type: 'VIEW_EXAM_SCHEDULE', label: 'Exam Schedule', url: '/exams' }
      ]
      break

    case 'TIMETABLE_QUERY':
      response = await handleTimetableQuery(message, user)
      suggestions = [
        'Show today\'s classes',
        'What is my class schedule for tomorrow?',
        'Show this week\'s timetable'
      ]
      actions = [
        { type: 'VIEW_TIMETABLE', label: 'View Full Timetable', url: '/timetable' }
      ]
      break

    case 'GENERAL_INFO':
      response = await handleGeneralQuery(message, user)
      suggestions = [
        'What are college timings?',
        'How to contact administration?',
        'Show college calendar'
      ]
      break

    case 'TECHNICAL_SUPPORT':
      response = await handleTechnicalSupport(message, user)
      suggestions = [
        'I forgot my password',
        'How to update my profile?',
        'App is not working properly'
      ]
      actions = [
        { type: 'RESET_PASSWORD', label: 'Reset Password', url: '/auth/reset' },
        { type: 'CONTACT_SUPPORT', label: 'Contact Support', url: '/support' }
      ]
      break

    default:
      response = "I'm sorry, I didn't understand your question. Could you please rephrase it or choose from the suggestions below?"
      suggestions = [
        'Check my attendance',
        'View exam results',
        'Today\'s timetable',
        'Academic progress',
        'Assignment updates',
        'Contact support'
      ]
  }

  const responseTime = Date.now() - startTime

  return {
    message: response,
    intent,
    confidence,
    suggestions,
    actions,
    responseTime
  }
}

function analyzeIntent(message: string): string {
  const lowerMessage = message.toLowerCase()
  
  // Attendance related keywords
  if (lowerMessage.includes('attendance') || lowerMessage.includes('present') || lowerMessage.includes('absent')) {
    return 'ATTENDANCE_QUERY'
  }
  
  // Exam related keywords
  if (lowerMessage.includes('exam') || lowerMessage.includes('result') || lowerMessage.includes('marks') || lowerMessage.includes('grade') || lowerMessage.includes('gpa')) {
    return 'EXAM_QUERY'
  }
  
  // Timetable related keywords
  if (lowerMessage.includes('timetable') || lowerMessage.includes('schedule') || lowerMessage.includes('class') || lowerMessage.includes('today') || lowerMessage.includes('tomorrow')) {
    return 'TIMETABLE_QUERY'
  }
  
  // Technical support keywords
  if (lowerMessage.includes('password') || lowerMessage.includes('login') || lowerMessage.includes('error') || lowerMessage.includes('problem') || lowerMessage.includes('help')) {
    return 'TECHNICAL_SUPPORT'
  }
  
  return 'GENERAL_INFO'
}

function calculateConfidence(message: string, intent: string): number {
  // Simple confidence calculation based on keyword matches
  const keywords = getKeywordsForIntent(intent)
  const messageWords = message.toLowerCase().split(' ')
  const matches = messageWords.filter(word => keywords.includes(word)).length
  
  return Math.min(0.9, 0.3 + (matches * 0.2))
}

function getKeywordsForIntent(intent: string): string[] {
  const keywordMap = {
    'ATTENDANCE_QUERY': ['attendance', 'present', 'absent', 'class', 'lecture'],
    'EXAM_QUERY': ['exam', 'result', 'marks', 'grade', 'gpa', 'score'],
    'TIMETABLE_QUERY': ['timetable', 'schedule', 'class', 'today', 'tomorrow'],
    'TECHNICAL_SUPPORT': ['password', 'login', 'error', 'problem', 'help']
  }
  
  return (keywordMap as Record<string, string[]>)[intent] || []
}

// Handler functions for different intents
async function handleAttendanceQuery(message: string, user: any): Promise<string> {
  try {
    // Get user's attendance data
    const attendanceRecords = await db.attendanceRecord.findMany({
      where: { 
        student: { userId: user.id }
      },
      include: {
        subject: true
      },
      orderBy: { date: 'desc' },
      take: 30
    })

    if (attendanceRecords.length === 0) {
      return "I couldn't find any attendance records for you. Please contact your faculty if this seems incorrect."
    }

    const totalClasses = attendanceRecords.length
    const presentClasses = attendanceRecords.filter((record: any) => record.status === 'PRESENT').length
    const attendancePercentage = ((presentClasses / totalClasses) * 100).toFixed(1)

    return `Your current attendance is ${attendancePercentage}% (${presentClasses} out of ${totalClasses} classes). ${
      parseFloat(attendancePercentage) < 75 
        ? "⚠️ Your attendance is below the required 75%. Please attend classes regularly." 
        : "✅ Great! Your attendance is above the required threshold."
    }`
  } catch (error) {
    return "I'm having trouble accessing your attendance data right now. Please try again later."
  }
}

async function handleFeeQuery(message: string, user: any): Promise<string> {
  try {
    const feeRecords = await db.feeRecord.findMany({
      where: { 
        student: { userId: user.id }
      },
      orderBy: { createdAt: 'desc' },
      take: 5
    })

    if (feeRecords.length === 0) {
      return "I couldn't find any fee records for you. Please contact the accounts office."
    }

    const pendingFees = feeRecords.filter((record: any) => record.status === 'PENDING')
    const totalPending = pendingFees.reduce((sum: number, record: any) => sum + Number(record.dueAmount), 0)

    if (totalPending > 0) {
      return `You have pending fees of ₹${totalPending.toLocaleString()}. ${
        pendingFees.length === 1 
          ? `Due date: ${pendingFees[0].dueDate.toLocaleDateString()}`
          : `${pendingFees.length} pending payments`
      }. You can pay online through the fees section.`
    } else {
      return "✅ Great! You have no pending fees. All your payments are up to date."
    }
  } catch (error) {
    return "I'm having trouble accessing your fee information right now. Please try again later."
  }
}

async function handleExamQuery(message: string, user: any): Promise<string> {
  try {
    const examResults = await db.examResult.findMany({
      where: { 
        student: { userId: user.id }
      },
      include: {
        examination: {
          include: {
            subject: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 5
    })

    if (examResults.length === 0) {
      return "I couldn't find any exam results for you yet. Results will be available once published by your faculty."
    }

    const latestResult = examResults[0]
    const avgMarks = examResults.reduce((sum: number, result: any) => sum + result.marksObtained, 0) / examResults.length

    return `Your latest result: ${latestResult.examination.subject.name} - ${latestResult.marksObtained}/${latestResult.examination.maxMarks} (Grade: ${latestResult.grade}). Your average score across ${examResults.length} exams is ${avgMarks.toFixed(1)}.`
  } catch (error) {
    return "I'm having trouble accessing your exam results right now. Please try again later."
  }
}

async function handleTimetableQuery(message: string, user: any): Promise<string> {
  // This would integrate with timetable data
  return "Here's your class schedule for today: 9:00 AM - Mathematics, 11:00 AM - Physics, 2:00 PM - Computer Science. You can view your complete timetable in the timetable section."
}

async function handleLibraryQuery(message: string, user: any): Promise<string> {
  try {
    const libraryRecords = await db.libraryRecord.findMany({
      where: { 
        student: { userId: user.id },
        status: 'ISSUED'
      },
      include: {
        book: true
      }
    })

    if (libraryRecords.length === 0) {
      return "You currently have no books issued from the library. You can search and issue books from the library section."
    }

    const bookList = libraryRecords.map((record: any) => 
      `"${record.book.title}" (Due: ${record.dueDate.toLocaleDateString()})`
    ).join(', ')

    return `You have ${libraryRecords.length} book(s) currently issued: ${bookList}. Please return them before the due date to avoid fines.`
  } catch (error) {
    return "I'm having trouble accessing your library records right now. Please try again later."
  }
}

async function handleHostelQuery(message: string, user: any): Promise<string> {
  try {
    const hostelAllocation = await db.hostelAllocation.findFirst({
      where: { 
        student: { userId: user.id }
      },
      include: {
        room: {
          include: {
            hostel: true
          }
        }
      }
    })

    if (!hostelAllocation) {
      return "You don't seem to have a hostel room allocated. Please contact the hostel office for room allocation."
    }

    return `Your room details: ${hostelAllocation.room.hostel.name}, Room ${hostelAllocation.room.roomNumber}. For any room-related queries, contact the hostel warden.`
  } catch (error) {
    return "I'm having trouble accessing your hostel information right now. Please try again later."
  }
}

async function handleTransportQuery(message: string, user: any): Promise<string> {
  return "Our college provides bus services on multiple routes. Bus timings: Morning pickup at 7:30 AM, Evening drop at 5:30 PM. You can view all routes and book transport from the transport section."
}

async function handleGeneralQuery(message: string, user: any): Promise<string> {
  return "College timings: 9:00 AM to 5:00 PM (Monday to Friday). For any queries, you can contact the administration office at admin@college.edu or call +91-1234567890. You can also check the college calendar for important dates and events."
}

async function handleTechnicalSupport(message: string, user: any): Promise<string> {
  if (message.toLowerCase().includes('password')) {
    return "To reset your password, click on 'Forgot Password' on the login page and follow the instructions. If you're still having trouble, contact IT support at it-support@college.edu."
  }
  
  return "For technical support, please contact our IT helpdesk at it-support@college.edu or call +91-1234567890 (Ext: 123). You can also submit a support ticket through the support section."
}

function generateConversationId(): string {
  return `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}
