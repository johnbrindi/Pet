// src/app/(site)/contact/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import { Mail, MessageCircle, Facebook, MapPin, Clock } from 'lucide-react'
import ContactForm from './ContactForm'
import RevealWrapper from '@/components/ui/RevealWrapper'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Sheltie Paws of Promise. We would love to hear from you and help you find your perfect Sheltie companion.',
}

const contactMethods = [
  {
    icon: Mail,
    label: 'Email Us',
    value: SITE_CONFIG.contact.email,
    href: `mailto:${SITE_CONFIG.contact.email}`,
    description: 'We respond within 24 hours',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: SITE_CONFIG.contact.whatsappDisplay,
    href: `https://wa.me/${SITE_CONFIG.contact.whatsapp}`,
    description: 'Chat with us directly',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    value: 'Visit Our Page',
    href: SITE_CONFIG.contact.facebook,
    description: 'Follow us for updates & photos',
  },
]

export default function ContactPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1534361960057-19f4434a5d72?w=1600&q=80"
          alt="Contact us"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brown-dark/55" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-dm">We'd Love to Hear From You</p>
            <h1 className="font-cormorant text-4xl md:text-6xl font-semibold text-white">Contact Us</h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            {/* Left: Info */}
            <RevealWrapper>
              <p className="section-eyebrow">Get in Touch</p>
              <h2 className="section-title mb-4">
                Let's Find Your <em>Perfect Sheltie</em>
              </h2>
              <p className="font-dm text-charcoal/65 leading-relaxed mb-10">
                Whether you have a question, want to schedule a visit, or are ready to bring your Sheltie home — we would love to connect with you. Every inquiry is answered personally and with care.
              </p>

              {/* Contact Methods */}
              <div className="space-y-4 mb-10">
                {contactMethods.map((m) => (
                  <a
                    key={m.label}
                    href={m.href}
                    target={m.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gold/15 shadow-card hover:border-gold hover:shadow-card-hover hover:translate-x-1 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-gold/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-gold/25 transition-colors">
                      <m.icon className="w-5 h-5 text-brown" />
                    </div>
                    <div>
                      <p className="font-dm font-semibold text-brown text-sm">{m.label}</p>
                      <p className="font-dm text-charcoal/70 text-sm">{m.value}</p>
                      <p className="font-dm text-charcoal/45 text-xs">{m.description}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Extra Info */}
              <div className="bg-brown/5 rounded-2xl p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brown mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-dm font-semibold text-brown text-sm">Response Time</p>
                    <p className="font-dm text-charcoal/60 text-xs">We typically respond within 24 hours on business days.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brown mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-dm font-semibold text-brown text-sm">Visits</p>
                    <p className="font-dm text-charcoal/60 text-xs">In-person and virtual visits are available by appointment.</p>
                  </div>
                </div>
              </div>
            </RevealWrapper>

            {/* Right: Form */}
            <RevealWrapper delay={150}>
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-card-hover border border-gold/10">
                <h3 className="font-cormorant text-2xl font-semibold text-brown mb-6">Send Us a Message</h3>
                <ContactForm />
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>
    </div>
  )
}
