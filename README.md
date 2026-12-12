# Vimal Tech AI – Frontend

The official frontend application for **Vimal Tech AI**, an AI development agency-consultancy serving businesses in India and international markets.

- **Website:** https://ai.vimaltech.dev/
- **Repository:** https://github.com/vimaltech-studio/vimaltech-ai-frontend
- **Default Branch:** `main`

---

## Project Overview

Vimal Tech AI provides **AI Development**, **AI Consulting**, and **AI Integration** services to help startups, SMBs, and enterprises design, build, and integrate practical AI systems.

This repository contains the standalone Next.js frontend application, including marketing pages, reference demonstration architectures, an MDX-powered Insights blog, Technical SEO infrastructure, and a backend-ready contact inquiry interface.

## Business Positioning

- **Brand:** Vimal Tech AI (`VIMAL TECH` / `AI SERVICES`)
- **Positioning:** AI Development Agency-Consultancy
- **Target Market:** Indian and international businesses
- **Core Services:**
  - AI Development
  - AI Consulting
  - AI Integration
- **Pricing Model:** Custom project-based quotations

---

## Technology Stack

### Frontend (Implemented)
- **Framework:** Next.js `16.5.1` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI & Language:** React `19.3.1`, TypeScript `5` (`strict: true`)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), CSS custom-property design tokens
- **Components & Icons:** `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`
- **Fonts:** `Geist`, `Geist_Mono`, and `Montserrat` via `next/font/google`
- **Content / Blog:** `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `remark-gfm`
- **Package Manager:** `npm`

### Planned Backend & Deployment Infrastructure (Phase 9+ / Phase 10)
- **Backend:** Java 21, Spring Boot (REST APIs)
- **Database:** PostgreSQL
- **Deployment:** Docker, GitHub Actions, Linux VPS

---

## Implemented Features

- **Design System & Theming:**
  - Class-based **Light / Dark Mode** (defaults to Light Mode) with `localStorage` persistence and pre-hydration script to prevent theme flash.
  - Theme-aware brand lockup (`public/logo-black.png` in light mode, `public/logo-white.png` in dark mode) with `Montserrat` italic uppercase styling (`VIMAL` `#000000` / `#ffffff`, `TECH` `#EF5A00`) and `AI SERVICES` subtitle.
  - Responsive `SiteHeader` with `DesktopNav` active URL highlighting and an animated `MobileNav` (hamburger-to-X icon, backdrop overlay, collapsible `Services` submenu, route-scoped state, and `Escape` focus return).
- **Marketing & Architecture Pages:**
  - Homepage, Services overview & 3 service detail pages, Solutions, Industries, Case Studies (4 clearly labeled **Demonstration Projects** with 4-step architecture flow diagrams), Technology (7 stack categories + selection framework), About, and Contact.
- **Insights & Blog (`src/features/insights/`):**
  - MDX publishing paired with a centralized, build-validated TypeScript registry.
  - 5 editorial pillars (`AI Fundamentals`, `AI Systems & Intelligence`, `AI Automation & Integration`, `AI Engineering`, `Business AI Strategy`).
  - Automatic reading-time calculation, Table of Contents heading extraction, client-side keyword & pillar search (`ArticleSearch`), social sharing (`ShareArticle`), related articles, and individual author (`Vimal Patel`) + publisher (`Vimal Tech AI`) attribution.
- **Technical SEO:**
  - Centralized `buildPageMetadata` helper (`src/lib/seo/metadata.ts`) with canonical URLs, Open Graph, and Twitter/X cards.
  - Dynamic `src/app/sitemap.ts` (`/sitemap.xml`), `src/app/robots.ts` (`/robots.txt`), `1200×630` `src/app/opengraph-image.tsx`, `src/app/favicon.ico`, and `src/app/icon.png`.
  - Hardened JSON-LD (`src/components/shared/json-ld.tsx`, `src/lib/seo/structured-data.ts`) emitting `Organization`, `WebSite`, `Service`, `CollectionPage`, `AboutPage`, `ContactPage`, `BlogPosting`, `Person`, `ItemList`, and `BreadcrumbList` schemas.
- **Backend-Independent Contact Form:**
  - Client-side validation, spam honeypot, privacy acknowledgement, and graceful disabled state when `NEXT_PUBLIC_API_BASE_URL` is unset.

---

## Application Routes

