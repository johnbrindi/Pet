// src/app/admin/page.tsx
import AdminLoginForm from '@/components/admin/AdminLoginForm'

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brown-dark via-brown to-brown-light flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gold/30">
            <span className="font-cormorant text-2xl font-bold text-gold">SP</span>
          </div>
          <h1 className="font-cormorant text-3xl font-semibold text-white">Admin Portal</h1>
          <p className="font-dm text-white/55 text-sm mt-1">Sheltie Paws of Promise</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/15 shadow-card-lift">
          <h2 className="font-cormorant text-2xl font-semibold text-white mb-6">Sign In</h2>
          <AdminLoginForm />
        </div>

        <p className="text-center text-white/30 text-xs mt-6 font-dm">
          Sheltie Paws of Promise &copy; {new Date().getFullYear()}
        </p>
      </div>
    </div>
  )
}
