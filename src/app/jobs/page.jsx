"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  Magnifier,
  MapPin,
  Briefcase,
  Sliders,
  Xmark,
  Clock,
  Bookmark,
  ArrowRight,
  CircleCheck,
  ChevronLeft,
  ChevronRight,
} from "@gravity-ui/icons";
import { motion, AnimatePresence } from "framer-motion";
import { FEATURED_JOBS } from "@/lib/careerFlowData";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCardLift,
} from "@/components/motion/MotionPrimitives";
import { StatusBadge } from "@/components/shared/StatusBadge";

const QUICK_PILLS = [
  "All Roles",
  "Remote Only",
  "Hybrid",
  "Full-time",
  "Engineering",
  "Design",
  "AI & Data",
  "Fintech",
];

const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Remote",
  "Internship",
];
const EXPERIENCE_LEVELS = [
  "Entry / Junior",
  "Mid-Level",
  "Senior",
  "Staff / Lead",
];
const CATEGORIES = [
  "Engineering",
  "Design",
  "AI & Data",
  "Fintech",
  "Infrastructure",
  "Developer Tools",
];

// Expand featured jobs with 2 extra roles for a fuller directory grid
const ALL_BROWSE_JOBS = [
  ...FEATURED_JOBS,
  {
    id: "job-07",
    title: "Staff Security & Cloud Engineer",
    company: "VaultGuard Systems",
    companyInitials: "VG",
    accentColor: "#14B8A6",
    summary:
      "Design zero-trust identity architecture, automated threat detection, and SOC2/ISO compliance tooling.",
    location: "Toronto, Canada",
    workMode: "Remote",
    jobType: "Full-time",
    category: "Infrastructure",
    salary: "$175K – $215K/yr",
    postedAt: "3d ago",
    tags: ["Zero Trust", "Go", "AWS IAM"],
  },
  {
    id: "job-08",
    title: "Senior Design Systems Engineer",
    company: "Kinetix UI",
    companyInitials: "KU",
    accentColor: "#A855F7",
    summary:
      "Build accessible, motion-first React component primitives used by 80,000+ frontend developers worldwide.",
    location: "Remote, Global",
    workMode: "Remote",
    jobType: "Full-time",
    category: "Design",
    salary: "$155K – $190K/yr",
    postedAt: "4d ago",
    tags: ["React", "Tailwind", "A11y"],
  },
];