| Route | Description |
| :--- | :--- |
| `/` | Homepage (hero, services, solutions, industries, demonstration showcase, technology, FAQ, CTA) |
| `/services` | Services overview |
| `/services/ai-development` | AI Development service detail |
| `/services/ai-consulting` | AI Consulting service detail |
| `/services/ai-integration` | AI Integration service detail |
| `/solutions` | Six core AI solution architectures |
| `/industries` | Industry applications across eight sectors |
| `/case-studies` | Four AI Demonstration Projects with architecture flow diagrams |
| `/technology` | Seven technology layers and project-based selection criteria |
| `/about` | Agency overview, principles, and market positioning |
| `/contact` | Consultation & project inquiry form |
| `/insights` | Insights & Blog landing page with search and pillar filtering |
| `/insights/[slug]` | Individual MDX article page (`generateStaticParams` + `Suspense`) |
| `/insights/category/[slug]` | Category-filtered article listing (`generateStaticParams` + `Suspense`) |
| `/sitemap.xml` | XML sitemap (static routes, non-empty categories, published articles) |
| `/robots.txt` | Crawler directives referencing production sitemap |
| `/opengraph-image` | Generated `1200×630` PNG social preview image |

---

## Project Structure

```text
public/
├── logo-black.png              # Brand mark for light mode
└── logo-white.png              # Brand mark for dark mode
src/
├── mdx-components.tsx          # Global MDX element and callout/code-block mappings
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadataBase, theme init script
│   ├── globals.css             # Tailwind CSS 4 tokens, dark-mode variables, brand styles
│   ├── error.tsx               # Global error boundary
│   ├── loading.tsx             # Global loading indicator
│   ├── not-found.tsx           # Root 404 page
│   ├── favicon.ico / icon.png  # Branded app icons generated from logo-black.png
│   ├── opengraph-image.tsx     # Default 1200x630 Open Graph PNG
│   ├── robots.ts / sitemap.ts  # Technical SEO endpoints
│   └── (marketing)/            # Marketing layout + all public routes & marketing 404
├── components/
│   ├── layout/                 # Container, SiteHeader, DesktopNav, MobileNav, ThemeToggle, SiteFooter
│   ├── sections/               # Page sections, ArchitectureDiagram, CaseStudyShowcase, ServiceDetailTemplate
│   ├── shared/                 # BrandLogo, Breadcrumbs, JsonLd, SectionHeader
│   └── ui/                     # Badge, Button, Card, Input, Select, Textarea, Label, FormField
├── config/                     # design.ts, env.ts, navigation.ts, site.ts
├── data/                       # Typed content data (about, case-studies, homepage, industries, services, solutions, technology)
├── features/
│   ├── contact/                # ContactForm and contact-service
│   └── insights/               # MDX articles, typed registry, validation, reading time, TOC, blog components
├── lib/
│   ├── api/                    # API client, endpoints, and error normalization
│   ├── seo/                    # metadata.ts and structured-data.ts
│   └── utils/                  # cn.ts
└── types/                      # Shared TypeScript interfaces (api, article, consultation, contact)
```

---

## Getting Started

### Prerequisites
- Node.js (compatible with Next.js `16.5.1`)
- `npm`
- Git

### Clone & Install

```bash
git clone git@github.com-tech:vimaltech-studio/vimaltech-ai-frontend.git
cd vimaltech-ai-frontend
npm install
```

### Start Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Available Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server (Turbopack) |
| `npm run build` | Create optimized production build |
| `npm run start` | Start local production server |
| `npm run lint` | Run ESLint (`eslint`) |
| `npx tsc --noEmit` | Run TypeScript type checking |
| `npx next typegen` | Generate Next.js route types |

---

## Environment Configuration

Copy `.env.example` to `.env.local` when configuring environment-specific values:

```bash
cp .env.example .env.local
```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL for metadata, sitemap, and JSON-LD | `https://ai.vimaltech.dev` |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL for the future Spring Boot REST API (leave empty for standalone mode) | `""` |

Never commit environment files containing credentials, API keys, passwords, or other secrets.

---

## Development Roadmap

| Phase | Description | Status |
| :--- | :--- | :--- |
| Phase 0 | Project Foundation | Completed |
| Phase 1 | Architecture and Folder Structure | Completed |
| Phase 2 | Global UI and Design System | Completed |
| Phase 3 | Homepage | Completed |
| Phase 4 | Services Pages | Completed |
| Phase 5 | Solutions, Industries, About and Contact | Completed |
| Phase 6 | Case Studies and Technology | Completed |
| Phase 7 | Insights and Blog (MDX + Registry) | Completed |
| Phase 8 | Technical SEO | Completed |
| Phase 9 | Frontend Readiness Audit & UI/Routing Fixes (Backend Integration Pending) | Frontend Audit & Fixes Completed |
| Phase 10 | Docker, CI/CD and VPS Deployment | Pending |

---

## License

All rights reserved. Vimal Tech AI.
