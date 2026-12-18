"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Download,
  RefreshCw,
  LogOut,
  Eye,
  X,
  ArrowUpDown,
  BarChart3,
  Users,
  Sparkles,
  CheckCircle2,
  PhoneCall,
  UserCheck,
  Globe,
} from "lucide-react";
import {
  ALLOWED_GAMING_EXPERIENCES,
  REGISTRATION_STATUSES,
  REGISTRATION_STATUS_LABELS,
  type FoundingAccessRecord,
  type RegistrationStatus,
} from "@/lib/registration";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const STATUS_BADGE_STYLES: Record<RegistrationStatus, string> = {
  new: "border-[#B7F529]/60 bg-[#B7F529]/12 text-[#B7F529]",
  contacted: "border-[#6425E8] bg-[#6425E8]/20 text-[#F1F0E8]",
  verified: "border-[#F1F0E8]/50 bg-[#F1F0E8]/10 text-[#F1F0E8]",
  converted: "border-[#B7F529] bg-[#B7F529] text-[#111311]",
  rejected: "border-[#292D29] bg-[#1A1D1A] text-[#858B83]",
};

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function getIsoWeekLabel(date: Date): string {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  );
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

export function FoundingAccessDashboard({
  initialRegistrations,
  adminEmail,
}: {
  initialRegistrations: FoundingAccessRecord[];
  adminEmail: string;
}) {
  const router = useRouter();
  const [records, setRecords] =
    useState<FoundingAccessRecord[]>(initialRegistrations);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [experienceFilter, setExperienceFilter] = useState<string>("all");
  const [sortDirection, setSortDirection] = useState<"desc" | "asc">("desc");
  const [selectedRecord, setSelectedRecord] =
    useState<FoundingAccessRecord | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"registrations" | "seo">(
    "registrations"
  );
  const [seoHealth, setSeoHealth] = useState<{
    score: number;
    canonicalOrigin: string;
    summary: {
      totalIndexablePages: number;
      coreRoutes: number;
      editorialArticles: number;
      criticalIssues: number;
      warnings: number;
      schemaGraphValid: boolean;
    };
    endpoints: {
      sitemapUrl: string;
      robotsUrl: string;
      llmsTxtUrl: string;
    };
    integrations: Record<string, boolean>;
    keywordMapping: {
      path: string;
      primaryKeyword: string;
      intent: string;
      titleLength: number;
      descriptionLength: number;
    }[];
  } | null>(null);
  const [loadingSeo, setLoadingSeo] = useState(false);

  const loadSeoHealth = async () => {
    setActiveTab("seo");
    if (seoHealth) return;
    setLoadingSeo(true);
    try {
      const res = await fetch("/api/seo/health", { cache: "no-store" });
      const data = await res.json();
      if (res.ok && data) {
        setSeoHealth(data);
      }
    } finally {
      setLoadingSeo(false);
    }
  };

  // Overview KPI counts across all registrations
  const overviewStats = useMemo(() => {
    const counts = {
      total: records.length,
      new: 0,
      contacted: 0,
      verified: 0,
      converted: 0,
      rejected: 0,
    };
    for (const r of records) {
      if (r.status in counts) {
        counts[r.status] += 1;
      }
    }
    return counts;
  }, [records]);

  // Filtered & sorted registrations for table & filtered CSV export
  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = records.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (
        experienceFilter !== "all" &&
        !(r.preferred_experiences || []).includes(experienceFilter)
      ) {
        return false;
      }
      if (q) {
        const matches =
          r.full_name.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.phone_number.toLowerCase().includes(q) ||
          r.registration_number.toLowerCase().includes(q) ||
          (r.social_handle && r.social_handle.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      const ta = new Date(a.created_at).getTime();
      const tb = new Date(b.created_at).getTime();
      return sortDirection === "desc" ? tb - ta : ta - tb;
    });
  }, [records, searchQuery, statusFilter, experienceFilter, sortDirection]);

  // Analytics computations
  const analytics = useMemo(() => {
    // 1. Experience category distribution
    const categoryCounts = ALLOWED_GAMING_EXPERIENCES.map((category) => {
      const count = records.filter((r) =>
        (r.preferred_experiences || []).includes(category)
      ).length;
      const pct =
        records.length > 0 ? Math.round((count / records.length) * 100) : 0;
      return { category, count, pct };
    });
    const maxCategoryCount = Math.max(
      1,
      ...categoryCounts.map((c) => c.count)
    );

    // 2. Registrations per day (last 14 days)
    const today = new Date();
    const dailySeries: { dateKey: string; label: string; count: number }[] = [];
    const dailyMap = new Map<string, number>();
    for (const r of records) {
      const key = r.created_at.slice(0, 10);
      dailyMap.set(key, (dailyMap.get(key) || 0) + 1);
    }
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      });
      dailySeries.push({
        dateKey: key,
        label,
        count: dailyMap.get(key) || 0,
      });
    }
    const maxDaily = Math.max(1, ...dailySeries.map((d) => d.count));

    // 3. Registrations per week (last 6 weeks)
    const weeklyMap = new Map<string, number>();
    for (const r of records) {
      const wk = getIsoWeekLabel(new Date(r.created_at));
      weeklyMap.set(wk, (weeklyMap.get(wk) || 0) + 1);
    }
    const weeklySeries: { week: string; count: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i * 7);
      const wk = getIsoWeekLabel(d);
      if (!weeklySeries.some((w) => w.week === wk)) {
        weeklySeries.push({ week: wk, count: weeklyMap.get(wk) || 0 });
      }
    }
    const maxWeekly = Math.max(1, ...weeklySeries.map((w) => w.count));

    // 4. Cumulative registrations over time (last 14 days running total)
    const fourteenDaysAgoKey = dailySeries[0]?.dateKey || "";
    let baselineBeforeWindow = 0;
    for (const r of records) {
      if (r.created_at.slice(0, 10) < fourteenDaysAgoKey) {
        baselineBeforeWindow += 1;
      }
    }
    let running = baselineBeforeWindow;
    const cumulativeSeries = dailySeries.map((d) => {
      running += d.count;
      return { label: d.label, total: running };
    });
    const maxCumulative = Math.max(1, ...cumulativeSeries.map((c) => c.total));

    return {
      categoryCounts,
      maxCategoryCount,
      dailySeries,
      maxDaily,
      weeklySeries,
      maxWeekly,
      cumulativeSeries,
      maxCumulative,
    };
  }, [records]);

  const handleRefresh = async () => {
    setRefreshing(true);
    setFeedbackBanner(null);
    try {
      const res = await fetch("/api/admin/registrations", {
        cache: "no-store",
      });
      const data = await res.json();
      if (res.ok && data.ok && Array.isArray(data.registrations)) {
        setRecords(data.registrations);
        setFeedbackBanner("Registry synchronized with Supabase.");
      }
    } finally {
      setRefreshing(false);
    }
  };

  const handleUpdateStatus = async (
    id: string,
    nextStatus: RegistrationStatus
  ) => {
    setUpdatingId(id);
    setFeedbackBanner(null);
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (res.ok && data.ok && data.registration) {
        const updated = data.registration as FoundingAccessRecord;
        setRecords((prev) =>
          prev.map((item) => (item.id === id ? updated : item))
        );
        if (selectedRecord?.id === id) {
          setSelectedRecord(updated);
        }
        setFeedbackBanner(
          `Updated ${updated.registration_number} → ${REGISTRATION_STATUS_LABELS[nextStatus].toUpperCase()}`
        );
      } else {
        setFeedbackBanner(data?.error || "Status update failed.");
      }
    } catch {
      setFeedbackBanner("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = (mode: "all" | "filtered") => {
    const params = new URLSearchParams({ format: "csv" });
    params.set("sort", sortDirection);
    if (mode === "filtered") {
      if (searchQuery.trim()) params.set("q", searchQuery.trim());
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (experienceFilter !== "all")
        params.set("experience", experienceFilter);
    }
    window.location.href = `/api/admin/registrations?${params.toString()}`;
  };

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.refresh();
  };

  return (
    <div className="relative min-h-screen bg-[#111311] pb-24 text-[#F1F0E8]">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-25" />

      {/* Admin Header Bar */}
      <section className="relative z-10 border-b border-[#292D29] bg-[#141714]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:px-12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
              <span className="h-2 w-2 bg-[#B7F529]" />
              <span>PRIVATE ADMIN TERMINAL · SUPABASE AUTH VERIFIED</span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-[#F1F0E8]">
              FOUNDING ACCESS REGISTRY
            </h1>
            <p className="mt-1 font-mono text-xs text-[#858B83]">
              AUTHENTICATED AS: <span className="text-[#F1F0E8]">{adminEmail}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-2 border border-[#292D29] bg-[#111311] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F1F0E8] transition-colors hover:border-[#B7F529] hover:text-[#B7F529] cursor-pointer"
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", refreshing && "animate-spin")}
              />
              <span>SYNC</span>
            </button>

            <button
              type="button"
              onClick={() => handleExportCsv("all")}
              className="inline-flex items-center gap-2 border border-[#292D29] bg-[#111311] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F1F0E8] transition-colors hover:border-[#B7F529] hover:text-[#B7F529] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#B7F529]" />
              <span>EXPORT ALL CSV ({records.length})</span>
            </button>

            <button
              type="button"
              onClick={() => handleExportCsv("filtered")}
              className="inline-flex items-center gap-2 border border-[#B7F529] bg-[#B7F529] px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#111311] transition-colors hover:bg-[#F1F0E8] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>EXPORT FILTERED CSV ({filteredRecords.length})</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 border border-[#292D29] bg-[#111311] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#858B83] transition-colors hover:border-[#F1F0E8] hover:text-[#F1F0E8] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>SIGN OUT</span>
            </button>
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto max-w-[1440px] space-y-10 px-6 pt-10 sm:px-10 lg:px-12">
        {/* Admin Workspace Switcher: Registrations vs SEO & Search Visibility */}
        <div className="flex flex-wrap items-center gap-3 border-b border-[#292D29] pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("registrations")}
            className={cn(
              "inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.18em] cursor-pointer",
              activeTab === "registrations"
                ? "border-[#B7F529] bg-[#B7F529] text-[#111311]"
                : "border-[#292D29] bg-[#141714] text-[#F1F0E8] hover:border-[#B7F529]"
            )}
          >
            <Users className="h-3.5 w-3.5" />
            <span>FOUNDING REGISTRATIONS ({records.length})</span>
          </button>
          <button
            type="button"
            onClick={loadSeoHealth}
            className={cn(
              "inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.18em] cursor-pointer",
              activeTab === "seo"
                ? "border-[#B7F529] bg-[#B7F529] text-[#111311]"
                : "border-[#292D29] bg-[#141714] text-[#F1F0E8] hover:border-[#B7F529]"
            )}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>SEO &amp; SEARCH VISIBILITY ENGINE</span>
          </button>
        </div>

        {activeTab === "seo" && (
          <section className="space-y-6">
            {loadingSeo || !seoHealth ? (
              <div className="border border-[#292D29] bg-[#141714] p-10 text-center font-mono text-xs uppercase tracking-[0.24em] text-[#858B83]">
                AUDITING CANONICAL ROUTES, SCHEMA GRAPH &amp; SEARCH ENDPOINTS...
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="border border-[#292D29] bg-[#141714] p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                      TECHNICAL SEO HEALTH SCORE
                    </div>
                    <div className="mt-2 text-3xl font-extrabold text-[#B7F529]">
                      {seoHealth.score} / 100
                    </div>
                  </div>
                  <div className="border border-[#292D29] bg-[#141714] p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                      INDEXABLE CANONICAL URLS
                    </div>
                    <div className="mt-2 text-3xl font-extrabold text-[#F1F0E8]">
                      {seoHealth.summary.totalIndexablePages}
                    </div>
                  </div>
                  <div className="border border-[#292D29] bg-[#141714] p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                      JSON-LD ENTITY GRAPH
                    </div>
                    <div className="mt-2 text-xl font-extrabold uppercase text-[#B7F529]">
                      {seoHealth.summary.schemaGraphValid ? "VALIDATED" : "CHECK"}
                    </div>
                  </div>
                  <div className="border border-[#292D29] bg-[#141714] p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                      ORGANIC CONVERSIONS RECORDED
                    </div>
                    <div className="mt-2 text-3xl font-extrabold text-[#F1F0E8]">
                      {records.length}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3 font-mono text-xs">
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#292D29] bg-[#141714] p-4 hover:border-[#B7F529]"
                  >
                    <div className="text-[10px] text-[#858B83]">XML SITEMAP</div>
                    <div className="mt-1 font-bold text-[#B7F529]">
                      {seoHealth.endpoints.sitemapUrl} →
                    </div>
                  </a>
                  <a
                    href="/robots.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#292D29] bg-[#141714] p-4 hover:border-[#B7F529]"
                  >
                    <div className="text-[10px] text-[#858B83]">ROBOTS DIRECTIVES</div>
                    <div className="mt-1 font-bold text-[#B7F529]">
                      {seoHealth.endpoints.robotsUrl} →
                    </div>
                  </a>
                  <a
                    href="/llms.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#292D29] bg-[#141714] p-4 hover:border-[#B7F529]"
                  >
                    <div className="text-[10px] text-[#858B83]">GEO / AI SEARCH MANIFEST</div>
                    <div className="mt-1 font-bold text-[#B7F529]">
                      {seoHealth.endpoints.llmsTxtUrl} →
                    </div>
                  </a>
                </div>

                <div className="overflow-x-auto border border-[#292D29] bg-[#141714]">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#292D29] bg-[#111311] font-mono text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                        <th className="px-5 py-3.5">CANONICAL ROUTE</th>
                        <th className="px-5 py-3.5">PRIMARY TARGET KEYWORD</th>
                        <th className="px-5 py-3.5">INTENT</th>
                        <th className="px-5 py-3.5">TITLE CHARS</th>
                        <th className="px-5 py-3.5">DESC CHARS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#292D29] font-mono">
                      {seoHealth.keywordMapping.map((row) => (
                        <tr key={row.path} className="hover:bg-[#191D19]">
                          <td className="px-5 py-3 font-bold text-[#B7F529]">
                            {row.path}
                          </td>
                          <td className="px-5 py-3 text-[#F1F0E8]">
                            {row.primaryKeyword}
                          </td>
                          <td className="px-5 py-3 text-[#858B83]">
                            {row.intent}
                          </td>
                          <td className="px-5 py-3 text-[#F1F0E8]">
                            {row.titleLength}
                          </td>
                          <td className="px-5 py-3 text-[#F1F0E8]">
                            {row.descriptionLength}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        )}
        {feedbackBanner && (
          <div className="flex items-center justify-between border border-[#B7F529]/50 bg-[#151915] px-5 py-3 font-mono text-xs text-[#B7F529]">
            <span>{feedbackBanner}</span>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setFeedbackBanner(null)}
              className="text-[#858B83] hover:text-[#F1F0E8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* 1. OVERVIEW KPI CARDS */}
        <section aria-label="Registration Overview">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                label: "TOTAL REGISTRATIONS",
                value: overviewStats.total,
                icon: Users,
                accent: "text-[#F1F0E8]",
              },
              {
                label: "NEW REGISTRATIONS",
                value: overviewStats.new,
                icon: Sparkles,
                accent: "text-[#B7F529]",
              },
              {
                label: "VERIFIED REGISTRATIONS",
                value: overviewStats.verified,
                icon: CheckCircle2,
                accent: "text-[#F1F0E8]",
              },
              {
                label: "CONTACTED REGISTRATIONS",
                value: overviewStats.contacted,
                icon: PhoneCall,
                accent: "text-[#6425E8]",
              },
              {
                label: "CONVERTED MEMBERS",
                value: overviewStats.converted,
                icon: UserCheck,
                accent: "text-[#B7F529]",
              },
            ].map((card) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={card.label}
                  className="border border-[#292D29] bg-[#141714] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#858B83]">
                      {card.label}
                    </span>
                    <CardIcon className={cn("h-4 w-4", card.accent)} />
                  </div>
                  <div
                    className={cn(
                      "mt-3 text-3xl font-extrabold tracking-tight",
                      card.accent
                    )}
                  >
                    {card.value}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. ANALYTICS SUITE */}
        <section
          aria-label="Registration Analytics"
          className="grid gap-6 lg:grid-cols-12"
        >
          {/* Experience Category Distribution */}
          <div className="border border-[#292D29] bg-[#141714] p-6 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#292D29] pb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#B7F529]">
                PREFERRED EXPERIENCE DISTRIBUTION
              </span>
              <BarChart3 className="h-4 w-4 text-[#B7F529]" />
            </div>
            <div className="mt-5 space-y-4">
              {analytics.categoryCounts.map((item) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase tracking-[0.08em] text-[#F1F0E8]">
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#858B83]">
                      <strong className="text-[#B7F529]">{item.count}</strong> (
                      {item.pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full bg-[#111311]">
                    <div
                      className="h-full bg-[#B7F529] transition-all duration-500"
                      style={{
                        width: `${Math.max(
                          item.count > 0 ? 4 : 0,
                          (item.count / analytics.maxCategoryCount) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily, Weekly & Cumulative Over Time Charts */}
          <div className="grid gap-6 lg:col-span-7">
            {/* Registrations Per Day (14-Day Window) */}
            <div className="border border-[#292D29] bg-[#141714] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292D29] pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#B7F529]">
                  REGISTRATIONS PER DAY (LAST 14 DAYS)
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                  DAILY VELOCITY
                </span>
              </div>
              <div className="mt-5 grid h-32 grid-cols-14 items-end gap-1.5">
                {analytics.dailySeries.map((day) => {
                  const heightPct =
                    day.count > 0
                      ? Math.max(12, (day.count / analytics.maxDaily) * 100)
                      : 3;
                  return (
                    <div
                      key={day.dateKey}
                      title={`${day.label}: ${day.count} registrations`}
                      className="flex h-full flex-col items-center justify-end gap-1"
                    >
                      <span className="font-mono text-[9px] text-[#858B83]">
                        {day.count > 0 ? day.count : ""}
                      </span>
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={cn(
                          "w-full transition-all",
                          day.count > 0 ? "bg-[#B7F529]" : "bg-[#292D29]/60"
                        )}
                      />
                      <span className="truncate font-mono text-[8px] text-[#858B83]">
                        {day.label.split(" ")[0]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Split: Weekly Registrations & Cumulative Growth Over Time */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="border border-[#292D29] bg-[#141714] p-6">
                <div className="border-b border-[#292D29] pb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F1F0E8]">
                  REGISTRATIONS PER WEEK
                </div>
                <div className="mt-4 space-y-2.5">
                  {analytics.weeklySeries.map((w) => (
                    <div
                      key={w.week}
                      className="flex items-center justify-between gap-3 font-mono text-xs"
                    >
                      <span className="text-[#858B83]">{w.week}</span>
                      <div className="h-2 flex-1 bg-[#111311]">
                        <div
                          className="h-full bg-[#6425E8]"
                          style={{
                            width: `${
                              w.count > 0
                                ? Math.max(8, (w.count / analytics.maxWeekly) * 100)
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                      <span className="w-6 text-right font-bold text-[#F1F0E8]">
                        {w.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#292D29] bg-[#141714] p-6">
                <div className="border-b border-[#292D29] pb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#F1F0E8]">
                  TOTAL REGISTRATIONS OVER TIME
                </div>
                <div className="mt-4 flex h-28 items-end gap-1">
                  {analytics.cumulativeSeries.map((pt, idx) => (
                    <div
                      key={`${pt.label}-${idx}`}
                      title={`${pt.label}: ${pt.total} cumulative`}
                      className="flex h-full flex-1 flex-col justify-end"
                    >
                      <div
                        style={{
                          height: `${Math.max(
                            6,
                            (pt.total / analytics.maxCumulative) * 100
                          )}%`,
                        }}
                        className="w-full border-t-2 border-[#B7F529] bg-[#B7F529]/15"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex justify-between font-mono text-[10px] text-[#858B83]">
                  <span>{analytics.cumulativeSeries[0]?.label}</span>
                  <span className="font-bold text-[#B7F529]">
                    TOTAL: {overviewStats.total}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SEARCH, FILTER & SORT CONTROLS */}
        <section className="border border-[#292D29] bg-[#141714] p-5 sm:p-6">
          <div className="grid gap-4 md:grid-cols-12">
            {/* Search Box */}
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#858B83]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, phone, or NRX-FA-00001..."
                aria-label="Search registrations"
                className="w-full border border-[#292D29] bg-[#111311] py-2.5 pl-10 pr-4 text-xs text-[#F1F0E8] placeholder:text-[#858B83]/60 focus:border-[#B7F529] focus:outline-none"
              />
            </div>

            {/* Filter by Gaming Experience */}
            <div className="md:col-span-3">
              <select
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                aria-label="Filter by gaming experience"
                className="w-full border border-[#292D29] bg-[#111311] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#F1F0E8] focus:border-[#B7F529] focus:outline-none"
              >
                <option value="all">ALL EXPERIENCES</option>
                {ALLOWED_GAMING_EXPERIENCES.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter by Status */}
            <div className="md:col-span-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by registration status"
                className="w-full border border-[#292D29] bg-[#111311] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#F1F0E8] focus:border-[#B7F529] focus:outline-none"
              >
                <option value="all">ALL STATUSES</option>
                {REGISTRATION_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {REGISTRATION_STATUS_LABELS[st].toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort by Date */}
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() =>
                  setSortDirection((prev) => (prev === "desc" ? "asc" : "desc"))
                }
                className="flex w-full items-center justify-center gap-2 border border-[#292D29] bg-[#111311] px-3.5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F1F0E8] hover:border-[#B7F529] cursor-pointer"
              >
                <ArrowUpDown className="h-3.5 w-3.5 text-[#B7F529]" />
                <span>{sortDirection === "desc" ? "NEWEST" : "OLDEST"}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 4. REGISTRATIONS MANAGEMENT TABLE */}
        <section className="overflow-hidden border border-[#292D29] bg-[#141714]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#292D29] bg-[#111311] font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#858B83]">
                  <th className="px-5 py-4">REG ID</th>
                  <th className="px-5 py-4">REGISTRANT</th>
                  <th className="px-5 py-4">CONTACT</th>
                  <th className="px-5 py-4">EXPERIENCES</th>
                  <th className="px-5 py-4">REGISTERED</th>
                  <th className="px-5 py-4">STATUS</th>
                  <th className="px-5 py-4 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#292D29]">
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center font-mono text-xs uppercase tracking-[0.2em] text-[#858B83]"
                    >
                      NO MATCHING FOUNDING ACCESS REGISTRATIONS FOUND.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-[#191D19]"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-mono font-extrabold text-[#B7F529]">
                        {row.registration_number}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-bold uppercase tracking-[0.04em] text-[#F1F0E8]">
                          {row.full_name}
                        </div>
                        {row.social_handle && (
                          <div className="mt-0.5 font-mono text-[11px] text-[#858B83]">
                            {row.social_handle}
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-4 font-mono text-[11px]">
                        <div className="text-[#F1F0E8]">{row.email}</div>
                        <div className="mt-0.5 text-[#858B83]">
                          {row.phone_number}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex max-w-xs flex-wrap gap-1">
                          {(row.preferred_experiences || []).map((exp) => (
                            <span
                              key={exp}
                              className="border border-[#292D29] bg-[#111311] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#F1F0E8]"
                            >
                              {exp}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-[11px] text-[#858B83]">
                        {formatDateTime(row.created_at)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <select
                          aria-label={`Update status for ${row.registration_number}`}
                          value={row.status}
                          disabled={updatingId === row.id}
                          onChange={(e) =>
                            handleUpdateStatus(
                              row.id,
                              e.target.value as RegistrationStatus
                            )
                          }
                          className={cn(
                            "border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] focus:outline-none cursor-pointer",
                            STATUS_BADGE_STYLES[row.status]
                          )}
                        >
                          {REGISTRATION_STATUSES.map((st) => (
                            <option
                              key={st}
                              value={st}
                              className="bg-[#111311] text-[#F1F0E8]"
                            >
                              {REGISTRATION_STATUS_LABELS[st].toUpperCase()}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedRecord(row)}
                          className="inline-flex items-center gap-1.5 border border-[#292D29] bg-[#111311] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F1F0E8] hover:border-[#B7F529] hover:text-[#B7F529] cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>DETAILS</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* 5. INDIVIDUAL REGISTRATION DETAIL MODAL */}
      {selectedRecord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Registration Details ${selectedRecord.registration_number}`}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl border border-[#292D29] bg-[#141714] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#292D29] pb-4">
              <div>
                <div className="font-mono text-xs font-extrabold uppercase tracking-[0.24em] text-[#B7F529]">
                  {selectedRecord.registration_number}
                </div>
                <h2 className="mt-1 text-2xl font-extrabold uppercase text-[#F1F0E8]">
                  {selectedRecord.full_name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                aria-label="Close registration details"
                className="border border-[#292D29] bg-[#111311] p-2 text-[#858B83] hover:border-[#B7F529] hover:text-[#F1F0E8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 font-mono text-xs">
              <div className="sm:col-span-2 border border-[#292D29] bg-[#111311] p-3.5">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                  EMAIL ADDRESS
                </div>
                <div className="mt-1 truncate text-[#F1F0E8]" title={selectedRecord.email}>
                  {selectedRecord.email}
                </div>
              </div>
              <div className="border border-[#292D29] bg-[#111311] p-3.5">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                  PHONE NUMBER
                </div>
                <div className="mt-1 text-[#F1F0E8]">
                  {selectedRecord.phone_number}
                </div>
              </div>
              <div className="border border-[#292D29] bg-[#111311] p-3.5">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                  SOCIAL / GAMER HANDLE
                </div>
                <div className="mt-1 text-[#F1F0E8]">
                  {selectedRecord.social_handle || "—"}
                </div>
              </div>
              <div className="border border-[#292D29] bg-[#111311] p-3.5">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                  RECORDED AT
                </div>
                <div className="mt-1 text-[#F1F0E8]">
                  {formatDateTime(selectedRecord.created_at)}
                </div>
              </div>
            </div>

            <div className="mt-4 border border-[#292D29] bg-[#111311] p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858B83]">
                PREFERRED GAMING EXPERIENCES
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {(selectedRecord.preferred_experiences || []).map((exp) => (
                  <span
                    key={exp}
                    className="border border-[#B7F529]/50 bg-[#B7F529]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#B7F529]"
                  >
                    {exp}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-[#292D29] pt-5">
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#858B83]">
                  UPDATE REGISTRATION STATUS
                </div>
                {feedbackBanner && (
                  <span className="font-mono text-[10px] font-bold text-[#B7F529]">
                    {feedbackBanner}
                  </span>
                )}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {REGISTRATION_STATUSES.map((st) => {
                  const active = selectedRecord.status === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      disabled={updatingId === selectedRecord.id}
                      onClick={() =>
                        handleUpdateStatus(selectedRecord.id, st)
                      }
                      className={cn(
                        "border px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] transition-all cursor-pointer",
                        active
                          ? "border-[#B7F529] bg-[#B7F529] text-[#111311]"
                          : "border-[#292D29] bg-[#111311] text-[#858B83] hover:border-[#F1F0E8] hover:text-[#F1F0E8]"
                      )}
                    >
                      {REGISTRATION_STATUS_LABELS[st]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#292D29] pt-4 font-mono text-[10px] text-[#858B83]">
              <span>UUID: {selectedRecord.id}</span>
              <span>UPDATED: {formatDateTime(selectedRecord.updated_at)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
