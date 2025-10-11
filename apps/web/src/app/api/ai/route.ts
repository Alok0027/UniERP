import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@college-erp/database'
import { getServerSession } from 'next-auth'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const modelType = searchParams.get('modelType')
    const isActive = searchParams.get('isActive')

    const where: any = {}
    if (modelType) where.type = modelType
    if (isActive) where.isActive = isActive === 'true'

    const models = await prisma.aIModel.findMany({
      where,
      include: {
        predictions: {
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      },
      orderBy: {
        lastTrained: 'desc'
      }
    })

    return NextResponse.json(models)
  } catch (error) {
    console.error('Error fetching AI models:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { action, data } = await request.json()
    
    let result
    if (action === 'create_model') {
      result = await prisma.aIModel.create({
        data
      })
    } else if (action === 'predict') {
      result = await prisma.aIPrediction.create({
        data
      })
    } else if (action === 'train') {
      result = await prisma.aIModel.update({
        where: { id: data.modelId },
        data: {
          lastTrained: new Date(),
          accuracy: data.accuracy,
          config: data.config
        }
      })
    }

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('Error processing AI request:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
