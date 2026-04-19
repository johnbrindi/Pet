// src/types/index.ts

export type PuppyStatus = 'AVAILABLE' | 'RESERVED' | 'REHOMED'
export type PuppyGender = 'MALE' | 'FEMALE'
export type InquiryStatus = 'NEW' | 'READ' | 'REPLIED' | 'CLOSED'

export interface Puppy {
  id: string
  name: string
  age: string
  gender: PuppyGender
  color: string
  status: PuppyStatus
  description: string
  images: string[]
  price?: number | null
  birthDate?: Date | string | null
  featured: boolean
  createdAt: Date | string
  updatedAt: Date | string
}

export interface Inquiry {
  id: string
  name: string
  email: string
  phone?: string | null
  interest?: string | null
  message: string
  status: InquiryStatus
  puppyId?: string | null
  createdAt: Date | string
  updatedAt: Date | string
}

export interface AdminUser {
  id: string
  email: string
  name: string
  createdAt: Date | string
  updatedAt: Date | string
}

// Form types
export interface PuppyFormData {
  name: string
  age: string
  gender: PuppyGender
  color: string
  status: PuppyStatus
  description: string
  images: string[]
  price?: number | null
  featured: boolean
}

export interface InquiryFormData {
  name: string
  email: string
  phone?: string
  interest?: string
  message: string
}

export interface LoginFormData {
  email: string
  password: string
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// Dashboard stats
export interface DashboardStats {
  totalPuppies: number
  availablePuppies: number
  reservedPuppies: number
  rehomedPuppies: number
  totalInquiries: number
  newInquiries: number
  featuredPuppies: number
}
