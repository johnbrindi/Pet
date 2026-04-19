// prisma/seed.ts
import { PrismaClient, PuppyStatus, PuppyGender } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const passwordHash = await bcrypt.hash('Admin@123!', 12)
  await prisma.adminUser.upsert({
    where: { email: 'admin@sheltiepaws.com' },
    update: {},
    create: {
      email: 'admin@sheltiepaws.com',
      passwordHash,
      name: 'Sheltie Admin',
    },
  })
  console.log('✅ Admin user created — email: admin@sheltiepaws.com | password: Admin@123!')

  // Seed puppies
  const puppies = [
    {
      name: 'Luna',
      age: '8 Weeks',
      gender: PuppyGender.FEMALE,
      color: 'Sable & White',
      status: PuppyStatus.AVAILABLE,
      description: 'Sweet, curious Luna loves cuddles and is the first to greet every visitor with her fluffy tail wagging.',
      images: ['https://images.unsplash.com/photo-1583512603806-077998240c7a?w=600&q=80'],
      featured: true,
    },
    {
      name: 'Copper',
      age: '10 Weeks',
      gender: PuppyGender.MALE,
      color: 'Mahogany Sable',
      status: PuppyStatus.AVAILABLE,
      description: 'Bold and playful Copper is a natural explorer who thrives with active families and loves long walks.',
      images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80'],
      featured: true,
    },
    {
      name: 'Daisy',
      age: '9 Weeks',
      gender: PuppyGender.FEMALE,
      color: 'Tri-Color',
      status: PuppyStatus.RESERVED,
      description: 'Gentle Daisy has a serene temperament — perfect for families with children or a quiet companion home.',
      images: ['https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&q=80'],
      featured: false,
    },
    {
      name: 'Blaze',
      age: '12 Weeks',
      gender: PuppyGender.MALE,
      color: 'Blue Merle',
      status: PuppyStatus.AVAILABLE,
      description: 'Striking blue-merle Blaze has the most expressive eyes you will ever see and loves agility play.',
      images: ['https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&q=80'],
      featured: true,
    },
    {
      name: 'Rosie',
      age: '11 Weeks',
      gender: PuppyGender.FEMALE,
      color: 'Sable & White',
      status: PuppyStatus.REHOMED,
      description: 'Rosie found her forever family in Dallas, TX. She is living her best life full of belly rubs.',
      images: ['https://images.unsplash.com/photo-1558788353-f76d92427f16?w=600&q=80'],
      featured: false,
    },
    {
      name: 'Scout',
      age: '8 Weeks',
      gender: PuppyGender.MALE,
      color: 'Golden Sable',
      status: PuppyStatus.AVAILABLE,
      description: 'Fearless and fun, Scout is the first to investigate anything new — a perfect companion for adventures.',
      images: ['https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=600&q=80'],
      featured: false,
    },
  ]

  for (const puppy of puppies) {
    await prisma.puppy.create({ data: puppy })
  }
  console.log(`✅ ${puppies.length} puppies seeded`)

  // Seed sample inquiries
  await prisma.inquiry.createMany({
    data: [
      {
        name: 'Sarah Mitchell',
        email: 'sarah@example.com',
        phone: '+1 555-0101',
        interest: 'Luna',
        message: 'I am very interested in Luna! We have a large backyard and two kids aged 8 and 10.',
        status: 'NEW',
      },
      {
        name: 'Marcus Lee',
        email: 'marcus@example.com',
        interest: 'Copper',
        message: 'Copper looks amazing! Could we schedule a video call to meet him?',
        status: 'READ',
      },
    ],
  })
  console.log('✅ Sample inquiries seeded')

  console.log('🎉 Seeding complete!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
