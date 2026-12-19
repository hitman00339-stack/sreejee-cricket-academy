# Sree Jee Cricket Academy

Standalone, mobile-first Next.js (App Router) + TypeScript + Tailwind CSS + Supabase website, admission funnel, and isolated coach admin panel for **Sree Jee Cricket Academy** (Head Coach: Raj Yadav "Sherra").

> **Strict Isolation:** This project has its own `package.json`, `.env.local`, Supabase database, GitHub repository, Vercel project, and session cookie (`sjca-auth`). It does not share code, credentials, cookies, or database tables with any other site.

## Key Features (Phase 1)
- **Bilingual Public Website (EN | हिंदी):** Home, About Coach, Programs & Fees, Hostel (₹7,000/mo, ~25 beds), Gallery (filterable + lightbox), Achievements & Student of the Month, FAQ, Privacy Policy, Terms & Conditions, Contact.
- **Lead & Conversion Funnel:** 4-step `/admission` wizard (with parent consent + optional photo upload `<3 MB` + honeypot + rate limit), `/trial` free-trial booking, `/contact` quick enquiry.
- **SEO Ready:** Dynamic `sitemap.xml`, `robots.txt` (blocking `/admin/`), OpenGraph tags, and JSON-LD `SportsActivityLocation` structured data.
- **Isolated Coach Admin Panel (`/admin`):** Email/password login checked against `public.admin_users`, Coach Dashboard snapshot, Enquiries management (search, filters, coach notes, one-tap Approve/Reject creating linked `parents` + `students` rows), and Free Trials management.
- **Safe Dry-Run Adapters:** WhatsApp Business API (`interakt` / `wati` / `mock`) and Resend email operate safely in `dry_run` mode until live keys are added.
- **Parent Portal Shell (`/parent`):** Clear Phase 2 preview for Phone + OTP access.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your **separate** Sree Jee Supabase project keys (optional for UI preview — falls back cleanly to demo mode when unset):
   ```bash
   cp .env.example .env.local
   ```
3. Run the database migration inside your **new** Supabase project SQL Editor:
   - `supabase/migrations/001_sreejee_schema.sql`
4. Create Coach Raj Yadav inside **Supabase Auth -> Users**, copy the user UUID, and run:
   ```sql
   INSERT INTO public.admin_users (id, email, full_name, role, phone, active)
   VALUES ('<AUTH_USER_UUID>', 'coach@sreejeecricket.com', 'Raj Yadav (Sherra)', 'owner', '+91XXXXXXXXXX', true);
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

## Subdomain Deployment (`sreejee.niranshtechnologies.com`)
1. Deploy this folder as a **new, separate Vercel project** (separate GitHub repo + Sree Jee env vars).
2. In the new Vercel project: **Settings -> Domains -> Add `sreejee.niranshtechnologies.com`**.
3. In GoDaddy DNS for `niranshtechnologies.com`, **ADD ONLY ONE new record** (do not edit/delete any existing `@`, `www`, `MX`, `TXT`, or `resend` records):
   - **Type:** `CNAME`
   - **Name:** `sreejee`
   - **Data:** *(exact CNAME target shown by Vercel — typically `cname.vercel-dns.com.`)*
   - **TTL:** `1 Hour` (or `600 seconds`)
4. Vercel verifies DNS and provisions HTTPS automatically.

## Verification
```bash
npm run typecheck
npm run build
```
