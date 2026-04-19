// src/middleware.ts
import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'

const ADMIN_PROTECTED = [
  '/admin/dashboard',
  '/admin/puppies',
  '/admin/inquiries',
  '/admin/settings',
]

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  const isProtected = ADMIN_PROTECTED.some((path) => pathname.startsWith(path))
  if (!isProtected) return NextResponse.next()

  const token = req.cookies.get('sheltie_admin_token')?.value
  if (!token) {
    return NextResponse.redirect(new URL('/admin', req.url))
  }

  const session = await verifyToken(token)
  if (!session) {
    const res = NextResponse.redirect(new URL('/admin', req.url))
    res.cookies.delete('sheltie_admin_token')
    return res
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
