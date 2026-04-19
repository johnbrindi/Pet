# 🐾 Sheltie Paws of Promise

A premium, production-ready **Next.js 14** website for a Shetland Sheepdog breeder, complete with a full **admin dashboard** backed by **Supabase + Prisma**.

---

## Tech Stack

| Layer       | Technology                         |
|-------------|------------------------------------|
| Framework   | Next.js 14 (App Router)            |
| Styling     | Tailwind CSS v3                    |
| Database    | Supabase (PostgreSQL)              |
| ORM         | Prisma                             |
| Auth        | JWT (jose) + HTTP-only cookies     |
| Forms       | React Hook Form + Zod validation   |
| Icons       | Lucide React                       |
| Images      | Next.js Image + Unsplash           |

---

## Project Structure

```
src/
├── app/
│   ├── (site)/                 # Public website
│   │   ├── page.tsx            # Homepage
│   │   ├── about/              # About page
│   │   ├── puppies/            # Puppies listing
│   │   ├── adoption/           # Adoption process
│   │   ├── testimonials/       # Testimonials
│   │   └── contact/            # Contact + form
│   ├── admin/                  # Admin dashboard
│   │   ├── page.tsx            # Login
│   │   ├── dashboard/          # Stats overview
│   │   ├── puppies/            # CRUD puppies
│   │   ├── inquiries/          # Manage inquiries
│   │   └── settings/           # Admin settings
│   └── api/                    # REST API routes
│       ├── puppies/            # GET, POST, PATCH, DELETE
│       ├── inquiries/          # GET, POST, PATCH, DELETE
│       └── admin/auth/         # Login, logout, session
├── components/
│   ├── ui/                     # Shared UI components
│   ├── layout/                 # Navbar, Footer, Floating
│   ├── sections/               # Homepage sections
│   └── admin/                  # Admin-only components
├── hooks/                      # Custom React hooks
├── lib/                        # prisma, auth, utils, constants
├── styles/                     # globals.css
└── types/                      # TypeScript interfaces
```

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.local` and fill in your values:

```bash
cp .env.local .env.local
```

Update these values:
- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from Supabase → Settings → API
- `SUPABASE_SERVICE_ROLE_KEY` — from Supabase → Settings → API
- `JWT_SECRET` — any random string, at least 32 characters

> The `DATABASE_URL` and `DIRECT_URL` are pre-configured for your Supabase project.

### 3. Push database schema

```bash
npm run db:push
```

### 4. Seed the database

```bash
npm run db:seed
```

This creates:
- **Admin user**: `admin@sheltiepaws.com` / `Admin@123!`
- 6 sample Sheltie puppies
- 2 sample inquiries

### 5. Run the development server

```bash
npm run dev
```

Visit:
- **Website**: http://localhost:3000
- **Admin**: http://localhost:3000/admin

---

## Admin Dashboard

Login at `/admin` with the seeded credentials.

### Features

| Feature         | Description                                              |
|-----------------|----------------------------------------------------------|
| **Dashboard**   | Stats overview, recent inquiries & puppies              |
| **Puppies**     | Full CRUD: create, edit, delete, filter, search         |
| **Inquiries**   | View, update status, reply via email, delete            |
| **Settings**    | Profile and password management                         |

### Admin Credentials (after seeding)

```
Email:    admin@sheltiepaws.com
Password: Admin@123!
```

---

## API Reference

### Puppies

| Method   | Endpoint              | Auth | Description        |
|----------|-----------------------|------|--------------------|
| `GET`    | `/api/puppies`        | No   | List all puppies   |
| `POST`   | `/api/puppies`        | Yes  | Create puppy       |
| `GET`    | `/api/puppies/[id]`   | No   | Get single puppy   |
| `PATCH`  | `/api/puppies/[id]`   | Yes  | Update puppy       |
| `DELETE` | `/api/puppies/[id]`   | Yes  | Delete puppy       |

### Inquiries

| Method   | Endpoint               | Auth | Description           |
|----------|------------------------|------|-----------------------|
| `GET`    | `/api/inquiries`       | Yes  | List all inquiries    |
| `POST`   | `/api/inquiries`       | No   | Submit inquiry        |
| `PATCH`  | `/api/inquiries/[id]`  | Yes  | Update status         |
| `DELETE` | `/api/inquiries/[id]`  | Yes  | Delete inquiry        |

### Auth

| Method   | Endpoint              | Description       |
|----------|-----------------------|-------------------|
| `POST`   | `/api/admin/auth`     | Login             |
| `DELETE` | `/api/admin/auth`     | Logout            |
| `GET`    | `/api/admin/auth`     | Get session       |

---

## Production Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Set all environment variables in the Vercel dashboard.

### Supabase Storage (for puppy images)

1. Go to Supabase → Storage
2. Create a bucket named `puppies` (public)
3. Upload images and use the public URLs in the admin dashboard

---

## Color Palette

| Token       | Hex       | Usage                     |
|-------------|-----------|---------------------------|
| Gold        | `#E6C27A` | Primary accent, CTAs      |
| Gold Dark   | `#C9A455` | Hover states              |
| Brown       | `#6B4F3A` | Headings, text            |
| Brown Dark  | `#4A3527` | Footer, sidebar           |
| Cream       | `#FAF6F0` | Page backgrounds          |
| Sage        | `#7A9E7E` | Available status, accents |
| Charcoal    | `#2E2E2E` | Body text                 |

---

## Contact

**Sheltie Paws of Promise**
- Email: sheltiepawspromise787@gmail.com
- WhatsApp: +1 (442) 416-6435
- Facebook: https://www.facebook.com/share/18D8wSSSEy/
