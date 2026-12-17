"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { MembershipCard3D } from "@/components/brand/MembershipCard3D";
import {
  MagneticButton,
  SectionEyebrow,
  StaggerHeadline,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const EXPERIENCE_OPTIONS = [
  "NRX PC District",
  "Console District (PS5)",
  "Sim Racing",
  "Streamer Cabins",
  "Sleeping Pods & Lifestyle",
  "Community & Esports",
] as const;

export function AccessClient() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredExperience, setPreferredExperience] = useState<string>(
    EXPERIENCE_OPTIONS[0]
  );
  const [socialHandle, setSocialHandle] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedPass, setConfirmedPass] = useState<{
    passId: string;
    updated: boolean;
    savedAt: string;
  } | null>(null);

  useEffect(() => {
    const preselect = searchParams.get("zone");
    if (
      preselect &&
      EXPERIENCE_OPTIONS.includes(
        preselect as (typeof EXPERIENCE_OPTIONS)[number]
      )
    ) {
      setPreferredExperience(preselect);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (phone.replace(/[^\d]/g, "").length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          preferredExperience,
          socialHandle,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data?.error ||
            "Unable to save your registration at this moment. Please retry."
        );
      } else {
        setConfirmedPass({
          passId: data.passId,
          updated: Boolean(data.updated),
          savedAt: data.savedAt,
        });
      }
    } catch {
      setErrorMsg(
        "Network error while contacting the registration server. No submission was recorded."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#111311]">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-35" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[520px] w-[520px] rounded-full bg-[#6425E8]/18 blur-[160px]" />

      <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-12">
        <div className="max-w-4xl">
          <SectionEyebrow index="08" label="PRE-LAUNCH EARLY ACCESS" />
          <StaggerHeadline
            text="THE DISTRICT IS COMING."
            as="h1"
            highlightWords={["COMING."]}
            className="mt-5 text-4xl sm:text-6xl lg:text-7xl leading-[0.98]"
          />
          <p className="mt-4 text-sm sm:text-lg font-bold uppercase tracking-[0.2em] text-[#B7F529]">
            GET ON THE LIST. BE THERE BEFORE THE REST. YOUR DISTRICT IS ALMOST READY.
          </p>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#858B83]">
            Register below to join the Founding Access List for NRX.DISTRICT at Central Plaza, Somajiguda, Hyderabad. Founding registrants receive priority pre-launch invitations, hardware reveal briefings, and early booking windows.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
          {/* Left Interactive Registration Form */}
          <div className="border border-[#292D29] bg-[#141714] p-7 sm:p-10 lg:col-span-7">
            {confirmedPass ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2.5 border border-[#B7F529] bg-[#B7F529]/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#B7F529]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {confirmedPass.updated
                      ? "REGISTRATION RECORD UPDATED"
                      : "REGISTRATION VERIFIED & SAVED"}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-[#F1F0E8]">
                  YOU ARE ON THE FOUNDING LIST.
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-[#858B83]">
                  Your early-access registration for{" "}
                  <strong className="text-[#F1F0E8]">{preferredExperience}</strong>{" "}
                  has been recorded on the NRX.DISTRICT pre-launch server under Founding Pass ID{" "}
                  <strong className="font-mono text-[#B7F529]">
                    {confirmedPass.passId}
                  </strong>
                  .
                </p>

                <div className="grid gap-3 border border-[#292D29] bg-[#111311] p-5 sm:grid-cols-2 font-mono text-xs">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                      PASS IDENTIFIER
                    </div>
                    <div className="mt-1 font-bold text-[#B7F529]">
                      {confirmedPass.passId}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                      DESTINATION
                    </div>
                    <div className="mt-1 font-bold text-[#F1F0E8]">
                      SOMAJIGUDA · HYDERABAD
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setConfirmedPass(null)}
                    className="border border-[#292D29] px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#858B83] transition-colors hover:border-[#B7F529] hover:text-[#F1F0E8] cursor-pointer"
                  >
                    EDIT REGISTRATION DETAILS
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#292D29] pb-4">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                    FOUNDING ACCESS TERMINAL
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                    6,250 SQ. FT. · HYDERABAD
                  </span>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-[#B7F529] bg-[#111311] p-4 text-xs text-[#F1F0E8]"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F529]" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="nrx-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F1F0E8]"
                    >
                      FULL NAME *
                    </label>
                    <input
                      id="nrx-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Reddy"
                      className="mt-2 w-full border border-[#292D29] bg-[#111311] px-4 py-3.5 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nrx-email"
                      className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F1F0E8]"
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="nrx-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="player@domain.com"
                      className="mt-2 w-full border border-[#292D29] bg-[#111311] px-4 py-3.5 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="nrx-phone"
                      className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F1F0E8]"
                    >
                      PHONE NUMBER *
                    </label>
                    <input
                      id="nrx-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-2 w-full border border-[#292D29] bg-[#111311] px-4 py-3.5 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nrx-handle"
                      className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#858B83]"
                    >
                      SOCIAL / GAMER HANDLE (OPTIONAL)
                    </label>
                    <input
                      id="nrx-handle"
                      name="socialHandle"
                      type="text"
                      value={socialHandle}
                      onChange={(e) => setSocialHandle(e.target.value)}
                      placeholder="@yourhandle"
                      className="mt-2 w-full border border-[#292D29] bg-[#111311] px-4 py-3.5 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Interactive Preferred Gaming Experience Selector */}
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F1F0E8]">
                    PREFERRED GAMING EXPERIENCE *
                  </span>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {EXPERIENCE_OPTIONS.map((option) => {
                      const active = preferredExperience === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPreferredExperience(option)}
                          className={cn(
                            "flex items-center justify-between border px-4 py-3 text-left text-xs font-bold uppercase tracking-[0.14em] transition-all cursor-pointer",
                            active
                              ? "border-[#B7F529] bg-[#B7F529]/12 text-[#B7F529]"
                              : "border-[#292D29] bg-[#111311] text-[#858B83] hover:border-[#F1F0E8]/40 hover:text-[#F1F0E8]"
                          )}
                        >
                          <span>{option}</span>
                          <span
                            className={cn(
                              "h-2 w-2",
                              active ? "bg-[#B7F529]" : "bg-[#292D29]"
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3">
                  <MagneticButton
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                    className="w-full sm:w-auto"
                  >
                    <span>
                      {submitting
                        ? "VERIFYING & RECORDING..."
                        : "CONFIRM EARLY ACCESS"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>

          {/* Right Live Interactive 3D Membership Pass Preview & Venue Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#292D29] bg-[#141714] p-7 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                  LIVE DIGITAL MEMBERSHIP PREVIEW
                </span>
                <ShieldCheck className="h-4 w-4 text-[#B7F529]" />
              </div>

              <MembershipCard3D
                holderName={name || "FOUNDING PLAYER"}
                preferredZone={preferredExperience}
                handle={socialHandle}
                passId={confirmedPass?.passId || "NRX-HYD-PREVIEW"}
              />

              <p className="mt-5 text-xs leading-relaxed text-[#858B83]">
                Your interactive preview reflects the official NRX.DISTRICT digital and physical membership identity. Tilt the pass with your cursor.
              </p>
            </div>

            <div className="border border-[#292D29] bg-[#111311] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F529]" />
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F1F0E8]">
                    CENTRAL PLAZA, SOMAJIGUDA
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-[#858B83]">
                    HYDERABAD · TELANGANA · INDIA · 6,250 SQ. FT.
                  </div>
                  <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#858B83]">
                    OFFICIAL SOCIAL CHANNELS ANNOUNCING SOON
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
