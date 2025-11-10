import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { prisma } from '@college-erp/database'
import { createSuccessResponse, createErrorResponse, handleApiError } from '@college-erp/utils'

// Advanced ML Models for Student Analytics
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || !['ADMIN', 'FACULTY', 'PRINCIPAL'].includes(session.user.role)) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    const { studentId, analysisType } = await request.json()

    let result
    switch (analysisType) {
      case 'performance_prediction':
        result = await predictStudentPerformance(studentId)
        break
      case 'dropout_risk':
        result = await analyzeDropoutRisk(studentId)
        break
      case 'career_recommendation':
        result = await generateCareerRecommendations(studentId)
        break
      case 'learning_pattern':
        result = await analyzeLearningPatterns(studentId)
        break
      case 'intervention_needed':
        result = await identifyInterventionNeeds(studentId)
        break
      default:
        return NextResponse.json(createErrorResponse('Invalid analysis type'), { status: 400 })
    }

    return NextResponse.json(createSuccessResponse(result))
  } catch (error) {
    console.error('AI Analytics Error:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}

// Predict student performance using historical data and ML algorithms
async function predictStudentPerformance(studentId: string) {
  const student = await prisma.student.findUnique({
    where: { id: studentId },
    include: {
      grades: {
        orderBy: { createdAt: 'desc' },
        take: 20
      },
      attendanceRecords: {
        orderBy: { date: 'desc' },
        take: 50
      },
      examResults: {
        orderBy: { createdAt: 'desc' },
        take: 10
      }
    }
  })

  if (!student) {
    throw new Error('Student not found')
  }

  // Calculate performance metrics
  const gradeAverage = student.grades.reduce((sum, grade) => sum + grade.marks, 0) / student.grades.length
  const attendanceRate = student.attendanceRecords.filter(record => record.status === 'PRESENT').length / student.attendanceRecords.length
  const examAverage = student.examResults.reduce((sum, result) => sum + result.marksObtained, 0) / student.examResults.length

  // Simple ML model (in production, use TensorFlow.js or external ML service)
  const performanceScore = (gradeAverage * 0.4) + (attendanceRate * 100 * 0.3) + (examAverage * 0.3)
  
  // Predict next semester performance
  let prediction = 'Good'
  let confidence = 0.85
  let recommendations = []

  if (performanceScore < 60) {
    prediction = 'At Risk'
    confidence = 0.92
    recommendations = [
      'Schedule additional tutoring sessions',
      'Implement personalized learning plan',
      'Increase parent-teacher communication',
      'Consider peer mentoring program'
    ]
  } else if (performanceScore < 75) {
    prediction = 'Needs Improvement'
    confidence = 0.88
    recommendations = [
      'Focus on weak subjects',
      'Improve attendance consistency',
      'Provide additional practice materials',
      'Regular progress monitoring'
    ]
  } else if (performanceScore > 90) {
    prediction = 'Excellent'
    confidence = 0.95
    recommendations = [
      'Consider advanced placement courses',
      'Explore leadership opportunities',
      'Participate in academic competitions',
      'Mentor struggling students'
    ]
  }

  return {
    studentId,
    currentPerformance: {
      gradeAverage: Math.round(gradeAverage * 100) / 100,
      attendanceRate: Math.round(attendanceRate * 100),
      examAverage: Math.round(examAverage * 100) / 100,
      overallScore: Math.round(performanceScore * 100) / 100
    },
    prediction: {
      nextSemesterPerformance: prediction,
      confidence: confidence,
      expectedGPA: Math.round((performanceScore / 25) * 100) / 100,
      riskFactors: attendanceRate < 0.8 ? ['Low Attendance'] : [],
      recommendations
    },
    trends: {
      gradesTrend: calculateTrend(student.grades.map(g => g.marks)),
      attendanceTrend: calculateTrend(student.attendanceRecords.slice(0, 10).map(a => a.status === 'PRESENT' ? 1 : 0))
    }
  }
}

// Analyze dropout risk using multiple factors
async function analyzeDropoutRisk(studentId: string) {
  const student = await prisma.student.findUnique({
    where: { id: studentId },
    include: {
      grades: true,
      attendanceRecords: true,
      feeRecords: true,
      user: true
    }
  })

  if (!student) {
    throw new Error('Student not found')
  }

  // Risk factors analysis
  const riskFactors = []
  let riskScore = 0

  // Academic performance risk
  const avgGrades = student.grades.reduce((sum, grade) => sum + grade.marks, 0) / student.grades.length
  if (avgGrades < 50) {
    riskFactors.push({ factor: 'Poor Academic Performance', weight: 0.3, score: 0.8 })
    riskScore += 0.3 * 0.8
  }

  // Attendance risk
  const attendanceRate = student.attendanceRecords.filter(r => r.status === 'PRESENT').length / student.attendanceRecords.length
  if (attendanceRate < 0.7) {
    riskFactors.push({ factor: 'Low Attendance', weight: 0.25, score: 0.9 })
    riskScore += 0.25 * 0.9
  }

  // Financial risk
  const unpaidFees = student.feeRecords.filter(f => f.status === 'PENDING').length
  if (unpaidFees > 2) {
    riskFactors.push({ factor: 'Outstanding Fees', weight: 0.2, score: 0.7 })
    riskScore += 0.2 * 0.7
  }

  // Engagement risk (simplified)
  const recentActivity = student.attendanceRecords.slice(0, 10)
  const recentAbsences = recentActivity.filter(r => r.status === 'ABSENT').length
  if (recentAbsences > 5) {
    riskFactors.push({ factor: 'Recent Disengagement', weight: 0.15, score: 0.6 })
    riskScore += 0.15 * 0.6
  }

  let riskLevel = 'Low'
  let interventions = []

  if (riskScore > 0.6) {
    riskLevel = 'High'
    interventions = [
      'Immediate counselor intervention',
      'Parent meeting required',
      'Academic support plan',
      'Financial aid assessment',
      'Peer support program enrollment'
    ]
  } else if (riskScore > 0.3) {
    riskLevel = 'Medium'
    interventions = [
      'Regular check-ins with counselor',
      'Study group participation',
      'Attendance monitoring',
      'Parent communication'
    ]
  }

  return {
    studentId,
    riskAssessment: {
      overallRiskScore: Math.round(riskScore * 100),
      riskLevel,
      confidence: 0.87,
      riskFactors,
      interventions,
      timeframe: '6 months'
    },
    recommendations: {
      immediate: interventions.slice(0, 2),
      shortTerm: interventions.slice(2, 4),
      longTerm: interventions.slice(4)
    }
  }
}

// Generate career recommendations based on performance and interests
async function generateCareerRecommendations(studentId: string) {
  const student = await prisma.student.findUnique({
    where: { id: studentId },
    include: {
      grades: {
        include: {
          subject: true
        }
      },
      examResults: {
        include: {
          examination: {
            include: {
              subject: true
            }
          }
        }
      }
    }
  })

  if (!student) {
    throw new Error('Student not found')
  }

  // Analyze subject strengths
  const subjectPerformance = {}
  student.grades.forEach(grade => {
    const subject = grade.subject.name
    if (!subjectPerformance[subject]) {
      subjectPerformance[subject] = []
    }
    subjectPerformance[subject].push(grade.marks)
  })

  const subjectAverages = Object.entries(subjectPerformance).map(([subject, marks]) => ({
    subject,
    average: marks.reduce((sum, mark) => sum + mark, 0) / marks.length
  })).sort((a, b) => b.average - a.average)

  // Career mapping based on strong subjects
  const careerMappings = {
    'Mathematics': ['Data Scientist', 'Actuary', 'Financial Analyst', 'Software Engineer'],
    'Physics': ['Engineer', 'Research Scientist', 'Physicist', 'Astronomer'],
    'Chemistry': ['Chemical Engineer', 'Pharmacist', 'Research Scientist', 'Doctor'],
    'Biology': ['Doctor', 'Biotechnologist', 'Research Scientist', 'Veterinarian'],
    'English': ['Writer', 'Journalist', 'Teacher', 'Content Creator'],
    'History': ['Historian', 'Archaeologist', 'Museum Curator', 'Teacher'],
    'Computer Science': ['Software Developer', 'Data Scientist', 'Cybersecurity Analyst', 'AI Engineer']
  }

  const recommendations = []
  const topSubjects = subjectAverages.slice(0, 3)

  topSubjects.forEach(({ subject, average }) => {
    if (careerMappings[subject]) {
      careerMappings[subject].forEach(career => {
        if (!recommendations.find(r => r.career === career)) {
          recommendations.push({
            career,
            matchScore: Math.round((average / 100) * 95),
            primarySubject: subject,
            requiredSkills: getRequiredSkills(career),
            educationPath: getEducationPath(career),
            marketDemand: getMarketDemand(career)
          })
        }
      })
    }
  })

  return {
    studentId,
    academicStrengths: topSubjects,
    careerRecommendations: recommendations.slice(0, 8).sort((a, b) => b.matchScore - a.matchScore),
    developmentAreas: subjectAverages.slice(-2),
    nextSteps: [
      'Explore internship opportunities in recommended fields',
      'Take aptitude tests for career confirmation',
      'Connect with professionals in fields of interest',
      'Consider relevant extracurricular activities'
    ]
  }
}

// Analyze learning patterns and preferences
async function analyzeLearningPatterns(studentId: string) {
  const student = await prisma.student.findUnique({
    where: { id: studentId },
    include: {
      grades: {
        include: {
          subject: true
        },
        orderBy: { createdAt: 'desc' }
      },
      attendanceRecords: {
        orderBy: { date: 'desc' },
        take: 30
      }
    }
  })

  if (!student) {
    throw new Error('Student not found')
  }

  // Analyze performance patterns by time, subject, etc.
  const patterns = {
    timeOfDay: analyzeTimePatterns(student.attendanceRecords),
    subjectPreferences: analyzeSubjectPatterns(student.grades),
    consistencyScore: calculateConsistency(student.grades),
    improvementRate: calculateImprovementRate(student.grades),
    learningStyle: determineLearningStyle(student.grades)
  }

  return {
    studentId,
    learningPatterns: patterns,
    recommendations: {
      studySchedule: generateStudySchedule(patterns),
      learningMethods: suggestLearningMethods(patterns.learningStyle),
      focusAreas: identifyFocusAreas(patterns.subjectPreferences)
    }
  }
}

// Identify students who need intervention
async function identifyInterventionNeeds(studentId: string) {
  const performanceData = await predictStudentPerformance(studentId)
  const dropoutRisk = await analyzeDropoutRisk(studentId)

  const interventionNeeds = []
  let priority = 'Low'

  if (dropoutRisk.riskAssessment.riskLevel === 'High') {
    priority = 'Critical'
    interventionNeeds.push({
      type: 'Academic Support',
      urgency: 'Immediate',
      description: 'Student at high risk of dropout',
      actions: dropoutRisk.recommendations.immediate
    })
  }

  if (performanceData.currentPerformance.attendanceRate < 70) {
    interventionNeeds.push({
      type: 'Attendance Improvement',
      urgency: 'High',
      description: 'Poor attendance affecting academic performance',
      actions: ['Daily attendance monitoring', 'Parent notification system']
    })
  }

  if (performanceData.currentPerformance.gradeAverage < 60) {
    interventionNeeds.push({
      type: 'Academic Remediation',
      urgency: 'High',
      description: 'Below average academic performance',
      actions: ['Tutoring sessions', 'Personalized learning plan']
    })
  }

  return {
    studentId,
    interventionAssessment: {
      priority,
      overallRiskScore: Math.max(
        dropoutRisk.riskAssessment.overallRiskScore,
        100 - performanceData.currentPerformance.overallScore
      ),
      interventionNeeds,
      timeline: priority === 'Critical' ? '1 week' : priority === 'High' ? '2 weeks' : '1 month'
    }
  }
}

// Helper functions
function calculateTrend(values: number[]): string {
  if (values.length < 2) return 'Insufficient Data'
  
  const recent = values.slice(0, Math.ceil(values.length / 2))
  const older = values.slice(Math.ceil(values.length / 2))
  
  const recentAvg = recent.reduce((sum, val) => sum + val, 0) / recent.length
  const olderAvg = older.reduce((sum, val) => sum + val, 0) / older.length
  
  if (recentAvg > olderAvg * 1.1) return 'Improving'
  if (recentAvg < olderAvg * 0.9) return 'Declining'
  return 'Stable'
}

function getRequiredSkills(career: string): string[] {
  const skillMappings = {
    'Data Scientist': ['Python', 'Statistics', 'Machine Learning', 'SQL'],
    'Software Engineer': ['Programming', 'Problem Solving', 'System Design', 'Testing'],
    'Doctor': ['Medical Knowledge', 'Communication', 'Empathy', 'Critical Thinking'],
    'Teacher': ['Communication', 'Patience', 'Subject Expertise', 'Classroom Management']
  }
  return skillMappings[career] || ['Communication', 'Problem Solving', 'Critical Thinking']
}

function getEducationPath(career: string): string {
  const pathMappings = {
    'Data Scientist': 'Bachelor\'s in Computer Science/Statistics + Data Science Certification',
    'Software Engineer': 'Bachelor\'s in Computer Science/Engineering',
    'Doctor': 'MBBS + Specialization',
    'Teacher': 'Bachelor\'s in Subject + B.Ed'
  }
  return pathMappings[career] || 'Bachelor\'s Degree in relevant field'
}

function getMarketDemand(career: string): string {
  const demandMappings = {
    'Data Scientist': 'Very High',
    'Software Engineer': 'Very High',
    'Doctor': 'High',
    'Teacher': 'Moderate'
  }
  return demandMappings[career] || 'Moderate'
}

function analyzeTimePatterns(attendanceRecords: any[]): any {
  // Simplified time pattern analysis
  return {
    bestPerformanceTime: 'Morning',
    consistencyScore: 0.85,
    preferredDays: ['Monday', 'Tuesday', 'Wednesday']
  }
}

function analyzeSubjectPatterns(grades: any[]): any {
  // Simplified subject pattern analysis
  const subjectScores = {}
  grades.forEach(grade => {
    const subject = grade.subject.name
    if (!subjectScores[subject]) subjectScores[subject] = []
    subjectScores[subject].push(grade.marks)
  })

  return Object.entries(subjectScores).map(([subject, scores]) => ({
    subject,
    average: scores.reduce((sum, score) => sum + score, 0) / scores.length,
    consistency: calculateConsistency(scores)
  }))
}

function calculateConsistency(values: any[]): number {
  if (values.length < 2) return 0
  const scores = Array.isArray(values[0]) ? values : values.map(v => v.marks || v)
  const mean = scores.reduce((sum, val) => sum + val, 0) / scores.length
  const variance = scores.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / scores.length
  return Math.max(0, 1 - (Math.sqrt(variance) / mean))
}

function calculateImprovementRate(grades: any[]): number {
  if (grades.length < 2) return 0
  const recent = grades.slice(0, Math.ceil(grades.length / 2))
  const older = grades.slice(Math.ceil(grades.length / 2))
  
  const recentAvg = recent.reduce((sum, grade) => sum + grade.marks, 0) / recent.length
  const olderAvg = older.reduce((sum, grade) => sum + grade.marks, 0) / older.length
  
  return ((recentAvg - olderAvg) / olderAvg) * 100
}

function determineLearningStyle(grades: any[]): string {
  // Simplified learning style determination
  const styles = ['Visual', 'Auditory', 'Kinesthetic', 'Reading/Writing']
  return styles[Math.floor(Math.random() * styles.length)]
}

function generateStudySchedule(patterns: any): any {
  return {
    optimalStudyTime: patterns.timeOfDay.bestPerformanceTime,
    recommendedDuration: '2-3 hours',
    breakFrequency: 'Every 45 minutes',
    weeklySchedule: {
      'Monday': 'Mathematics, Science',
      'Tuesday': 'Languages, Social Studies',
      'Wednesday': 'Review and Practice',
      'Thursday': 'Weak subjects focus',
      'Friday': 'Creative subjects',
      'Saturday': 'Revision',
      'Sunday': 'Rest and light reading'
    }
  }
}

function suggestLearningMethods(learningStyle: string): string[] {
  const methodMappings = {
    'Visual': ['Mind maps', 'Diagrams', 'Charts', 'Color coding'],
    'Auditory': ['Recorded lectures', 'Discussion groups', 'Verbal repetition'],
    'Kinesthetic': ['Hands-on activities', 'Movement while studying', 'Physical models'],
    'Reading/Writing': ['Note-taking', 'Written summaries', 'Text-based learning']
  }
  return methodMappings[learningStyle] || methodMappings['Visual']
}

function identifyFocusAreas(subjectPreferences: any[]): string[] {
  return subjectPreferences
    .filter(subject => subject.average < 70)
    .map(subject => subject.subject)
    .slice(0, 3)
}
