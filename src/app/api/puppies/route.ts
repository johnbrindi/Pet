// src/app/api/puppies/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminSessionFromRequest } from '@/lib/auth'
import { z } from 'zod'

const puppySchema = z.object({
  name: z.string().min(1),
  age: z.string().min(1),
  gender: z.enum(['MALE', 'FEMALE']),
  color: z.string().min(1),
  status: z.enum(['AVAILABLE', 'RESERVED', 'REHOMED']).default('AVAILABLE'),
  description: z.string().min(1),
  images: z.array(z.string()).default([]),
  price: z.number().optional().nullable(),
  featured: z.boolean().default(false),
})

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const featured = searchParams.get('featured')
    const page = parseInt(searchParams.get('page') || '1')
    const pageSize = parseInt(searchParams.get('pageSize') || '20')

    const where: Record<string, unknown> = {}
    if (status && status !== 'ALL') where.status = status
    if (featured === 'true') where.featured = true

    const [puppies, total] = await Promise.all([
      prisma.puppy.findMany({
        where,
        orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.puppy.count({ where }),
    ])

    return NextResponse.json({
      success: true,
      data: puppies,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    })
  } catch (error) {
    console.error('[GET /api/puppies]', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch puppies' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSessionFromRequest(req)
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const parsed = puppySchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: parsed.error.flatten() }, { status: 400 })
    }

    const puppy = await prisma.puppy.create({ data: parsed.data })
    return NextResponse.json({ success: true, data: puppy }, { status: 201 })
  } catch (error) {
    console.error('[POST /api/puppies]', error)
    return NextResponse.json({ success: false, error: 'Failed to create puppy' }, { status: 500 })
  }
}
