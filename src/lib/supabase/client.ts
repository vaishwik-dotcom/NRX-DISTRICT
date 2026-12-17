"use client";

import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser Supabase client — strictly uses public URL & publishable/anon key.
 * Used exclusively for Supabase Auth administrator sign-in/session management.
 */
export function createSupabaseBrowserClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase public client environment variables are missing.");
  }

  return createBrowserClient(supabaseUrl, supabaseKey);
}
