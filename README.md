# Brandmill 360 — Signage Board Website

A Next.js signage company website inspired by [Elite Signs](https://elitesigns.in/projects/), with a clear structure and professional look.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **React 19**

## Project structure

```
src/
├── app/                    # App Router pages
│   ├── layout.tsx          # Root layout (Header, Footer)
│   ├── page.tsx            # Home
│   ├── about/
│   ├── contact/
│   ├── products/
│   ├── projects/
│   │   └── [slug]/         # Single project
│   ├── resources/
│   ├── privacy/
│   └── terms/
├── components/
│   ├── layout/             # Header, Footer
│   ├── cards/              # ProjectCard, ProductCard
│   ├── ui/                 # EnquiryButton, NewsletterForm
│   └── forms/              # ContactForm
├── lib/
│   ├── config.ts           # Site config & nav
│   └── data/               # projects.ts, products.ts
└── types/
    └── index.ts            # Shared types
```

## Run locally

```bash
cd brandmill360
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Customization

- **Site name, phone, email, address:** edit `src/lib/config.ts`.
- **Projects:** edit `src/lib/data/projects.ts` (replace placeholder image URLs with your own and add `images` in `next.config.ts` if needed).
- **Product categories:** edit `src/lib/data/products.ts`.

Replace placeholder images in `projects.ts` and `products.ts` with your real assets (e.g. under `public/images/`) when ready.
