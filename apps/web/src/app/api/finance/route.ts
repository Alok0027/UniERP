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
    const accountType = searchParams.get('accountType')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    const where: any = { isActive: true }
    if (accountType) where.accountType = accountType

    const accounts = await prisma.financeAccount.findMany({
      where,
      include: {
        transactions: {
          where: {
            ...(startDate && { date: { gte: new Date(startDate) } }),
            ...(endDate && { date: { lte: new Date(endDate) } })
          },
          orderBy: { date: 'desc' }
        },
        children: true,
        parent: true
      }
    })

    return NextResponse.json(accounts)
  } catch (error) {
    console.error('Error fetching finance accounts:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await request.json()
    
    const account = await prisma.financeAccount.create({
      data
    })

    return NextResponse.json(account, { status: 201 })
  } catch (error) {
    console.error('Error creating finance account:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
