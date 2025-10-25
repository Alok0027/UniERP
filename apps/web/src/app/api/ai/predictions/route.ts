import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || !['ADMIN', 'FACULTY'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { modelType, inputData, studentId, parameters } = body

    let prediction
    
    switch (modelType) {
      case 'STUDENT_PERFORMANCE':
        prediction = await predictStudentPerformance(studentId, inputData)
        break
      case 'DROPOUT_RISK':
        prediction = await predictDropoutRisk(studentId, inputData)
        break
      case 'ATTENDANCE_PATTERN':
        prediction = await predictAttendancePattern(studentId, inputData)
        break
      case 'GRADE_PREDICTION':
        prediction = await predictGrades(studentId, inputData)
        break
      case 'RESOURCE_OPTIMIZATION':
        prediction = await predictResourceNeeds(inputData)
        break
      default:
        return NextResponse.json({ error: 'Invalid model type' }, { status: 400 })
    }

    // Store prediction in database (commented out - modelType field doesn't exist in AIPrediction schema)
    // const aiPrediction = await db.aIPrediction.create({
    //   data: {
    //     modelType,
    //     inputData,
    //     prediction: prediction.result,
    //     confidence: prediction.confidence,
    //     metadata: {
    //       parameters,
    //       modelVersion: '1.0',
    //       timestamp: new Date().toISOString(),
    //       userId: session.user.id
    //     },
    //     studentId: studentId || null
    //   }
    // })

    return NextResponse.json({
      success: true,
      predictionId: 'temp-' + Date.now(), // Temporary ID since we're not storing
      result: prediction.result,
      confidence: prediction.confidence,
      insights: prediction.insights,
      recommendations: prediction.recommendations
    })

  } catch (error) {
    console.error('AI prediction error:', error)
    return NextResponse.json(
      { error: 'Failed to generate prediction' },
      { status: 500 }
    )
  }
}

async function predictStudentPerformance(studentId: string, inputData: any) {
  // Get student's historical data
  const student = await db.student.findUnique({
    where: { id: studentId },
    include: {
      attendanceRecords: {
        orderBy: { date: 'desc' },
        take: 50
      },
      examResults: {
        orderBy: { createdAt: 'desc' },
        take: 20
      },
      feeRecords: {
        orderBy: { createdAt: 'desc' },
        take: 10
      }
    }
  })

  if (!student) {
    throw new Error('Student not found')
  }

  // Calculate attendance rate
  const attendanceRate = student.attendanceRecords.length > 0 
    ? (student.attendanceRecords.filter((r: any) => r.status === 'PRESENT').length / student.attendanceRecords.length) * 100
    : 0

  // Calculate average marks
  const avgMarks = student.examResults.length > 0
    ? student.examResults.reduce((sum: number, result: any) => sum + result.marksObtained, 0) / student.examResults.length
    : 0

  // Fee payment regularity
  const feeRegularity = student.feeRecords.length > 0
    ? (student.feeRecords.filter((r: any) => r.status === 'PAID').length / student.feeRecords.length) * 100
    : 100

  // Simple ML algorithm (in production, use proper ML models)
  const performanceScore = (attendanceRate * 0.4) + (avgMarks * 0.5) + (feeRegularity * 0.1)
  
  let performanceLevel = 'AVERAGE'
  let confidence = 0.75

  if (performanceScore >= 80) {
    performanceLevel = 'EXCELLENT'
    confidence = 0.9
  } else if (performanceScore >= 60) {
    performanceLevel = 'GOOD'
    confidence = 0.8
  } else if (performanceScore >= 40) {
    performanceLevel = 'AVERAGE'
    confidence = 0.75
  } else {
    performanceLevel = 'POOR'
    confidence = 0.85
  }

  return {
    result: {
      performanceLevel,
      score: performanceScore,
      attendanceRate,
      avgMarks,
      feeRegularity
    },
    confidence,
    insights: [
      `Student has ${attendanceRate.toFixed(1)}% attendance rate`,
      `Average exam score is ${avgMarks.toFixed(1)}`,
      `Fee payment regularity is ${feeRegularity.toFixed(1)}%`
    ],
    recommendations: generatePerformanceRecommendations(performanceLevel, attendanceRate, avgMarks)
  }
}

