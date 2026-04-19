// src/app/api/inquiries/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminSessionFromRequest } from '@/lib/auth'
import { z } from 'zod'

const inquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  interest: z.string().optional(),
  message: z.string().min(10),
})

export async function GET(req: NextRequest) {
  try {
    const session = await getAdminSessionFromRequest(req)
    if (!session) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const page = parseInt(searchParams.get('page') || '1')
    const pageSize = parseInt(searchParams.get('pageSize') || '20')

    const where: Record<string, unknown> = {}
    if (status && status !== 'ALL') where.status = status

    const [inquiries, total] = await Promise.all([
      prisma.inquiry.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.inquiry.count({ where }),
    ])

    return NextResponse.json({ success: true, data: inquiries, total, page, pageSize })
  } catch (error) {
    console.error('[GET /api/inquiries]', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch inquiries' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = inquirySchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: parsed.error.flatten() }, { status: 400 })
    }

    const inquiry = await prisma.inquiry.create({ data: parsed.data })
    return NextResponse.json({ success: true, data: inquiry }, { status: 201 })
  } catch (error) {
    console.error('[POST /api/inquiries]', error)
    return NextResponse.json({ success: false, error: 'Failed to submit inquiry' }, { status: 500 })
  }
}
