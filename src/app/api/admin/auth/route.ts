// src/app/api/admin/auth/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { signToken, createAuthCookie, clearAuthCookie, getAdminSessionFromRequest } from '@/lib/auth'
import bcrypt from 'bcryptjs'

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ success: false, error: 'Email and password are required' }, { status: 400 })
    }

    const admin = await prisma.adminUser.findUnique({ where: { email } })
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 })
    }

    const valid = await bcrypt.compare(password, admin.passwordHash)
    if (!valid) {
      return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 })
    }

    const token = await signToken({ sub: admin.id, email: admin.email, name: admin.name })

    return NextResponse.json(
      { success: true, data: { id: admin.id, email: admin.email, name: admin.name } },
      { headers: { 'Set-Cookie': createAuthCookie(token) } }
    )
  } catch (error) {
    console.error('[POST /api/admin/auth]', error)
    return NextResponse.json({ success: false, error: 'Authentication failed' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  return NextResponse.json(
    { success: true, message: 'Logged out' },
    { headers: { 'Set-Cookie': clearAuthCookie() } }
  )
}

export async function GET(req: NextRequest) {
  const session = await getAdminSessionFromRequest(req)
  if (!session) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json({ success: true, data: session })
}
