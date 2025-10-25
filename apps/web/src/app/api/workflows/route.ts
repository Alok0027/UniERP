import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { workflowType, entityId, entityType, data, triggerEvent } = body

    // Create workflow instance
    const workflow = await db.workflow.create({
      data: {
        workflowType,
        entityId,
        entityType,
        status: 'PENDING',
        currentStep: 1,
        totalSteps: getWorkflowSteps(workflowType).length,
        data,
        triggerEvent,
        initiatedBy: session.user.id,
        metadata: {
          startTime: new Date().toISOString(),
          triggerEvent,
          initiatedBy: session.user.id
        }
      }
    })

    // Execute first step
    await executeWorkflowStep(workflow.id, 1)

    return NextResponse.json({
      success: true,
      workflowId: workflow.id,
      status: 'INITIATED',
      message: 'Workflow started successfully'
    })

  } catch (error) {
    console.error('Workflow creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create workflow' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const workflowType = searchParams.get('workflowType')
    const status = searchParams.get('status')
    const entityId = searchParams.get('entityId')

    const whereClause: any = {}
    if (workflowType) whereClause.workflowType = workflowType
    if (status) whereClause.status = status
    if (entityId) whereClause.entityId = entityId

    // Role-based filtering
    if (!['ADMIN', 'FACULTY'].includes(session.user.role)) {
      whereClause.OR = [
        { initiatedBy: session.user.id },
        { assignedTo: session.user.id }
      ]
    }

    const workflows = await db.workflow.findMany({
      where: whereClause,
      include: {
        initiatedByUser: {
          select: { firstName: true, lastName: true, role: true }
        },
        assignedToUser: {
          select: { firstName: true, lastName: true, role: true }
        },
        approvals: {
          include: {
            approver: {
              select: { firstName: true, lastName: true, role: true }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 50
    })

    return NextResponse.json({
      success: true,
      workflows: workflows.map((workflow: any) => ({
        id: workflow.id,
        workflowType: workflow.workflowType,
        entityType: workflow.entityType,
        status: workflow.status,
        currentStep: workflow.currentStep,
        totalSteps: workflow.totalSteps,
        progress: Math.round((workflow.currentStep / workflow.totalSteps) * 100),
        initiatedBy: `${workflow.initiatedByUser.firstName} ${workflow.initiatedByUser.lastName}`,
        assignedTo: workflow.assignedToUser ? 
          `${workflow.assignedToUser.firstName} ${workflow.assignedToUser.lastName}` : null,
        createdAt: workflow.createdAt,
        completedAt: workflow.completedAt,
        approvals: workflow.approvals.length
      }))
    })

  } catch (error) {
    console.error('Error fetching workflows:', error)
    return NextResponse.json(
      { error: 'Failed to fetch workflows' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { workflowId, action, comments, decision } = body

    const workflow = await db.workflow.findUnique({
      where: { id: workflowId }
    })

    if (!workflow) {
      return NextResponse.json({ error: 'Workflow not found' }, { status: 404 })
    }

    if (action === 'approve' || action === 'reject') {
      // Create approval record
      await db.workflowApproval.create({
        data: {
          workflowId,
          approverId: session.user.id,
          decision: action.toUpperCase(),
          comments,
          approvedAt: new Date()
        }
      })

      // Update workflow based on decision
      if (action === 'approve') {
        if (workflow.currentStep < workflow.totalSteps) {
          // Move to next step
          await db.workflow.update({
            where: { id: workflowId },
            data: {
              currentStep: workflow.currentStep + 1,
              updatedAt: new Date()
            }
          })
          
          // Execute next step
          await executeWorkflowStep(workflowId, workflow.currentStep + 1)
        } else {
          // Complete workflow
          await db.workflow.update({
            where: { id: workflowId },
            data: {
              status: 'COMPLETED',
              completedAt: new Date(),
              updatedAt: new Date()
            }
          })
          
          // Execute completion actions
          await executeWorkflowCompletion(workflow)
        }
      } else {
        // Reject workflow
        await db.workflow.update({
          where: { id: workflowId },
          data: {
            status: 'REJECTED',
            completedAt: new Date(),
            updatedAt: new Date()
          }
        })
      }
    }

    return NextResponse.json({
      success: true,
      message: `Workflow ${action}ed successfully`
    })

  } catch (error) {
    console.error('Workflow update error:', error)
    return NextResponse.json(
      { error: 'Failed to update workflow' },
      { status: 500 }
    )
  }
}

async function executeWorkflowStep(workflowId: string, stepNumber: number) {
  const workflow = await db.workflow.findUnique({
    where: { id: workflowId }
  })

  if (!workflow) return

  const steps = getWorkflowSteps(workflow.workflowType)
  const currentStep = steps[stepNumber - 1]

  if (!currentStep) return

  // Execute step-specific logic
  switch (currentStep.type) {
    case 'APPROVAL':
      // Assign to approver
      await db.workflow.update({
        where: { id: workflowId },
        data: {
          assignedTo: currentStep.assignedTo,
          status: 'PENDING_APPROVAL'
        }
      })
      
      // Send notification to approver
      await sendWorkflowNotification(workflowId, currentStep.assignedTo, 'APPROVAL_REQUIRED')
      break

    case 'AUTOMATED':
      // Execute automated action
      await executeAutomatedAction(workflow, currentStep)
      
      // Auto-advance to next step
      if (stepNumber < workflow.totalSteps) {
        await db.workflow.update({
          where: { id: workflowId },
          data: { currentStep: stepNumber + 1 }
        })
        await executeWorkflowStep(workflowId, stepNumber + 1)
      } else {
        await db.workflow.update({
          where: { id: workflowId },
          data: {
            status: 'COMPLETED',
            completedAt: new Date()
          }
        })
      }
      break

    case 'NOTIFICATION':
      // Send notification
      await sendWorkflowNotification(workflowId, currentStep.recipients, currentStep.message)
      
      // Auto-advance
      if (stepNumber < workflow.totalSteps) {
        await db.workflow.update({
          where: { id: workflowId },
          data: { currentStep: stepNumber + 1 }
        })
        await executeWorkflowStep(workflowId, stepNumber + 1)
      }
      break
  }
}

function getWorkflowSteps(workflowType: string) {
  const workflows = {
    ADMISSION_APPROVAL: [
      { type: 'APPROVAL', assignedTo: 'ADMISSION_OFFICER', name: 'Document Verification' },
      { type: 'APPROVAL', assignedTo: 'ACADEMIC_HEAD', name: 'Academic Review' },
      { type: 'APPROVAL', assignedTo: 'PRINCIPAL', name: 'Final Approval' },
      { type: 'AUTOMATED', action: 'GENERATE_ADMISSION_LETTER', name: 'Generate Admission Letter' },
      { type: 'NOTIFICATION', recipients: ['STUDENT', 'PARENT'], message: 'Admission Approved' }
    ],
    FEE_WAIVER_REQUEST: [
      { type: 'APPROVAL', assignedTo: 'CLASS_TEACHER', name: 'Teacher Recommendation' },
      { type: 'APPROVAL', assignedTo: 'ACCOUNTS_HEAD', name: 'Financial Review' },
      { type: 'APPROVAL', assignedTo: 'PRINCIPAL', name: 'Final Decision' },
      { type: 'AUTOMATED', action: 'UPDATE_FEE_STRUCTURE', name: 'Update Fee Records' },
      { type: 'NOTIFICATION', recipients: ['STUDENT', 'PARENT'], message: 'Fee Waiver Decision' }
    ],
    LEAVE_APPLICATION: [
      { type: 'APPROVAL', assignedTo: 'SUPERVISOR', name: 'Supervisor Approval' },
      { type: 'APPROVAL', assignedTo: 'HR_HEAD', name: 'HR Approval' },
      { type: 'AUTOMATED', action: 'UPDATE_ATTENDANCE', name: 'Update Attendance Records' },
      { type: 'NOTIFICATION', recipients: ['EMPLOYEE'], message: 'Leave Application Status' }
    ],
    DISCIPLINARY_ACTION: [
      { type: 'APPROVAL', assignedTo: 'CLASS_TEACHER', name: 'Initial Review' },
      { type: 'APPROVAL', assignedTo: 'DISCIPLINARY_COMMITTEE', name: 'Committee Review' },
      { type: 'APPROVAL', assignedTo: 'PRINCIPAL', name: 'Final Decision' },
      { type: 'AUTOMATED', action: 'UPDATE_STUDENT_RECORD', name: 'Update Records' },
      { type: 'NOTIFICATION', recipients: ['STUDENT', 'PARENT'], message: 'Disciplinary Action Notice' }
    ]
  }

  return (workflows as Record<string, any[]>)[workflowType] || []
}

async function executeAutomatedAction(workflow: any, step: any) {
  switch (step.action) {
    case 'GENERATE_ADMISSION_LETTER':
      // Generate admission letter
      await generateAdmissionLetter(workflow.entityId)
      break
    
    case 'UPDATE_FEE_STRUCTURE':
      // Update fee records
      await updateFeeStructure(workflow.entityId, workflow.data)
      break
    
    case 'UPDATE_ATTENDANCE':
      // Update attendance records
      await updateAttendanceRecords(workflow.entityId, workflow.data)
      break
    
    case 'UPDATE_STUDENT_RECORD':
      // Update student disciplinary records
      await updateStudentRecord(workflow.entityId, workflow.data)
      break
  }
}

async function sendWorkflowNotification(workflowId: string, recipients: any, message: string) {
  // Implementation would send notifications via email, SMS, push notifications
  console.log(`Sending notification for workflow ${workflowId}: ${message}`)
}

async function executeWorkflowCompletion(workflow: any) {
  // Execute final completion actions based on workflow type
  switch (workflow.workflowType) {
    case 'ADMISSION_APPROVAL':
      await finalizeAdmission(workflow.entityId)
      break
    case 'FEE_WAIVER_REQUEST':
      await finalizeFeeWaiver(workflow.entityId)
      break
    // Add more completion handlers
  }
}

// Helper functions for automated actions
async function generateAdmissionLetter(studentId: string) {
  // Generate admission letter logic
  console.log(`Generating admission letter for student ${studentId}`)
}

async function updateFeeStructure(studentId: string, data: any) {
  // Update fee structure logic
  console.log(`Updating fee structure for student ${studentId}`)
}

async function updateAttendanceRecords(employeeId: string, data: any) {
  // Update attendance records logic
  console.log(`Updating attendance for employee ${employeeId}`)
}

async function updateStudentRecord(studentId: string, data: any) {
  // Update student disciplinary records
  console.log(`Updating student record ${studentId}`)
}

async function finalizeAdmission(studentId: string) {
  // Finalize admission process
  await db.student.update({
    where: { id: studentId },
    data: { isActive: true }
  })
}

async function finalizeFeeWaiver(studentId: string) {
  // Finalize fee waiver
  console.log(`Finalizing fee waiver for student ${studentId}`)
}
