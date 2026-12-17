"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, AlertTriangle, LogOut, ShieldAlert } from "lucide-react";
import { NrxSymbol } from "@/components/brand/NrxLogo";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminLoginGate({
  unauthorizedEmail,
}: {
  unauthorizedEmail?: string | null;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !password) {
      setErrorMsg("Please enter your administrator email and password.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) {
        setErrorMsg("Invalid administrator credentials.");
        return;
      }

      router.refresh();
    } catch {
      setErrorMsg("Authentication service unavailable. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  if (unauthorizedEmail) {
    return (
      <div className="relative flex min-h-[82vh] items-center justify-center bg-[#111311] px-6 py-20">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative z-10 w-full max-w-md border border-[#292D29] bg-[#141714] p-8 sm:p-10">
          <div className="flex items-center gap-3 text-[#B7F529]">
            <ShieldAlert className="h-6 w-6" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.24em]">
              ACCESS RESTRICTED // 403
            </span>
          </div>
          <h1 className="mt-4 text-2xl font-extrabold uppercase text-[#F1F0E8]">
            ADMINISTRATOR PRIVILEGE REQUIRED
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
            Signed in as{" "}
            <strong className="text-[#F1F0E8]">{unauthorizedEmail}</strong>,
            which is not listed in the NRX Founding Access administrator
            registry.
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={loading}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 border border-[#B7F529] bg-[#B7F529] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#111311] transition-colors hover:bg-[#F1F0E8] cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>SIGN OUT & SWITCH ACCOUNT</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[82vh] items-center justify-center bg-[#111311] px-6 py-20">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
      <div className="pointer-events-none absolute right-1/4 top-1/4 h-80 w-80 rounded-full bg-[#6425E8]/15 blur-[140px]" />

      <div className="relative z-10 w-full max-w-md border border-[#292D29] bg-[#141714] p-8 sm:p-10">
        <div className="flex items-center justify-between border-b border-[#292D29] pb-5">
          <div className="flex items-center gap-3">
            <NrxSymbol color="acid" className="h-6 w-auto" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#F1F0E8]">
              NRX // ADMIN TERMINAL
            </span>
          </div>
          <Lock className="h-4 w-4 text-[#B7F529]" />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold uppercase tracking-[-0.01em] text-[#F1F0E8]">
          FOUNDING ACCESS COMMAND
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#858B83]">
          Authenticate with your authorized Supabase administrator account to
          access founding registration records and analytics.
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 border border-[#B7F529] bg-[#111311] p-3.5 text-xs text-[#F1F0E8]"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F529]" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSignIn} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F1F0E8]"
            >
              ADMIN EMAIL
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              disabled={loading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@nrxdistrict.com"
              className="mt-2 w-full border border-[#292D29] bg-[#111311] px-4 py-3 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F1F0E8]"
            >
              PASSWORD
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              disabled={loading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="mt-2 w-full border border-[#292D29] bg-[#111311] px-4 py-3 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full border border-[#B7F529] bg-[#B7F529] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#111311] transition-colors hover:bg-[#F1F0E8] disabled:opacity-60 clip-diagonal-btn cursor-pointer"
          >
            {loading ? "AUTHENTICATING..." : "AUTHENTICATE TERMINAL"}
          </button>
        </form>
      </div>
    </div>
  );
}
