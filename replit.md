# Replit MD

## Overview

This is a Brazilian direct-response sales page for a hair-care product called **Havana PRO+**. The primary conversion goal is "PAGUE SÓ NA ENTREGA" (Cash on Delivery). It's a single-product landing page built as a full-stack TypeScript application with a React frontend and Express backend. The backend handles order creation via a simple API, storing orders in PostgreSQL. The page is written entirely in Portuguese (Brazil) and is designed mobile-first for maximum conversions in the Brazilian market.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side routing) — only two routes: Home (`/`) and 404
- **Styling**: Tailwind CSS with CSS variables for theming (gold/orange brand colors), plus custom fonts (Montserrat, Open Sans via Google Fonts)
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives — full component library in `client/src/components/ui/`
- **State/Data Fetching**: TanStack React Query for server state management
- **Forms**: React Hook Form with Zod resolvers for validation
- **Animations**: Framer Motion for scroll animations and transitions
- **Carousel**: Embla Carousel (used for testimonial carousel)
- **Smooth Scrolling**: react-scroll for anchor navigation to order sections
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

### Page Structure
The Home page (`client/src/pages/Home.tsx`) is a single long-form sales page with these sections:
1. Sticky announcement bar (top)
2. Hero section with CTA
3. Product benefits/features
4. Testimonial carousel with before/after images
5. Kit/pricing section (1-unit, 2-unit, 3-unit packs) with external checkout links to `app.coinzz.com.br`
6. Order form (alternative to external checkout)
7. FAQ section (accordion)
8. Floating WhatsApp button

### Key Custom Components
- `AnnouncementBar` — sticky top bar with trust badges
- `OrderForm` — form with pack selection, collects name/phone/address/CEP, posts to `/api/orders`
- `TestimonialCarousel` — Embla-based carousel with deduplicated testimonials and before/after images
- `FAQ` — Radix accordion with common questions in Portuguese
- `FloatingWhatsapp` — fixed-position WhatsApp link button

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, executed via `tsx` in dev mode
- **Dev Server**: Vite dev server integrated as Express middleware (`server/vite.ts`)
- **Production**: Vite builds frontend to `dist/public`, esbuild bundles server to `dist/index.cjs`
- **API**: Single endpoint — `POST /api/orders` for order creation
- **Validation**: Zod schemas shared between client and server via `shared/` directory

### Shared Layer (`shared/`)
- `schema.ts` — Drizzle ORM table definitions and Zod insert schemas for the `orders` table
- `routes.ts` — API route definitions with input/output schemas (typed API contract)

### Data Storage
- **Database**: PostgreSQL via `DATABASE_URL` environment variable
- **ORM**: Drizzle ORM with `drizzle-zod` for schema-to-validation integration
- **Schema**: Single `orders` table with fields: id, name, phone, address, city, state, zip (CEP), quantity, status (enum: pending/confirmed/shipped/delivered/cancelled), createdAt
- **Migrations**: Managed via `drizzle-kit push` (schema push approach, not migration files)
- **Sessions**: `connect-pg-simple` is listed as a dependency (for potential session storage)

### Build System
- **Dev**: `tsx server/index.ts` runs the Express server with Vite middleware for HMR
- **Build**: Custom script (`script/build.ts`) runs Vite build for client, then esbuild for server bundling
- **Server bundling**: Uses an allowlist approach — common deps are bundled to reduce cold start, while UI/dev deps are externalized

## External Dependencies

### Third-Party Services
- **Checkout**: External checkout links point to `app.coinzz.com.br` for payment processing (Cash on Delivery model)
- **WhatsApp**: Floating button links to WhatsApp for customer support (currently placeholder number `5511999999999`)
- **Google Fonts**: Montserrat, Open Sans, DM Sans, Geist Mono loaded via Google Fonts CDN

### Database
- **PostgreSQL**: Required. Must have `DATABASE_URL` environment variable set. Used for order storage via Drizzle ORM.

### Key NPM Dependencies
- `express` v5 — HTTP server
- `drizzle-orm` + `drizzle-kit` — database ORM and migration tooling
- `pg` — PostgreSQL client
- `zod` — runtime validation
- `@tanstack/react-query` — async state management
- `react-hook-form` + `@hookform/resolvers` — form handling
- `embla-carousel-react` — testimonial carousel
- `framer-motion` — animations
- `react-scroll` — smooth scroll navigation
- `wouter` — client-side routing
- `react-icons` — WhatsApp icon
- `lucide-react` — icon library
- Full shadcn/ui component set (Radix UI primitives)

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` — error overlay in dev
- `@replit/vite-plugin-cartographer` — Replit dev tooling (dev only)
- `@replit/vite-plugin-dev-banner` — dev environment banner (dev only)