async function predictDropoutRisk(studentId: string, inputData: any) {
  const student = await db.student.findUnique({
    where: { id: studentId },
    include: {
      attendanceRecords: { take: 30 },
      examResults: { take: 10 },
      feeRecords: { take: 5 }
    }
  })

  if (!student) {
    throw new Error('Student not found')
  }

  // Risk factors
  const attendanceRate = student.attendanceRecords.length > 0 
    ? (student.attendanceRecords.filter((r: any) => r.status === 'PRESENT').length / student.attendanceRecords.length) * 100
    : 100

  const failingGrades = student.examResults.filter((r: any) => r.marksObtained < 40).length
  const unpaidFees = student.feeRecords.filter((r: any) => r.status === 'PENDING').length

  // Calculate risk score
  let riskScore = 0
  if (attendanceRate < 75) riskScore += 30
  if (failingGrades > 2) riskScore += 25
  if (unpaidFees > 1) riskScore += 20
  if (student.semester > 6) riskScore += 10 // Higher risk in later semesters

  let riskLevel = 'LOW'
  let confidence = 0.8

  if (riskScore >= 60) {
    riskLevel = 'HIGH'
    confidence = 0.9
  } else if (riskScore >= 30) {
    riskLevel = 'MEDIUM'
    confidence = 0.85
  }

  return {
    result: {
      riskLevel,
      riskScore,
      factors: {
        attendanceRate,
        failingGrades,
        unpaidFees
      }
    },
    confidence,
    insights: [
      `Risk score: ${riskScore}/100`,
      `Attendance rate: ${attendanceRate.toFixed(1)}%`,
      `Failing grades: ${failingGrades}`,
      `Unpaid fees: ${unpaidFees}`
    ],
    recommendations: generateDropoutRecommendations(riskLevel, riskScore)
  }
}

async function predictAttendancePattern(studentId: string, inputData: any) {
  const attendanceRecords = await db.attendanceRecord.findMany({
    where: { studentId },
    orderBy: { date: 'desc' },
    take: 60
  })

  // Analyze patterns by day of week
  const dayPatterns: Record<number, { present: number; total: number }> = {}
  attendanceRecords.forEach((record: any) => {
    const day = new Date(record.date).getDay()
    if (!dayPatterns[day]) dayPatterns[day] = { present: 0, total: 0 }
    dayPatterns[day].total++
    if (record.status === 'PRESENT') dayPatterns[day].present++
  })

  // Predict next week's attendance
  const predictions = []
  for (let day = 1; day <= 5; day++) { // Monday to Friday
    const pattern = dayPatterns[day]
    if (pattern) {
      const probability = pattern.present / pattern.total
      predictions.push({
        day: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'][day - 1],
        probability: probability * 100,
        recommendation: probability > 0.8 ? 'Likely to attend' : 'May need reminder'
      })
    }
  }

  return {
    result: {
      weeklyPredictions: predictions,
      overallTrend: attendanceRecords.length > 0 
        ? (attendanceRecords.filter((r: any) => r.status === 'PRESENT').length / attendanceRecords.length) * 100
        : 0
    },
    confidence: 0.75,
    insights: [
      `Analyzed ${attendanceRecords.length} attendance records`,
      'Pattern analysis shows day-wise attendance trends'
    ],
    recommendations: [
      'Send attendance reminders on low-probability days',
      'Consider incentives for consistent attendance'
    ]
  }
}

