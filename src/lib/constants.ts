// src/lib/constants.ts

export const SITE_CONFIG = {
  name: 'Sheltie Paws of Promise',
  tagline: 'Rehoming Shelties with love and compassion.',
  description:
    'We are a Shetland Sheepdog (Sheltie) breeder dedicated to raising healthy, beautiful, home-raised puppies. At Sheltie Paws of Promise, every dog gets a new chance and a lifelong promise.',
  contact: {
    email: 'sheltiepawspromise787@gmail.com',
    whatsapp: '+14424166435',
    whatsappDisplay: '+1 (442) 416-6435',
    facebook: 'https://www.facebook.com/share/18D8wSSSEy/',
  },
  nav: [
    { label: 'Home',         href: '/' },
    { label: 'About',        href: '/about' },
    { label: 'Our Puppies',  href: '/puppies' },
    { label: 'Adoption',     href: '/adoption' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Contact',      href: '/contact' },
  ],
}

export const CAROUSEL_IMAGES = [
  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80',
  'https://images.unsplash.com/photo-1583512603806-077998240c7a?w=400&q=80',
  'https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=400&q=80',
  'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80',
  'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400&q=80',
  'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=400&q=80',
  'https://images.unsplash.com/photo-1534361960057-19f4434a5d72?w=400&q=80',
]

export const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1583512603806-077998240c7a?w=1600&q=80',
    alt: 'Beautiful Sheltie puppies',
  },
  {
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1600&q=80',
    alt: 'Playful Sheltie',
  },
  {
    image: 'https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=1600&q=80',
    alt: 'Sheltie family',
  },
]

export const TESTIMONIALS = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    location: 'Austin, TX',
    rating: 5,
    text: 'We brought home Stella three years ago and she has been an absolute blessing. The care and support from Sheltie Paws before and after adoption was beyond anything we expected. We truly felt like family.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
  },
  {
    id: '2',
    name: 'Marcus Lee',
    location: 'Denver, CO',
    rating: 5,
    text: 'From the very first message, I knew this was the right breeder. The puppies are so well-socialized and healthy. Our boy Finn settled in on day one — it was like he was always meant to be ours.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
  },
  {
    id: '3',
    name: 'Jennifer Kowalski',
    location: 'Nashville, TN',
    rating: 5,
    text: "I've had dogs my whole life, but nothing prepared me for the love a Sheltie brings. Sheltie Paws matched us perfectly — our girl Amber is gentle, smart, and hilarious. Cannot recommend them enough.",
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
  {
    id: '4',
    name: 'David Thompson',
    location: 'Seattle, WA',
    rating: 5,
    text: 'The entire process was seamless and transparent. We got regular updates with photos and videos before our puppy arrived. Now Biscuit is the heart of our home.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    id: '5',
    name: 'Lisa Greenfield',
    location: 'Portland, OR',
    rating: 5,
    text: 'Exceptional breeder! The level of care, communication, and follow-up support set Sheltie Paws apart from any other breeder we spoke with. Our Sheltie is thriving.',
    avatar: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=100&q=80',
  },
  {
    id: '6',
    name: 'Robert Chang',
    location: 'Chicago, IL',
    rating: 5,
    text: 'We were nervous first-time dog owners. The team at Sheltie Paws walked us through everything patiently. Our puppy Maple is well-adjusted, healthy, and absolutely wonderful.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  },
]

export const ADOPTION_STEPS = [
  {
    step: '01',
    title: 'Reach Out',
    description:
      'Contact us via email, WhatsApp, or our website form to express your interest. No commitment needed — just a conversation to see if we are a great fit.',
    icon: 'MessageCircle',
  },
  {
    step: '02',
    title: 'Meet & Match',
    description:
      'We schedule a virtual or in-person visit so you can meet the puppy. We help match the right personality to your lifestyle and family dynamics.',
    icon: 'Heart',
  },
  {
    step: '03',
    title: 'Secure Your Pup',
    description:
      'A deposit holds your chosen puppy. You will receive regular photo and video updates as they grow while you prepare your home for their arrival.',
    icon: 'Shield',
  },
  {
    step: '04',
    title: 'Welcome Home',
    description:
      'On pickup day, your puppy comes with health records, food, a comfort blanket, and our full ongoing support as you begin this beautiful new chapter.',
    icon: 'Home',
  },
]
