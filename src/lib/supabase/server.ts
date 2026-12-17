import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server-only privileged Supabase client using SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY).
 * NEVER import this module into any client component.
 */
export function createSupabaseServiceClient() {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const secretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !secretKey) {
    throw new Error("SERVER_DB_CONFIG_MISSING");
  }

  return createClient(supabaseUrl, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

/**
 * Server-side SSR Supabase Auth client bound to Next.js request cookies.
 * Respects Row Level Security (RLS) as the signed-in user.
 */
export async function createSupabaseServerAuthClient() {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !publishableKey) {
    throw new Error("SERVER_AUTH_CONFIG_MISSING");
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Called from a Server Component where response cookies cannot be mutated
        }
      },
    },
  });
}

/**
 * Verifies that the incoming request has a valid Supabase Auth session AND
 * that the user is an authorized Founding Access administrator (via app_metadata.role === 'admin',
 * public.admin_users allowlist table, or ADMIN_ALLOWED_EMAILS server env var).
 */
export async function verifyAdminSession() {
  const authClient = await createSupabaseServerAuthClient();
  const {
    data: { user },
    error,
  } = await authClient.auth.getUser();

  if (error || !user) {
    return { authorized: false as const, status: 401 as const, user: null };
  }

  const roleFromJwt = user.app_metadata?.role === "admin";

  const envAllowlist = (process.env.ADMIN_ALLOWED_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const allowedByEnv =
    Boolean(user.email) && envAllowlist.includes(user.email!.toLowerCase());

  // Also check public.admin_users table via RLS (user can read their own row)
  const { data: adminRow } = await authClient
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  const isAdmin = roleFromJwt || allowedByEnv || Boolean(adminRow);

  if (!isAdmin) {
    return { authorized: false as const, status: 403 as const, user };
  }

  return { authorized: true as const, status: 200 as const, user };
}
