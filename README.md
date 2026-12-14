<div align="center">

# Nivó

**Learn Today, Lead Tomorrow**  
*One-to-One Academic Tutoring · Mentor-Led Engineering Cohorts · Institutional Faculty Staffing · Resume Studio*

[![Next.js](https://img.shields.io/badge/Next.js-16-09090B?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-09090B?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-09090B?style=flat-square&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-09090B?style=flat-square&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore_%26_Storage-09090B?style=flat-square&logo=firebase&logoColor=FFCA28)](https://firebase.google.com)

</div>

---

## Overview

Operating since 2020, **Nivó** connects students with dedicated one-to-one educators, trains software engineers in mentor-led production cohorts, helps schools and academies recruit vetted faculty, and provides **Resume Studio**—a privacy-first, ATS-engineered resume builder with selectable vector PDF export.

## Core Pillars

1. **One-to-One Student Tutoring (`/education`)**  
   Private instruction for K–12, Cambridge, IB, CBSE, and university STEM—paired one teacher to one student with root-cause diagnostics and past-paper mastery.
2. **Mentor-Led Engineering Cohorts (`/professional-courses`)**  
   Production fullstack, cloud architecture, and applied AI/LLM engineering tracks with live pull-request reviews and system design simulations.
3. **Institutional Faculty Staffing & Audits (`/hr-and-recruitment`)**  
   Educator recruitment backed by 45-minute live micro-teaching demonstrations, subject competency exams, credential verification, and replacement SLAs.
4. **Resume Studio (`/resume-studio`)**  
   First-party resume workspace with zero account friction, PDF/DOCX import, 4 architectural templates, live preview, local + token-protected persistence, and selectable vector PDF export.

## Design & Interactive Highlights

- **3D Liquid Glass System (`LiquidGlassBox`):** Pointer-driven 3D perspective tilt, cursor-tracking specular glint, and physical rim catchlights across `crystal`, `obsidian`, and `crimson` glass surfaces, with automatic fallbacks for `prefers-reduced-motion` and touch devices.
- **Distinct Section Geometries:** Purpose-built silhouettes per section—academic dossier, terminal IDE frame, verification passport, arched/chamfered step plaques, open typographic proof strip, and split action dock.
- **128 BPM Scroll-Reactive EDM Audio (`ScrollAudioEngine`):** Opt-in Web Audio API synthesizer generating a seamless 4-bar progressive EDM loop (`F#m → D → A → E`) with sidechained supersaws and scroll-reactive low-pass filter sweeps.
- **Interactive WebGL Backdrop (`VantaNetBackground`):** Theme-synchronized Three.js / Vanta.NET mesh in Dark (`#09090B`) and Light (`#FAFAFA`) modes with crimson (`#DC2626`) accents.
- **Mobile PWA Shell:** Responsive navigation drawer, native-style mobile bottom tab dock (`MobileBottomNav`), and webmanifest configuration.

## Security & Architecture

- **Zero Public Database Reads:** Strict `firestore.rules` and `storage.rules` deny all unauthenticated reads/listings on enquiries, recruitment briefs, candidate submissions, and resumes.
- **Enquiry & Abuse Protection:** Zod schema validation, hidden honeypot bot traps, and sliding-window rate limiting on `/api/enquiries`, `/api/recruitment-requirements`, and `/api/candidate-submissions`.
- **Header-Only Resume Authorization:** `/api/resume/[resumeId]` enforces strict ID/token regex validation, constant-time prefix verification (`crypto.timingSafeEqual`), per-route rate limits, and rejects query-string tokens.
- **HTTP Security Headers:** Configured in `next.config.ts` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-DNS-Prefetch-Control: off`, and `poweredByHeader: false`).

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js (App Router, Turbopack), React 19, TypeScript 5 |
| **Styling & Motion** | Tailwind CSS v4, Framer Motion, Embla Carousel, Lucide Icons, Lottie Web |
| **Forms & Validation** | Zod, Slide-window Rate Limiter, Honeypot Anti-Spam |
| **Resume Export** | jsPDF (selectable vector PDF generation) |
| **Backend & Storage** | Firebase (`firebase`, `firebase-admin`), Cloud Firestore, Firebase Storage |

## Project Structure

```text
nivo-main/
├── src/
│   ├── app/                    # App Router pages, layouts, metadata, and API routes
│   │   ├── api/                # enquiries, recruitment-requirements, candidate-submissions, resume
│   │   ├── education/          # 1-on-1 student tutoring pages
│   │   ├── professional-courses/
│   │   ├── hr-and-recruitment/
│   │   ├── resume-studio/      # create, import, editor, preview, templates
│   │   └── not-found.tsx       # Custom 3D Liquid Glass 404 screen
│   ├── components/
│   │   ├── audio/              # Web Audio 128 BPM NCS-style EDM scroll engine
│   │   ├── cursor/             # Desktop custom cursor
│   │   ├── forms/              # Universal EnquiryModal
│   │   ├── layout/             # Navbar, Footer, MobileBottomNav
│   │   ├── marketing/          # Hero, Pathways, HowItWorks, Partners, ResumeStudio, FAQ
│   │   ├── motion/             # VantaNetBackground, CosmicBackground, ScrollReveal
│   │   ├── resume/             # ResumeEditor, ResumeImporter, ResumePreview
│   │   └── ui/                 # LiquidGlassBox, Bento grid, ServiceCarousel
│   ├── context/                # ThemeContext (Dark/Light persistence & sync)
│   └── lib/                    # Data catalogs, Firebase helpers, rate limiter, Zod schemas
├── public/                     # Brand logos, animations, vendor Three.js/Vanta scripts
├── tests/                      # Phase 3 API security & validation suite
├── Docsss/                     # Architecture, PRD, design, security, and SEO docs
├── firestore.rules             # Strict write-only / server-managed Firestore rules
├── storage.rules               # Strict Firebase Storage upload rules
└── next.config.ts              # Security headers, image patterns, Turbopack config
```

## Getting Started

### Prerequisites
- **Node.js** `22+`
- **npm** `10+`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables (Optional for Local UI Preview)

Enquiry forms and Resume Studio work locally out of the box. To persist enquiries to your own Firebase project, configure a `.env.local` file (ignored by Git):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
FIREBASE_SERVICE_ACCOUNT_KEY=...
```

## Scripts & Verification

```bash
# Type-check with TypeScript
npx tsc --noEmit

# Run ESLint
npm run lint

# Build for production
npm run build

# Run Phase 3 API security & validation tests (with dev server running on :3000)
node --experimental-strip-types tests/phase3_validation.ts
```

## Documentation

Additional architecture, database, security, SEO, and feature specifications live in [`Docsss/`](Docsss/).

---

<div align="center">
  <sub>© 2026 Nivó · Established 2020 · All rights reserved.</sub>
</div>
