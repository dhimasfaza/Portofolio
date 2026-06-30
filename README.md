# Cyber Security / DevSecOps Portfolio

A modern, dark-themed, single-page portfolio built for a Cyber Security Analyst / DevSecOps Engineer. Built with Next.js (App Router), TypeScript, and Tailwind CSS, and ready to deploy on Vercel.

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- Lucide React (icons)
- Framer Motion (available for additional motion if needed)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Replacing Placeholder Content

All content lives in `/data` as typed TypeScript files — no content is hardcoded in components. Edit these files to add your real information:

| File | Section |
|---|---|
| `data/site.ts` | Name, title, hero summary, nav links, social links |
| `data/about.ts` | Biography, objective, interests |
| `data/skills.ts` | Skill categories and proficiency levels |
| `data/experience.ts` | Work history timeline |
| `data/projects.ts` | Featured projects (the main showcase section) |
| `data/research.ts` | Research items |
| `data/certifications.ts` | Certification cards |
| `data/mentoring.ts` | Teaching & mentoring timeline |
| `data/achievements.ts` | Awards, talks, labs, organizations |
| `data/github.ts` | GitHub repository highlights |
| `data/contact.ts` | Contact email, GitHub, LinkedIn, location |

Search for `YOUR_NAME`, `YOUR_EMAIL`, `YOUR_GITHUB`, `YOUR_LINKEDIN`, `YOUR_COMPANY`, `YOUR_CERTIFICATION`, `YOUR_PROJECT`, and `YOUR_DOMAIN` across `/data` and `app/` to find every placeholder that needs replacing.

### Resume

Replace `public/resume.pdf` with your actual resume PDF. The Hero and Resume sections link to it automatically.

### Project Images

Project screenshots and architecture diagrams reference placeholder SVGs in `public/images/projects/`. Replace these with real screenshots (PNG/JPG/WebP) and update the paths in `data/projects.ts`.

### Contact Form

`components/ContactForm.tsx` is a client-only form with no backend. To make it functional, either:
- Add a Next.js API route (`app/api/contact/route.ts`) that sends email via a provider (Resend, SendGrid, etc.), or
- Point the form at a service like Formspree or Getform.

## Project Structure

```
app/                   App Router pages, layout, metadata
components/
  ui/                  Reusable primitives (Button, Card, Container, SectionTitle, Reveal)
  sections/            One component per page section
data/                  Typed content files (edit these, not components)
types/                 Shared TypeScript interfaces
hooks/                 useScrollReveal, useScrollProgress
lib/                   Utilities (cn helper)
constants/             Site-wide constants
public/                Static assets, resume, placeholder images
```

## Customization

- Colors are defined as CSS variables in `app/globals.css` (--primary, --accent, --success, --warning, --danger, --background, --surface).
- Fonts: Inter (body) and JetBrains Mono (technical/code text), loaded via Google Fonts in `app/globals.css`.
- Animations: scroll-reveal fade-ins (`components/ui/Reveal.tsx`), sticky nav, scroll progress bar, and a back-to-top button are already wired up.

## Deploying to Vercel

```bash
npm run build
```

Push to GitHub and import the repo in Vercel, or run `vercel` from the project root. No environment variables are required unless you wire up the contact form to an email/API service.
