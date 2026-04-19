'use client'
// src/components/admin/PuppyForm.tsx
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, Trash2, Loader2, Save, ImagePlus } from 'lucide-react'
import type { Puppy } from '@/types'

const schema = z.object({
  name:        z.string().min(1, 'Name is required'),
  age:         z.string().min(1, 'Age is required'),
  gender:      z.enum(['MALE', 'FEMALE']),
  color:       z.string().min(1, 'Color is required'),
  status:      z.enum(['AVAILABLE', 'RESERVED', 'REHOMED']),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price:       z.coerce.number().optional().nullable(),
  featured:    z.boolean(),
  images:      z.array(z.string()).default([]),
})
type FormData = z.infer<typeof schema>

interface Props {
  mode: 'create' | 'edit'
  puppy?: Puppy
}

export default function PuppyForm({ mode, puppy }: Props) {
  const router = useRouter()
  const [serverError, setServerError] = useState('')
  const [imageInput, setImageInput] = useState('')
  const [images, setImages] = useState<string[]>(puppy?.images || [])

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name:        puppy?.name        || '',
      age:         puppy?.age         || '',
      gender:      puppy?.gender      || 'FEMALE',
      color:       puppy?.color       || '',
      status:      puppy?.status      || 'AVAILABLE',
      description: puppy?.description || '',
      price:       puppy?.price       || null,
      featured:    puppy?.featured    || false,
      images:      puppy?.images      || [],
    },
  })

  function addImage() {
    const url = imageInput.trim()
    if (!url) return
    const updated = [...images, url]
    setImages(updated)
    setValue('images', updated)
    setImageInput('')
  }

  function removeImage(idx: number) {
    const updated = images.filter((_, i) => i !== idx)
    setImages(updated)
    setValue('images', updated)
  }

  async function onSubmit(data: FormData) {
    setServerError('')
    const payload = { ...data, images }
    const url  = mode === 'create' ? '/api/puppies' : `/api/puppies/${puppy!.id}`
    const meth = mode === 'create' ? 'POST' : 'PATCH'

    const res = await fetch(url, {
      method: meth,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      router.push('/admin/puppies')
      router.refresh()
    } else {
      const body = await res.json()
      setServerError(body.error || 'Failed to save puppy. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-gold/10 shadow-card">
        <h3 className="font-cormorant text-xl font-semibold text-brown mb-5">Basic Information</h3>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="label-base">Name *</label>
            <input {...register('name')} placeholder="e.g. Luna" className="input-base" />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="label-base">Age *</label>
            <input {...register('age')} placeholder="e.g. 8 Weeks" className="input-base" />
            {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
          </div>
          <div>
            <label className="label-base">Gender *</label>
            <select {...register('gender')} className="input-base">
              <option value="FEMALE">Female</option>
              <option value="MALE">Male</option>
            </select>
          </div>
          <div>
            <label className="label-base">Color / Pattern *</label>
            <input {...register('color')} placeholder="e.g. Sable & White" className="input-base" />
            {errors.color && <p className="text-red-500 text-xs mt-1">{errors.color.message}</p>}
          </div>
          <div>
            <label className="label-base">Status *</label>
            <select {...register('status')} className="input-base">
              <option value="AVAILABLE">Available</option>
              <option value="RESERVED">Reserved</option>
              <option value="REHOMED">Rehomed</option>
            </select>
          </div>
          <div>
            <label className="label-base">Price (USD, optional)</label>
            <input {...register('price')} type="number" placeholder="e.g. 1500" className="input-base" />
          </div>
        </div>

        <div className="mt-5">
          <label className="label-base">Description *</label>
          <textarea {...register('description')} rows={4} placeholder="Describe this puppy's personality, temperament, and any special traits..." className="input-base resize-none" />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
        </div>

        <div className="mt-4 flex items-center gap-3">
          <input {...register('featured')} type="checkbox" id="featured" className="w-4 h-4 accent-gold" />
          <label htmlFor="featured" className="font-dm text-sm text-charcoal/70 cursor-pointer">
            Feature this puppy on the homepage
          </label>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white rounded-2xl p-6 border border-gold/10 shadow-card">
        <h3 className="font-cormorant text-xl font-semibold text-brown mb-5">Images</h3>

        {images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-5">
            {images.map((url, i) => (
              <div key={i} className="relative group aspect-square rounded-xl overflow-hidden border border-gold/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={`Image ${i + 1}`} className="object-cover w-full h-full" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute inset-0 bg-red-500/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-5 h-5 text-white" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-3">
          <input
            value={imageInput}
            onChange={(e) => setImageInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())}
            placeholder="Paste image URL here..."
            className="input-base flex-1"
          />
          <button type="button" onClick={addImage} className="btn-outline flex-shrink-0 gap-2">
            <ImagePlus className="w-4 h-4" /> Add
          </button>
        </div>
        <p className="font-dm text-xs text-charcoal/40 mt-2">Paste URLs from Unsplash, Supabase Storage, or any public image host.</p>
      </div>

      {serverError && (
        <p className="text-red-600 bg-red-50 border border-red-200 rounded-xl px-5 py-3.5 font-dm text-sm">{serverError}</p>
      )}

      <div className="flex gap-4">
        <button type="button" onClick={() => router.back()} className="btn-outline">
          Cancel
        </button>
        <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed">
          {isSubmitting
            ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
            : <><Save className="w-4 h-4" /> {mode === 'create' ? 'Create Puppy' : 'Save Changes'}</>
          }
        </button>
      </div>
    </form>
  )
}