export default function BrowseJobsPage() {
  const [activePill, setActivePill] = useState("All Roles");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [savedIds, setSavedIds] = useState(["job-02"]);

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const FilterPanelContent = () => (
    <div className="space-y-6">
      {/* Job Type */}
      <div>
        <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
          Job Type
        </h3>
        <div className="mt-3 space-y-2">
          {JOB_TYPES.map((type, idx) => (
            <label
              key={type}
              className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1 text-sm text-zinc-400 transition hover:bg-white/[0.04] hover:text-zinc-200"
            >
              <span className="inline-flex items-center gap-2.5">
                <input
                  type="checkbox"
                  defaultChecked={idx === 0 || idx === 3}
                  className="h-4 w-4 rounded border-white/15 bg-white/5 accent-indigo-500"
                />
                <span>{type}</span>
              </span>
              <span className="text-xs text-zinc-600 tabular-nums">
                {18 - idx * 3}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-[1px] bg-white/[0.07]" />

      {/* Experience Level */}
      <div>
        <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
          Experience Level
        </h3>
        <div className="mt-3 space-y-2">
          {EXPERIENCE_LEVELS.map((level, idx) => (
            <label
              key={level}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1 text-sm text-zinc-400 transition hover:bg-white/[0.04] hover:text-zinc-200"
            >
              <input
                type="checkbox"
                defaultChecked={idx === 2}
                className="h-4 w-4 rounded border-white/15 bg-white/5 accent-indigo-500"
              />
              <span>{level}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-[1px] bg-white/[0.07]" />

      {/* Minimum Salary Range Visual */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
            Minimum Salary
          </h3>
          <span className="text-xs font-semibold text-indigo-400 tabular-nums">
            $120K+/yr
          </span>
        </div>
        <input
          type="range"
          min={50}
          max={250}
          defaultValue={120}
          className="mt-3 w-full cursor-pointer accent-indigo-500"
        />
        <div className="mt-1 flex justify-between text-[11px] text-zinc-500 tabular-nums">
          <span>$50K</span>
          <span>$150K</span>
          <span>$250K+</span>
        </div>
      </div>

      <div className="h-[1px] bg-white/[0.07]" />

      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
          Department
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat, idx) => (
            <button
              key={cat}
              type="button"
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                idx < 2
                  ? "border-indigo-500/40 bg-indigo-500/15 text-indigo-300"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <Button
        type="button"
        className="h-10 w-full rounded-xl border border-white/10 bg-white/[0.04] text-xs font-semibold text-zinc-300 transition hover:bg-white/[0.08] hover:text-white"
      >
        Reset All Filters
      </Button>
    </div>
  );

  return (
    <div className="relative -mt-[84px] min-h-screen bg-[#07070A] pt-32 pb-24 text-white">
      {/* Top Ambient Aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =================================================================
            PAGE HEADER & GLASS SEARCH BAR
        ================================================================== */}
        <FadeInUp>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>1,482 verified roles updated today</span>
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Explore Open Roles
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-zinc-400">Sort by:</span>
              <select className="h-10 rounded-xl border border-white/10 bg-[#11121A] px-3.5 text-xs font-medium text-zinc-200 focus:border-indigo-500 focus:outline-none">
                <option>Most Recent</option>
                <option>Highest Salary</option>
                <option>Best Match</option>
              </select>
            </div>
          </div>

          {/* Search Input Strip */}
          <div className="mt-7 rounded-2xl border border-white/[0.12] bg-[#101119]/80 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
            <div className="flex flex-col gap-2 md:flex-row md:items-center">
              <div className="flex flex-1 items-center gap-3 px-3.5 py-2">
                <Magnifier className="h-4 w-4 shrink-0 text-indigo-400" />
                <input
                  type="text"
                  placeholder="Search by job title, tech stack, or company..."
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                />
              </div>

              <div className="hidden h-7 w-[1px] bg-white/10 md:block" />

              <div className="flex flex-1 items-center gap-3 border-t border-white/[0.06] px-3.5 py-2 md:border-t-0">
                <MapPin className="h-4 w-4 shrink-0 text-indigo-400" />
                <input
                  type="text"
                  placeholder="City, Country, or Remote"
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="h-11 flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-xs font-semibold text-white lg:hidden"
                >
                  <Sliders className="mr-1.5 h-4 w-4" />
                  Filters
                </Button>
                <Button
                  type="button"
                  className="h-11 flex-1 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-6 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] md:flex-none"
                >
                  Search Roles
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Filter Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {QUICK_PILLS.map((pill) => {
              const active = activePill === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setActivePill(pill)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "border-indigo-400/50 bg-indigo-500/20 text-white shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                      : "border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>
        </FadeInUp>

        {/* =================================================================
            MAIN 2-COLUMN DISCOVERY LAYOUT (SIDEBAR + JOB CARDS)
        ================================================================== */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 rounded-2xl border border-white/[0.09] bg-[#0F1017]/80 p-6 backdrop-blur-2xl">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  Filter Results
                </span>
                <Sliders className="h-4 w-4 text-indigo-400" />
              </div>
              <FilterPanelContent />
            </div>
          </aside>

          {/* Job Cards Feed */}
          <div className="lg:col-span-9">
            <StaggerContainer className="space-y-4">
              {ALL_BROWSE_JOBS.map((job) => {
                const isSaved = savedIds.includes(job.id);
                return (
                  <StaggerItem key={job.id}>
                    <HoverCardLift className="group rounded-2xl border border-white/[0.08] bg-[#101118]/85 p-6 backdrop-blur-xl transition-all hover:border-indigo-500/45 hover:bg-[#141620]">
                      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                        {/* Left Company + Role Info */}
                        <div className="flex items-start gap-4">
                          <span
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-inner"
                            style={{
                              backgroundColor: `${job.accentColor}26`,
                              border: `1px solid ${job.accentColor}55`,
                            }}
                          >
                            {job.companyInitials}
                          </span>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300">
                                {job.company}
                                <CircleCheck className="h-3.5 w-3.5 text-indigo-400" />
                              </span>
                              <span className="text-zinc-600">•</span>
                              <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                                <Clock className="h-3 w-3" />
                                {job.postedAt}
                              </span>
                            </div>

                            <Link
                              href={`/jobs/${job.id}`}
                              className="mt-1 block text-lg font-semibold tracking-tight text-white transition group-hover:text-indigo-300 sm:text-xl"
                            >
                              {job.title}
                            </Link>

                            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
                              {job.summary}
                            </p>

                            {/* Metadata & Skill Pills */}
                            <div className="mt-4 flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300">
                                <MapPin className="h-3 w-3 text-indigo-400" />
                                {job.location}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300">
                                <Briefcase className="h-3 w-3 text-indigo-400" />
                                {job.workMode} · {job.jobType}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300 tabular-nums">
                                {job.salary}
                              </span>

                              {job.tags?.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-lg border border-white/[0.06] bg-[#181A24] px-2.5 py-1 text-[11px] font-medium text-zinc-400"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right Actions */}
                        <div className="flex shrink-0 items-center justify-between gap-2.5 border-t border-white/[0.06] pt-4 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                          <div className="flex items-center gap-2">
                            <StatusBadge status="Active" size="xs" />
                            <button
                              type="button"
                              onClick={() => toggleSave(job.id)}
                              aria-label="Save Job"
                              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                                isSaved
                                  ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-300"
                                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
                              }`}
                            >
                              <Bookmark className="h-4 w-4" />
                            </button>
                          </div>

                          <Button
                            as={Link}
                            href={`/jobs/${job.id}`}
                            className="h-10 rounded-xl bg-white px-4 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                          >
                            <span>View & Apply</span>
                            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </HoverCardLift>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Pagination Bar */}
            <div className="mt-10 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0F1017]/80 px-5 py-3.5 backdrop-blur-xl">
              <span className="text-xs text-zinc-400">
                Showing <span className="font-semibold text-white">1–8</span> of{" "}
                <span className="font-semibold text-white">1,482</span> roles
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous Page"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {[1, 2, 3, "...", 18].map((page, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`flex h-8 min-w-[32px] items-center justify-center rounded-lg px-2 text-xs font-semibold transition ${
                      page === 1
                        ? "bg-indigo-500 text-white"
                        : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Next Page"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm lg:hidden">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="h-full w-80 overflow-y-auto border-l border-white/10 bg-[#0D0E14] p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-base font-bold text-white">Filters</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="rounded-lg border border-white/10 p-1.5 text-zinc-400"
                >
                  <Xmark className="h-4 w-4" />
                </button>
              </div>
              <FilterPanelContent />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
