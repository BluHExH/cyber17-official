# Cyber 17 Official

Premium official website for **Cyber 17 Official** — elite cyber security collective focused on Bug Bounty, Red Team, security tooling, full-stack engineering, and AI security research.

**Motto:** `DEFEND. DISRUPT. DOMINATE.`

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + custom Cyber-Noir design system |
| Database | PostgreSQL + Drizzle ORM (schema ready) |
| Fonts | Geist Sans + Geist Mono |
| Hosting | Vercel (recommended) |

---

## Features

### Public Site
- Premium dark Cyber-Noir UI
- **Home** — Hero, stats, founders preview, projects, expertise, CTA
- **About** — Mission & philosophy
- **Founders** — HA C KE + Sk Sumon BBH full profiles
- **Team** — Selected members + individual profile pages
- **Projects** — Tools & frameworks showcase
- **Expertise** — Capability matrix
- **Contact** — Hire / collaboration

### Admin (`/admin`)
- Dashboard shell with live counts
- Drizzle schema ready for Members, Projects, Settings, Admins
- Ready to extend with auth + CRUD

### Data
- Works out of the box with static data in `src/data/`
- Production path: PostgreSQL + Drizzle (`src/db/schema.ts`)

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home
│   ├── about/
│   ├── founders/
│   ├── team/ + [slug]/
│   ├── projects/
│   ├── expertise/
│   ├── contact/
│   └── admin/                # Admin dashboard
├── components/
│   ├── layout/               # Header, Footer
│   ├── sections/             # Home sections
│   └── ui/                   # Button, Badge
├── data/                     # members, projects, site settings
├── db/schema.ts              # Drizzle models
├── lib/utils.ts
└── types/
```

---

## Design System

- Background: `#05070A`
- Surface: `#0B1018`
- Cyan accent: `#22D3EE`
- Violet accent: `#A78BFA`
- Amber: `#F59E0B`
- Text: `#F1F5F9` / muted `#94A3B8`

---

## Founders

| Name | Role |
|------|------|
| **HA C KE** | Founder & CEO |
| **Sk Sumon BBH** | Co-Founder & CEO |

Team size: **53+** members

---

## Production Roadmap

1. `npm install` + connect `DATABASE_URL` (Neon / Supabase)
2. Run Drizzle migrations from `src/db/schema.ts`
3. Add **Better Auth** (or Clerk) for `/admin`
4. Build Member / Project CRUD forms + image upload
5. Deploy to **Vercel**

---

## License

Private — Cyber 17 Official. All rights reserved.
