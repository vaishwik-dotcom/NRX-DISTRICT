"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  Check,
} from "lucide-react";
import { MembershipCard3D } from "@/components/brand/MembershipCard3D";
import {
  MagneticButton,
  SectionEyebrow,
  StaggerHeadline,
} from "@/components/ui/MotionPrimitives";
import {
  ALLOWED_GAMING_EXPERIENCES,
  validateRegistrationInput,
  type GamingExperience,
} from "@/lib/registration";
import { trackConversionEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

function ZoneQueryPreselector({
  onSelect,
}: {
  onSelect: (zone: GamingExperience) => void;
}) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const preselect = searchParams.get("zone");
    if (
      preselect &&
      (ALLOWED_GAMING_EXPERIENCES as readonly string[]).includes(preselect)
    ) {
      onSelect(preselect as GamingExperience);
    }
  }, [searchParams, onSelect]);
  return null;
}

export function AccessClient() {
  const inFlightRef = useRef(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedExperiences, setSelectedExperiences] = useState<
    GamingExperience[]
  >([ALLOWED_GAMING_EXPERIENCES[0]]);
  const [socialHandle, setSocialHandle] = useState("");
  // Hidden bot honeypot field
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<string | null>(null);
  const [confirmedRegistration, setConfirmedRegistration] = useState<{
    registrationNumber: string;
    fullName: string;
    experiences: GamingExperience[];
    handle: string;
    createdAt: string;
  } | null>(null);

  const handlePreselectZone = useCallback((zone: GamingExperience) => {
    setSelectedExperiences([zone]);
  }, []);

  const toggleExperience = (option: GamingExperience) => {
    setErrorMsg(null);
    setErrorField(null);
    setSelectedExperiences((prev) => {
      if (prev.includes(option)) {
        return prev.filter((item) => item !== option);
      }
      const next = [...prev, option];
      return ALLOWED_GAMING_EXPERIENCES.filter((exp) => next.includes(exp));
    });
  };

  const formatCardZoneSummary = (experiences: GamingExperience[]): string => {
    if (experiences.length === 0) return "SELECT EXPERIENCE";
    if (experiences.length === 1) return experiences[0];
    return `${experiences[0]} +${experiences.length - 1}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inFlightRef.current || submitting) return;

    setErrorMsg(null);
    setErrorField(null);

    const clientCheck = validateRegistrationInput({
      fullName: name,
      email,
      phoneNumber: phone,
      preferredExperiences: selectedExperiences,
      socialHandle,
    });

    if (!clientCheck.valid) {
      setErrorMsg(
        clientCheck.error || "Please verify your registration details."
      );
      setErrorField(clientCheck.field || null);
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);

    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name,
          email,
          phoneNumber: phone,
          preferredExperiences: selectedExperiences,
          socialHandle,
          companyWebsite,
        }),
      });

      let data: {
        ok?: boolean;
        registrationNumber?: string;
        createdAt?: string;
        error?: string;
        field?: string;
      } = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok || !data.ok || !data.registrationNumber) {
        setErrorField(data.field || null);
        setErrorMsg(
          data.error ||
            "Unable to save your registration at this moment. Please try again."
        );
        return;
      }

      const snapshotName = name;
      const snapshotExperiences = [...selectedExperiences];
      const snapshotHandle = socialHandle;

      trackConversionEvent("founding_access_submit", {
        registration_id: data.registrationNumber,
        experience_count: snapshotExperiences.length,
        primary_experience: snapshotExperiences[0] || "NRX PC District",
      });

      // Clear form only AFTER successful server persistence
      setName("");
      setEmail("");
      setPhone("");
      setSocialHandle("");
      setSelectedExperiences([ALLOWED_GAMING_EXPERIENCES[0]]);

      setConfirmedRegistration({
        registrationNumber: data.registrationNumber,
        fullName: snapshotName,
        experiences: snapshotExperiences,
        handle: snapshotHandle,
        createdAt: data.createdAt || new Date().toISOString(),
      });
    } catch {
      setErrorMsg(
        "Network error while contacting the registration server. Your details remain intact — please try again."
      );
    } finally {
      setSubmitting(false);
      inFlightRef.current = false;
    }
  };

  const previewName = confirmedRegistration
    ? confirmedRegistration.fullName
    : name || "FOUNDING PLAYER";
  const previewZones = confirmedRegistration
    ? formatCardZoneSummary(confirmedRegistration.experiences)
    : formatCardZoneSummary(selectedExperiences);
  const previewHandle = confirmedRegistration
    ? confirmedRegistration.handle
    : socialHandle;
  const previewPassId = confirmedRegistration
    ? confirmedRegistration.registrationNumber
    : "NRX-FA-PREVIEW";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#111311]">
      <Suspense fallback={null}>
        <ZoneQueryPreselector onSelect={handlePreselectZone} />
      </Suspense>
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
            {confirmedRegistration ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2.5 border border-[#B7F529] bg-[#B7F529]/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#B7F529]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>FOUNDING ACCESS CONFIRMED</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-[#F1F0E8]">
                  FOUNDING ACCESS CONFIRMED
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-[#F1F0E8]">
                  Your registration has been successfully recorded.
                </p>

                <div className="grid gap-4 border border-[#B7F529]/45 bg-[#111311] p-5 sm:grid-cols-2 font-mono text-xs">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                      REGISTRATION ID
                    </div>
                    <div className="mt-1.5 text-lg font-extrabold tracking-[0.08em] text-[#B7F529]">
                      {confirmedRegistration.registrationNumber}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                      DESTINATION
                    </div>
                    <div className="mt-1.5 font-bold text-[#F1F0E8]">
                      SOMAJIGUDA · HYDERABAD
                    </div>
                  </div>
                  <div className="sm:col-span-2 border-t border-[#292D29] pt-3">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                      SELECTED EXPERIENCES
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {confirmedRegistration.experiences.map((exp) => (
                        <span
                          key={exp}
                          className="border border-[#292D29] bg-[#161A16] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F1F0E8]"
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#858B83]">
                  Welcome to the NRX founding community.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton href="/" variant="primary">
                    <span>RETURN TO THE DISTRICT</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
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

                {/* Hidden bot honeypot input */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="nrx-company-website">Website</label>
                  <input
                    id="nrx-company-website"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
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
                      name="fullName"
                      type="text"
                      required
                      disabled={submitting}
                      aria-invalid={errorField === "fullName"}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Reddy"
                      className={cn(
                        "mt-2 w-full border bg-[#111311] px-4 py-3.5 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none disabled:opacity-60",
                        errorField === "fullName"
                          ? "border-[#B7F529]"
                          : "border-[#292D29]"
                      )}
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
                      disabled={submitting}
                      aria-invalid={errorField === "email"}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="player@domain.com"
                      className={cn(
                        "mt-2 w-full border bg-[#111311] px-4 py-3.5 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none disabled:opacity-60",
                        errorField === "email"
                          ? "border-[#B7F529]"
                          : "border-[#292D29]"
                      )}
                    />
                  </div>
                </div>

                <div className="grid items-end gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="nrx-phone"
                      className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F1F0E8]"
                    >
                      PHONE NUMBER *
                    </label>
                    <input
                      id="nrx-phone"
                      name="phoneNumber"
                      type="tel"
                      required
                      disabled={submitting}
                      aria-invalid={errorField === "phoneNumber"}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className={cn(
                        "mt-2 w-full border bg-[#111311] px-4 py-3.5 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none disabled:opacity-60",
                        errorField === "phoneNumber"
                          ? "border-[#B7F529]"
                          : "border-[#292D29]"
                      )}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nrx-handle"
                      className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#858B83]"
                    >
                      SOCIAL HANDLE (OPTIONAL)
                    </label>
                    <input
                      id="nrx-handle"
                      name="socialHandle"
                      type="text"
                      disabled={submitting}
                      aria-invalid={errorField === "socialHandle"}
                      value={socialHandle}
                      onChange={(e) => setSocialHandle(e.target.value)}
                      placeholder="@yourhandle"
                      className="mt-2 w-full border border-[#292D29] bg-[#111311] px-4 py-3.5 text-sm text-[#F1F0E8] placeholder:text-[#858B83]/50 focus:border-[#B7F529] focus:outline-none disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Multi-Select Preferred Gaming Experiences */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F1F0E8]">
                      PREFERRED GAMING EXPERIENCE *{" "}
                      <span className="font-normal text-[#858B83]">
                        (SELECT ALL THAT APPLY)
                      </span>
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#B7F529]">
                      {selectedExperiences.length} SELECTED
                    </span>
                  </div>

                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {ALLOWED_GAMING_EXPERIENCES.map((option) => {
                      const active = selectedExperiences.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={submitting}
                          aria-pressed={active}
                          onClick={() => toggleExperience(option)}
                          className={cn(
                            "flex items-center justify-between border px-4 py-3 text-left text-xs font-bold uppercase tracking-[0.14em] transition-all cursor-pointer disabled:opacity-60",
                            active
                              ? "border-[#B7F529] bg-[#B7F529]/12 text-[#B7F529]"
                              : "border-[#292D29] bg-[#111311] text-[#858B83] hover:border-[#F1F0E8]/40 hover:text-[#F1F0E8]"
                          )}
                        >
                          <span>{option}</span>
                          <span
                            className={cn(
                              "flex h-4 w-4 shrink-0 items-center justify-center border",
                              active
                                ? "border-[#B7F529] bg-[#B7F529] text-[#111311]"
                                : "border-[#292D29] bg-transparent"
                            )}
                          >
                            {active && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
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
                holderName={previewName}
                preferredZone={previewZones}
                handle={previewHandle}
                passId={previewPassId}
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
