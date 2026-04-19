// src/app/api/puppies/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminSessionFromRequest } from '@/lib/auth'
import { z } from 'zod'

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  age: z.string().optional(),
  gender: z.enum(['MALE', 'FEMALE']).optional(),
  color: z.string().optional(),
  status: z.enum(['AVAILABLE', 'RESERVED', 'REHOMED']).optional(),
  description: z.string().optional(),
  images: z.array(z.string()).optional(),
  price: z.number().optional().nullable(),
  featured: z.boolean().optional(),
})

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const puppy = await prisma.puppy.findUnique({ where: { id: params.id } })
    if (!puppy) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 })
    return NextResponse.json({ success: true, data: puppy })
  } catch (error) {
    console.error('[GET /api/puppies/[id]]', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch puppy' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getAdminSessionFromRequest(req)
    if (!session) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const parsed = updateSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: parsed.error.flatten() }, { status: 400 })
    }

    const puppy = await prisma.puppy.update({
      where: { id: params.id },
      data: parsed.data,
    })
    return NextResponse.json({ success: true, data: puppy })
  } catch (error) {
    console.error('[PATCH /api/puppies/[id]]', error)
    return NextResponse.json({ success: false, error: 'Failed to update puppy' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getAdminSessionFromRequest(req)
    if (!session) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

    await prisma.puppy.delete({ where: { id: params.id } })
    return NextResponse.json({ success: true, message: 'Puppy deleted' })
  } catch (error) {
    console.error('[DELETE /api/puppies/[id]]', error)
    return NextResponse.json({ success: false, error: 'Failed to delete puppy' }, { status: 500 })
  }
}
