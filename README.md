# Marvin Jhay Adorable — Engineering & EdTech Portfolio (`website-portfolio`)

> **Live Production Site:** [https://website-portfolio-rho-amber.vercel.app](https://website-portfolio-rho-amber.vercel.app)  
> **Stack:** Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind CSS v4 · Vercel Web Analytics

Personal portfolio showcasing production web applications, institutional EdTech systems, academic training facilitation, verified technical credentials, and Computer Engineering work from Iloilo, Philippines.

---

## Screenshots

| Home Hero (`/`) | Projects Showcase (`/projects`) |
| :---: | :---: |
| ![Portfolio Home Hero](docs/screenshots/01-home.png) | ![Portfolio Projects](docs/screenshots/02-projects.png) |

| Verified Certifications (`/certifications`) | Training & Facilitation (`/training`) |
| :---: | :---: |
| ![Portfolio Certifications](docs/screenshots/03-certifications.png) | ![Portfolio Training](docs/screenshots/04-training.png) |

---

## Key Features

- **Editorial Multi-Theme Design:** Crisp Obsidian dark surface with high-contrast typography, transparent portrait blending (`public/marvin.png`), motion toggle (`MOTION: ON/OFF`), and dynamic engineering monogram favicon (`app/icon.tsx`).
- **Flagship Projects Showcase (`/projects`):** 3-above-2 responsive grid featuring live production systems (**Gold's Gym Iloilo**, **VERITAS**, **Collab Workspace**, **EDTECH Budget Monitoring System**, **Mastersoft Grade Encoding Assistant**, plus embedded/API engineering projects) with interactive dashboard lightbox previews.
- **Verified Credentials (`/certifications`):** Dedicated route organizing 8 verified credentials across Cloud/DevOps, EdTech, AI, and Software Testing categories.
- **Experience & Education (`/experience`):** Harmonized 5-part Education cards with official Mapúa University & University of San Agustin crests, thesis & awards highlights, and authentic EdTech & Core Language toolkits.
- **Training & Facilitation (`/training`):** Authentic institutional workshop facilitation highlights and confirmed deliverables.
- **SEO & Security Hardening:** Route-level metadata & Open Graph tags, strict production HTTP security headers (`nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`), and `@vercel/analytics`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework & UI** | Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4 |
| **Visual Assets** | Dynamic `app/icon.tsx` SVG/PNG favicon, transparent portrait alpha-blending, lightbox viewer |
| **Analytics & Hosting** | Vercel Hosting, `@vercel/analytics`, route-level SEO metadata |
| **Quality & Security** | TypeScript strict check, ESLint, hardened Next.js HTTP security headers |

---

## Architecture Overview

```mermaid
flowchart LR
  V["Visitor / Recruiter"] --> Edge["Vercel Edge + Security Headers"]
  Edge --> App["Next.js 16 App Router"]
  App --> Home["/ (Hero, Pillars, Featured Work)"]
  App --> Proj["/projects (3+2 Grid + Dashboard Lightbox)"]
  App --> Exp["/experience (USA & Mapúa Education + Roles)"]
  App --> Cert["/certifications (8 Verified Credentials)"]
  App --> Train["/training (Facilitation & Deliverables)"]
  App --> Contact["/contact (Direct Links & CV Download)"]
  App --> Analytics["Vercel Web Analytics"]
```

---

## Run Locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint check
npm run build    # Production build
```
