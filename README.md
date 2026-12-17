# NRX.DISTRICT — PLAY BEYOND THE GRID.

Pre-launch digital experience and **Founding Access Registration System** for **NRX.DISTRICT**, a **6,250 sq. ft.** premium urban gaming, esports, creator, and lifestyle destination at **Central Plaza, Somajiguda, Hyderabad, Telangana, India**.

---

## Founding Access Architecture (Supabase + Vercel)

### 1. Database Schema & Migrations
The reproducible PostgreSQL schema lives in [`supabase/migrations/20261217000001_founding_access_registrations.sql`](./supabase/migrations/20261217000001_founding_access_registrations.sql) and creates:
- **`public.founding_access_registrations`** — Stores validated registrations with concurrency-safe `NRX-FA-00001` sequence numbers (`public.founding_access_reg_seq`), normalized email & canonical E.164 phone uniqueness constraints, multi-select `preferred_experiences text[]` constraint checks, status lifecycle (`new`, `contacted`, `verified`, `converted`, `rejected`), B-tree & GIN indexes, and automatic `updated_at` trigger.
- **`public.admin_users`** — Maps authorized Supabase Auth user UUIDs (`auth.users.id`) to administrator privileges evaluated by `public.is_founding_admin()`.
- **`public.registration_rate_limits`** — Serverless-safe rate-limit counter evaluated via `public.check_registration_rate_limit(...)`.
- **Row Level Security (RLS)** — Enabled on all tables. Anonymous access (`anon`) is completely revoked; public submissions enter exclusively through the validated server-side `POST /api/access` route handler.

### 2. Required Environment Variables
See [`.env.example`](./.env.example):
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or `NEXT_PUBLIC_SUPABASE_ANON_KEY`) — Public client key used for Supabase Auth admin login
- `SUPABASE_SECRET_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`) — Server-only secret key (never exposed to browser code)
- Optional Email Notifications (Resend HTTPS API in [`src/lib/notifications.ts`](./src/lib/notifications.ts)):
  - `RESEND_API_KEY`
  - `NOTIFICATION_FROM_EMAIL`
  - `ADMIN_NOTIFICATION_EMAIL`

### 3. Setting Up an Administrator Account (`/admin/founding-access`)
1. In **Supabase Dashboard → Authentication → Users**, click **Add user → Create new user** with your admin email and strong password (enable **Auto Confirm User**).
2. Grant administrator authorization using **either** method below in **Supabase Dashboard → SQL Editor**:
   ```sql
   -- Option A: Insert into public.admin_users allowlist
   INSERT INTO public.admin_users (user_id, email)
   SELECT id, email FROM auth.users WHERE email = 'your-admin@nrxdistrict.com'
   ON CONFLICT (user_id) DO NOTHING;

   -- Option B: Or tag app_metadata.role = 'admin'
   UPDATE auth.users
   SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   WHERE email = 'your-admin@nrxdistrict.com';
   ```
3. Sign in at `/admin/founding-access`.

---

## Local Development & Production Build

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run start
```
