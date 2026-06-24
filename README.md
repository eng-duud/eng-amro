# عمرو خالد الجمل — Portfolio Website

A bilingual (Arabic/English) portfolio website featuring a 3D interactive keyboard background, admin dashboard, and full API integrations.

Built with Next.js 16, Prisma 7, Three.js (R3F), and NextAuth.

## Features

- **3D Interactive Background** — Floating keyboard keys with physics (Cannon.js), drag interaction, gold hover glow
- **Admin Dashboard** — CRUD for projects, categories, messages; master-password authentication
- **RTL Support** — Full Arabic right-to-left layout
- **Dark/Light Mode** — Theme toggle with localStorage persistence
- **Responsive** — Mobile-first design with Framer Motion animations
- **Accessibility** — Semantic HTML, ARIA labels, keyboard navigation

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.2.9 (Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Database | PostgreSQL (Neon) + Prisma 7 |
| Authentication | NextAuth v4 (Credentials) |
| 3D Graphics | Three.js r184 + R3F + @react-three/cannon |
| Animation | Framer Motion 12 |
| Icons | Lucide React |
| Fonts | DM Sans + Playfair Display (next/font) |
| Image Upload | Cloudinary (unsigned) |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 22+
- npm
- A Neon PostgreSQL database (free tier works)
- (Optional) A Cloudinary account for image uploads

### Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

Required variables:
- `DATABASE_URL` — Pooled Neon connection string
- `DIRECT_URL` — Direct Neon connection string
- `ADMIN_PASSWORD` — Your admin master password
- `NEXTAUTH_SECRET` — Random hex string for JWT signing

### Install & Run

```bash
npm install
npx prisma db push        # Sync database schema
npm run dev                # Start development server
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
├── app/                     # Next.js App Router pages
│   ├── admin/               # Admin dashboard (protected)
│   ├── api/                 # REST API routes
│   └── projects/            # Public project detail pages
├── components/
│   ├── admin/               # Admin UI components
│   └── public/              # Public site components
├── lib/                     # Utilities, auth, Prisma client
├── prisma/                  # Database schema
├── public/                  # Static assets
│   └── project-placeholder.svg
└── types/                   # TypeScript type augmentations
```

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/[...nextauth]` | POST | NextAuth authentication |
| `/api/projects` | GET, POST | List / create projects |
| `/api/projects/[id]` | GET, PUT, PATCH, DELETE | Single project CRUD |
| `/api/categories` | GET, POST | List / create categories |
| `/api/categories/[id]` | PUT, DELETE | Update / delete category |
| `/api/contact` | GET, POST, PATCH, DELETE | Contact messages |

## Security

- No raw SQL queries (Prisma ORM prevents injection)
- No inline scripts or `dangerouslySetInnerHTML`
- HTTP security headers (HSTS, X-Frame-Options, etc.)
- Admin routes protected via Next.js proxy
- Session-based authentication with JWT
- Server-side env vars never exposed to client

## Deployment

See [docs/vercel-deployment.md](docs/vercel-deployment.md) for a step-by-step Vercel deployment guide.

## License

Private — All rights reserved.