async function predictGrades(studentId: string, inputData: any) {
  const student = await db.student.findUnique({
    where: { id: studentId },
    include: {
      examResults: {
        orderBy: { createdAt: 'desc' },
        take: 10
      },
      attendanceRecords: {
        where: {
          date: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
          }
        }
      }
    }
  })

  if (!student || student.examResults.length === 0) {
    throw new Error('Insufficient data for grade prediction')
  }

  // Calculate trend
  const recentMarks = student.examResults.slice(0, 5).map((r: any) => r.marksObtained)
  const olderMarks = student.examResults.slice(5, 10).map((r: any) => r.marksObtained)
  
  const recentAvg = recentMarks.reduce((a, b) => a + b, 0) / recentMarks.length
  const olderAvg = olderMarks.length > 0 ? olderMarks.reduce((a, b) => a + b, 0) / olderMarks.length : recentAvg

  const trend = recentAvg - olderAvg
  const attendanceRate = student.attendanceRecords.length > 0 
    ? (student.attendanceRecords.filter((r: any) => r.status === 'PRESENT').length / student.attendanceRecords.length) * 100
    : 75

  // Predict next exam grade
  let predictedGrade = recentAvg + (trend * 0.5) + ((attendanceRate - 75) * 0.2)
  predictedGrade = Math.max(0, Math.min(100, predictedGrade)) // Clamp between 0-100

  let gradeCategory = 'C'
  if (predictedGrade >= 90) gradeCategory = 'A+'
  else if (predictedGrade >= 80) gradeCategory = 'A'
  else if (predictedGrade >= 70) gradeCategory = 'B+'
  else if (predictedGrade >= 60) gradeCategory = 'B'
  else if (predictedGrade >= 50) gradeCategory = 'C+'

  return {
    result: {
      predictedScore: Math.round(predictedGrade),
      predictedGrade: gradeCategory,
      trend: trend > 0 ? 'IMPROVING' : trend < 0 ? 'DECLINING' : 'STABLE',
      trendValue: trend
    },
    confidence: 0.7,
    insights: [
      `Recent average: ${recentAvg.toFixed(1)}`,
      `Trend: ${trend > 0 ? '+' : ''}${trend.toFixed(1)} points`,
      `Current attendance: ${attendanceRate.toFixed(1)}%`
    ],
    recommendations: generateGradeRecommendations(predictedGrade, trend, attendanceRate)
  }
}

async function predictResourceNeeds(inputData: any) {
  // This would analyze institutional data to predict resource needs
  // For now, returning mock predictions
  return {
    result: {
      classroomUtilization: 85,
      libraryCapacity: 70,
      labEquipmentNeeds: ['Computers: 15', 'Projectors: 3'],
      facultyWorkload: 'Optimal',
      budgetAllocation: {
        infrastructure: 40,
        equipment: 30,
        faculty: 30
      }
    },
    confidence: 0.8,
    insights: [
      'Peak usage hours: 10 AM - 2 PM',
      'Library capacity reaches maximum on weekdays',
      'Computer lab needs equipment upgrade'
    ],
    recommendations: [
      'Consider additional classroom booking during peak hours',
      'Expand library seating capacity',
      'Budget for computer lab equipment in next quarter'
    ]
  }
}

function generatePerformanceRecommendations(level: string, attendance: number, avgMarks: number) {
  const recommendations = []
  
  if (attendance < 75) {
    recommendations.push('Improve attendance - aim for 85%+ attendance rate')
  }
  
  if (avgMarks < 60) {
    recommendations.push('Focus on academic improvement - consider additional tutoring')
  }
  
  if (level === 'EXCELLENT') {
    recommendations.push('Maintain current performance and consider leadership roles')
  } else if (level === 'POOR') {
    recommendations.push('Immediate intervention required - schedule counseling session')
  }
  
  return recommendations
}

function generateDropoutRecommendations(riskLevel: string, riskScore: number) {
  const recommendations = []
  
  if (riskLevel === 'HIGH') {
    recommendations.push('Immediate intervention required')
    recommendations.push('Schedule counseling session with student and parents')
    recommendations.push('Provide academic support and mentoring')
  } else if (riskLevel === 'MEDIUM') {
    recommendations.push('Monitor closely and provide support')
    recommendations.push('Regular check-ins with faculty advisor')
  }
  
  return recommendations
}

function generateGradeRecommendations(predictedGrade: number, trend: number, attendance: number) {
  const recommendations = []
  
  if (predictedGrade < 50) {
    recommendations.push('Urgent academic intervention needed')
  } else if (predictedGrade < 70) {
    recommendations.push('Additional study support recommended')
  }
  
  if (trend < -5) {
    recommendations.push('Address declining performance trend')
  }
  
  if (attendance < 80) {
    recommendations.push('Improve attendance to boost performance')
  }
  
  return recommendations
}
