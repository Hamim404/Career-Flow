"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Magnifier,
  MapPin,
  Briefcase,
  Bookmark,
  ArrowRight,
  Clock,
  CircleCheck,
} from "@gravity-ui/icons";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCardLift,
} from "@/components/motion/MotionPrimitives";

const FILTER_TABS = [
  "All",
  "Remote",
  "Hybrid",
  "On-site",
  "Engineering",
  "Design",
  "AI & Data",
];

const ACCENT_PALETTE = [
  "#6366F1", // Indigo
  "#8B5CF6", // Violet
  "#10B981", // Emerald
  "#F59E0B", // Amber
  "#EC4899", // Pink
  "#06B6D4", // Cyan
];

function getAccentColor(seed = "") {
  const str = String(seed);
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return ACCENT_PALETTE[Math.abs(hash) % ACCENT_PALETTE.length];
}

function getInitials(name = "CO") {
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "CO";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function formatCompensation(job) {
  if (job.salary) return job.salary;
  const currency = job.currency || "$";
  const freq = job.frequency ? ` / ${job.frequency}` : "";
  if (job.minSalary && job.maxSalary) {
    return `${currency}${Number(job.minSalary).toLocaleString()} – ${currency}${Number(job.maxSalary).toLocaleString()}${freq}`;
  }
  if (job.minSalary) {
    return `From ${currency}${Number(job.minSalary).toLocaleString()}${freq}`;
  }
  if (job.maxSalary) {
    return `Up to ${currency}${Number(job.maxSalary).toLocaleString()}${freq}`;
  }
  return "Competitive";
}

function formatPostedDate(value) {
  if (!value) return "Recently posted";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  const diffDays = Math.floor((Date.now() - date.getTime()) / 86400000);
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "1d ago";
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function SeekerBrowseJobsView({
  jobs = [],
  appliedJobIds = [],
}) {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [savedIds, setSavedIds] = useState([]);

  const appliedSet = useMemo(
    () => new Set(appliedJobIds.map((id) => String(id))),
    [appliedJobIds],
  );

  // Normalize MongoDB job objects so UI fields never break
  const normalizedJobs = useMemo(
    () =>
      (Array.isArray(jobs) ? jobs : []).map((job) => {
        const id = String(job._id ?? job.id ?? "");
        const company = job.companyName || job.company || "Company";
        const workMode =
          job.workMode || (job.isRemote ? "Remote" : "On-site");

        return {
          ...job,
          id,
          title: job.title || "Untitled Role",
          company,
          companyInitials: job.companyInitials || getInitials(company),
          accentColor: job.accentColor || getAccentColor(company),
          location: job.location || "Flexible",
          workMode,
          category: job.category || "General",
          salary: formatCompensation(job),
          postedAt: formatPostedDate(job.createdAt || job.postedAt),
          isClosed: String(job.status || "active").toLowerCase() === "closed",
        };
      }),
    [jobs],
  );

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filtered = normalizedJobs.filter((job) => {
    const matchesTab =
      activeTab === "All" ||
      job.workMode.toLowerCase() === activeTab.toLowerCase() ||
      job.category.toLowerCase() === activeTab.toLowerCase();

    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q) ||
      job.category.toLowerCase().includes(q);

    return matchesTab && matchesQuery;
  });

  return (
    <div className="space-y-6 pb-16">
      <FadeInUp>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Discover Curated Roles
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Browse verified openings and submit 1-click applications using
              your CareerFlow profile.
            </p>
          </div>
          <span className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-400 tabular-nums">
            Showing {filtered.length} of {normalizedJobs.length} roles
          </span>
        </div>

        {/* Search & Filter Strip */}
        <div className="mt-6 flex flex-col gap-3 lg:flex-row">
          <div className="flex h-11 flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-[#101119]/90 px-4 backdrop-blur-xl focus-within:border-indigo-500/60">
            <Magnifier className="h-4 w-4 shrink-0 text-indigo-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search role title, company, or location..."
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  activeTab === tab
                    ? "border-indigo-400/50 bg-indigo-500/20 text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#0F1017]/80 p-10 text-center">
          <p className="text-sm font-semibold text-white">
            No matching roles found
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Try clearing your search filter or switching to another category tab.
          </p>
          {(query || activeTab !== "All") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTab("All");
              }}
              className="mt-4 inline-flex h-9 items-center rounded-xl border border-white/10 bg-white/[0.05] px-4 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.1]"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        /* Job Cards */
        <StaggerContainer className="space-y-4">
          {filtered.map((job) => {
            const isSaved = savedIds.includes(job.id);
            const hasApplied = appliedSet.has(job.id);

            return (
              <StaggerItem key={job.id}>
                <HoverCardLift className="group flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-[#0F1017]/85 p-6 backdrop-blur-xl transition hover:border-indigo-500/45 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white"
                      style={{
                        backgroundColor: `${job.accentColor}26`,
                        border: `1px solid ${job.accentColor}55`,
                      }}
                    >
                      {job.companyInitials}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                        <span className="inline-flex items-center gap-1 font-medium text-zinc-200">
                          {job.company}
                          <CircleCheck className="h-3.5 w-3.5 text-indigo-400" />
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 text-zinc-500">
                          <Clock className="h-3 w-3" />
                          {job.postedAt}
                        </span>
                        {job.category && (
                          <>
                            <span>•</span>
                            <span className="text-zinc-500">{job.category}</span>
                          </>
                        )}
                      </div>

                      <Link
                        href={`/jobs/${job.id}`}
                        className="mt-1 block text-lg font-bold text-white transition group-hover:text-indigo-300"
                      >
                        {job.title}
                      </Link>

                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-zinc-300">
                          <MapPin className="h-3 w-3 text-indigo-400" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-zinc-300">
                          <Briefcase className="h-3 w-3 text-indigo-400" />
                          {job.workMode}
                        </span>
                        <span className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-semibold text-emerald-300 tabular-nums">
                          {job.salary}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleSave(job.id)}
                      aria-label="Toggle Save"
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                        isSaved
                          ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-300"
                          : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                      }`}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>

                    {hasApplied ? (
                      <Link
                        href="/dashboard/seeker/applications"
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                      >
                        <CircleCheck className="h-3.5 w-3.5" />
                        <span>Applied</span>
                      </Link>
                    ) : job.isClosed ? (
                      <span className="inline-flex h-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-4 text-xs font-semibold text-zinc-500">
                        Closed
                      </span>
                    ) : (
                      <Link
                        href={`/jobs/${job.id}/apply`}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-4 text-xs font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] transition hover:brightness-110"
                      >
                        <span>Quick Apply</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </HoverCardLift>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      )}
    </div>
  );
}