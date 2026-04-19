// src/app/api/inquiries/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminSessionFromRequest } from '@/lib/auth'

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getAdminSessionFromRequest(req)
    if (!session) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const inquiry = await prisma.inquiry.update({
      where: { id: params.id },
      data: { status: body.status },
    })
    return NextResponse.json({ success: true, data: inquiry })
  } catch (error) {
    console.error('[PATCH /api/inquiries/[id]]', error)
    return NextResponse.json({ success: false, error: 'Failed to update inquiry' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getAdminSessionFromRequest(req)
    if (!session) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

    await prisma.inquiry.delete({ where: { id: params.id } })
    return NextResponse.json({ success: true, message: 'Inquiry deleted' })
  } catch (error) {
    console.error('[DELETE /api/inquiries/[id]]', error)
    return NextResponse.json({ success: false, error: 'Failed to delete inquiry' }, { status: 500 })
  }
}
