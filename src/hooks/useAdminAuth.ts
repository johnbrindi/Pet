// src/hooks/useAdminAuth.ts
'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface AdminSession {
  sub: string
  email: string
  name: string
}

export function useAdminAuth() {
  const router = useRouter()
  const [session, setSession] = useState<AdminSession | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/auth')
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json()
          setSession(data.data)
        } else {
          router.replace('/admin')
        }
      })
      .catch(() => router.replace('/admin'))
      .finally(() => setLoading(false))
  }, [router])

  async function logout() {
    await fetch('/api/admin/auth', { method: 'DELETE' })
    router.replace('/admin')
  }

  return { session, loading, logout }
}

export default useAdminAuth
