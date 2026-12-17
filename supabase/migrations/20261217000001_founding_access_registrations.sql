-- ============================================================================
-- NRX.DISTRICT — Founding Access Registration System Migration
-- Table: public.founding_access_registrations
-- Supporting Security Tables: public.admin_users, public.registration_rate_limits
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Concurrency-safe sequence & formatter for NRX-FA-00001, NRX-FA-00002, ...
CREATE SEQUENCE IF NOT EXISTS public.founding_access_reg_seq
  START WITH 1
  INCREMENT BY 1
  NO MINVALUE
  NO MAXVALUE
  CACHE 1;

CREATE OR REPLACE FUNCTION public.generate_founding_access_number()
RETURNS text
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  seq_val bigint;
BEGIN
  seq_val := nextval('public.founding_access_reg_seq');
  RETURN 'NRX-FA-' || lpad(seq_val::text, 5, '0');
END;
$$;

-- 2. Automatic updated_at timestamp trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at_timestamp()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

-- 3. Primary Table: public.founding_access_registrations
CREATE TABLE IF NOT EXISTS public.founding_access_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_number text NOT NULL UNIQUE DEFAULT public.generate_founding_access_number(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone_number text NOT NULL,
  social_handle text NULL,
  preferred_experiences text[] NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT founding_access_reg_number_format_chk
    CHECK (registration_number ~ '^NRX-FA-[0-9]{5,}$'),
  CONSTRAINT founding_access_full_name_len_chk
    CHECK (char_length(btrim(full_name)) BETWEEN 2 AND 120),
  CONSTRAINT founding_access_email_normalized_chk
    CHECK (email = lower(btrim(email)) AND email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  CONSTRAINT founding_access_phone_normalized_chk
    CHECK (phone_number ~ '^\+[0-9]{10,15}$'),
  CONSTRAINT founding_access_social_handle_len_chk
    CHECK (social_handle IS NULL OR char_length(social_handle) <= 80),
  CONSTRAINT founding_access_experiences_nonempty_chk
    CHECK (
      cardinality(preferred_experiences) >= 1
      AND preferred_experiences <@ ARRAY[
        'NRX PC District',
        'Console District (PS5)',
        'Sim Racing',
        'Streamer Cabins',
        'Sleeping Pods & Lifestyle',
        'Community & Esports'
      ]::text[]
    ),
  CONSTRAINT founding_access_status_allowed_chk
    CHECK (status IN ('new', 'contacted', 'verified', 'converted', 'rejected')),
  CONSTRAINT founding_access_email_unique UNIQUE (email),
  CONSTRAINT founding_access_phone_unique UNIQUE (phone_number)
);

CREATE TRIGGER trg_founding_access_updated_at
  BEFORE UPDATE ON public.founding_access_registrations
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at_timestamp();

-- 4. Indexes for email, phone_number, registration_number, created_at, status, and experiences
CREATE INDEX IF NOT EXISTS idx_founding_access_email
  ON public.founding_access_registrations (email);

CREATE INDEX IF NOT EXISTS idx_founding_access_phone_number
  ON public.founding_access_registrations (phone_number);

CREATE INDEX IF NOT EXISTS idx_founding_access_registration_number
  ON public.founding_access_registrations (registration_number);

CREATE INDEX IF NOT EXISTS idx_founding_access_created_at
  ON public.founding_access_registrations (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_founding_access_status_created_at
  ON public.founding_access_registrations (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_founding_access_preferred_experiences_gin
  ON public.founding_access_registrations USING gin (preferred_experiences);

-- 5. Admin Allowlist Table (ties Supabase Auth users to explicit Admin privileges)
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.is_founding_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT
    COALESCE((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
    OR EXISTS (
      SELECT 1
      FROM public.admin_users au
      WHERE au.user_id = auth.uid()
    );
$$;

REVOKE ALL ON FUNCTION public.is_founding_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_founding_admin() TO authenticated, service_role;

-- 6. Serverless-safe Rate Limiting Table & Atomic RPC (service_role only)
CREATE TABLE IF NOT EXISTS public.registration_rate_limits (
  bucket_key text NOT NULL,
  window_bucket bigint NOT NULL,
  hit_count integer NOT NULL DEFAULT 1,
  expires_at timestamptz NOT NULL,
  PRIMARY KEY (bucket_key, window_bucket)
);

CREATE INDEX IF NOT EXISTS idx_registration_rate_limits_expires
  ON public.registration_rate_limits (expires_at);

CREATE OR REPLACE FUNCTION public.check_registration_rate_limit(
  p_bucket_key text,
  p_max_hits integer DEFAULT 5,
  p_window_seconds integer DEFAULT 60
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_bucket bigint;
  v_count integer;
BEGIN
  v_bucket := floor(extract(epoch FROM now()) / p_window_seconds)::bigint;

  INSERT INTO public.registration_rate_limits (bucket_key, window_bucket, hit_count, expires_at)
  VALUES (
    p_bucket_key,
    v_bucket,
    1,
    now() + make_interval(secs => p_window_seconds * 2)
  )
  ON CONFLICT (bucket_key, window_bucket)
  DO UPDATE SET hit_count = public.registration_rate_limits.hit_count + 1
  RETURNING hit_count INTO v_count;

  RETURN v_count <= p_max_hits;
END;
$$;

REVOKE ALL ON FUNCTION public.check_registration_rate_limit(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_registration_rate_limit(text, integer, integer) TO service_role;

-- 7. Strict Row Level Security (RLS)
ALTER TABLE public.founding_access_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registration_rate_limits ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.founding_access_registrations FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.admin_users FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.registration_rate_limits FROM PUBLIC, anon, authenticated;

GRANT SELECT, UPDATE ON public.founding_access_registrations TO authenticated;
GRANT SELECT ON public.admin_users TO authenticated;

GRANT ALL PRIVILEGES ON public.founding_access_registrations TO service_role;
GRANT ALL PRIVILEGES ON public.admin_users TO service_role;
GRANT ALL PRIVILEGES ON public.registration_rate_limits TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.founding_access_reg_seq TO service_role;

CREATE POLICY "Admins can read own admin_users record"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY "Admins can view founding access registrations"
  ON public.founding_access_registrations
  FOR SELECT
  TO authenticated
  USING ((SELECT public.is_founding_admin()));

CREATE POLICY "Admins can update founding access registrations"
  ON public.founding_access_registrations
  FOR UPDATE
  TO authenticated
  USING ((SELECT public.is_founding_admin()))
  WITH CHECK ((SELECT public.is_founding_admin()));
