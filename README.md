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


## Quick Start

### 1. Install dependencies

```bash
npm install
```




### 3. Push database schema

```bash
npm run db:push
```

### 4. Seed the database

```bash
npm run db:seed
```

This creates:
- **Admin user**: `admin@sheltiepaws.com` / `[Your Password]`
- 6 sample Sheltie puppies
- 2 sample inquiries

### 5. Run the development server

```bash
npm run dev
```


## Admin Dashboard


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
Password: [Your Password]
```

---



## Contact

**Sheltie Paws of Promise**
- Email: [your-email@example.com]
- WhatsApp: [your-phone-number]
- Facebook: [your-facebook-link]
