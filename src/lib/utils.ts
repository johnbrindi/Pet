// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatDateShort(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'AVAILABLE': return 'bg-sage/20 text-sage-dark border border-sage/30'
    case 'RESERVED':  return 'bg-gold/20 text-brown border border-gold/30'
    case 'REHOMED':   return 'bg-gray-100 text-gray-500 border border-gray-200'
    case 'NEW':       return 'bg-blue-50 text-blue-700 border border-blue-200'
    case 'READ':      return 'bg-yellow-50 text-yellow-700 border border-yellow-200'
    case 'REPLIED':   return 'bg-green-50 text-green-700 border border-green-200'
    case 'CLOSED':    return 'bg-gray-100 text-gray-500 border border-gray-200'
    default:          return 'bg-gray-100 text-gray-600'
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'AVAILABLE': return 'Available'
    case 'RESERVED':  return 'Reserved'
    case 'REHOMED':   return 'Rehomed'
    case 'NEW':       return 'New'
    case 'READ':      return 'Read'
    case 'REPLIED':   return 'Replied'
    case 'CLOSED':    return 'Closed'
    default:          return status
  }
}

export function truncate(str: string, n: number): string {
  return str.length > n ? str.substring(0, n - 1) + '…' : str
}
