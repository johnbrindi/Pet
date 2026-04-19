'use client'
// src/app/(site)/contact/ContactForm.tsx
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, CheckCircle, Loader2 } from 'lucide-react'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  interest: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type FormData = z.infer<typeof schema>

const interests = [
  'Luna (Female, 8 Weeks)',
  'Copper (Male, 10 Weeks)',
  'Blaze (Male, 12 Weeks)',
  'Scout (Male, 8 Weeks)',
  'Joining the Waitlist',
  'General Enquiry',
]

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: FormData) {
    setIsSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed to send message')
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again or contact us directly via WhatsApp.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 bg-sage/15 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-8 h-8 text-sage" />
        </div>
        <h3 className="font-cormorant text-2xl font-semibold text-brown mb-2">Message Sent!</h3>
        <p className="font-dm text-charcoal/60 text-sm leading-relaxed max-w-xs mx-auto">
          Thank you for reaching out. We will be in touch within 24 hours to discuss your perfect Sheltie match.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label-base">Your Name *</label>
          <input {...register('name')} placeholder="e.g. Sarah Johnson" className="input-base" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="label-base">Email Address *</label>
          <input {...register('email')} type="email" placeholder="yourname@email.com" className="input-base" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label-base">Phone (Optional)</label>
          <input {...register('phone')} type="tel" placeholder="+1 (555) 000-0000" className="input-base" />
        </div>
        <div>
          <label className="label-base">I'm Interested In</label>
          <select {...register('interest')} className="input-base">
            <option value="">Select an option...</option>
            {interests.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="label-base">Your Message *</label>
        <textarea
          {...register('message')}
          rows={5}
          placeholder="Tell us about yourself and your home..."
          className="input-base resize-none"
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
        ) : (
          <><Send className="w-4 h-4" /> Send Message</>
        )}
      </button>
      <p className="font-dm text-xs text-charcoal/40 text-center">We typically respond within 24 hours.</p>
    </form>
  )
}
