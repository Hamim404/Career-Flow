"use client";

import { useMemo, useState } from "react";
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
} from "@gravity-ui/icons";
import { motion, AnimatePresence } from "framer-motion";
import { FadeInUp, HoverCardLift } from "@/components/motion/MotionPrimitives";
import { StatusBadge } from "@/components/shared/StatusBadge";

/* ----------------------------- helpers ----------------------------- */

const normalize = (val) => String(val ?? "").trim().toLowerCase();

const getJobId = (job) => String(job._id ?? job.id ?? "");

const getCompanyName = (job) => job.companyName || job.company || "Company";

const getJobType = (job) => job.jobType || job.type || "Full-time";

const getWorkMode = (job) =>
  job.workMode || (job.isRemote ? "Remote" : "On-site");

// createdAt if present, otherwise the creation time stored inside Mongo's _id
const getCreatedTime = (job) => {
  if (job.createdAt) {
    const t = new Date(job.createdAt).getTime();
    if (!Number.isNaN(t)) return t;
  }
  const id = getJobId(job);
  return /^[0-9a-f]{24}$/i.test(id) ? parseInt(id.slice(0, 8), 16) * 1000 : 0;
};

const getCompensation = (job) => {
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
};

const getPostedLabel = (job) => {
  if (job.postedAt) return job.postedAt;
  const t = getCreatedTime(job);
  if (!t) return "Recently";

  const diff = Math.floor((Date.now() - t) / 1000);
  if (diff < 60) return "Just now";
  const units = [
    ["y", 31536000],
    ["mo", 2592000],
    ["w", 604800],
    ["d", 86400],
    ["h", 3600],
    ["m", 60],
  ];
  for (const [unit, secs] of units) {
    if (diff >= secs) return `${Math.floor(diff / secs)}${unit} ago`;
  }
  return "Just now";
};

const getSkills = (job) =>
  Array.isArray(job.skills) ? job.skills : Array.isArray(job.tags) ? job.tags : [];

/* ----------------------------- filters ----------------------------- */

function FilterPanelContent({
  jobTypes,
  categories,
  selectedJobTypes,
  selectedCategories,
  remoteOnly,
  typeCounts,
  categoryCounts,
  onToggleJobType,
  onToggleCategory,
  onToggleRemote,
  onReset,
}) {
  return (
    <div className="space-y-6">
      {/* Work Mode */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
          Work Mode
        </h3>
        <label className="mt-3 flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-sm text-zinc-300 transition hover:bg-white/[0.04]">
          <span className="inline-flex items-center gap-2.5">
            <input
              type="checkbox"
              checked={remoteOnly}
              onChange={onToggleRemote}
              className="h-4 w-4 rounded border-white/15 bg-white/5 accent-indigo-500"
            />
            <span>Remote only</span>
          </span>
        </label>
      </div>

      <div className="h-px bg-white/[0.07]" />

      {/* Job Type */}
      {jobTypes.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Job Type
          </h3>
          <div className="mt-3 space-y-1.5">
            {jobTypes.map((type) => {
              const checked = selectedJobTypes.includes(type);
              return (
                <label
                  key={type}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-sm text-zinc-400 transition hover:bg-white/[0.04] hover:text-zinc-200"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleJobType(type)}
                      className="h-4 w-4 rounded border-white/15 bg-white/5 accent-indigo-500"
                    />
                    <span className={checked ? "font-medium text-white" : ""}>
                      {type}
                    </span>
                  </span>
                  <span className="text-xs tabular-nums text-zinc-500">
                    {typeCounts[type] ?? 0}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {jobTypes.length > 0 && categories.length > 0 && (
        <div className="h-px bg-white/[0.07]" />
      )}

      {/* Category */}
      {categories.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Category
          </h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const active = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onToggleCategory(cat)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    active
                      ? "border-indigo-500/50 bg-indigo-500/20 text-indigo-200"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {cat}{" "}
                  <span className="ml-1 text-[11px] tabular-nums opacity-70">
                    ({categoryCounts[cat] ?? 0})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <Button
        type="button"
        onClick={onReset}
        className="h-10 w-full rounded-xl border border-white/10 bg-white/[0.04] text-xs font-semibold text-zinc-300 transition hover:bg-white/[0.08] hover:text-white"
      >
        Reset All Filters
      </Button>
    </div>
  );
}

/* ----------------------------- job card ----------------------------- */

function JobCard({ job, jobId, isSaved, onToggleSave }) {
  const companyName = getCompanyName(job);
  const jobType = getJobType(job);
  const workMode = getWorkMode(job);
  const compensation = getCompensation(job);
  const skills = getSkills(job);
  const accent = job.accentColor || "#6366F1";
  const initials =
    job.companyInitials || companyName.slice(0, 2).toUpperCase() || "CF";

  return (
    <HoverCardLift className="group rounded-2xl border border-white/[0.08] bg-[#101118]/85 p-6 backdrop-blur-xl transition-colors hover:border-indigo-500/45 hover:bg-[#141620]">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div className="flex items-start gap-4">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-inner"
            style={{
              backgroundColor: `${accent}26`,
              border: `1px solid ${accent}55`,
            }}
          >
            {initials}
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300">
                {companyName}
                <CircleCheck className="h-3.5 w-3.5 text-indigo-400" />
              </span>
              <span className="text-zinc-600">•</span>
              <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                <Clock className="h-3 w-3" />
                {getPostedLabel(job)}
              </span>
            </div>

            <Link
              href={`/jobs/${jobId}`}
              className="mt-1 block text-lg font-semibold tracking-tight text-white transition group-hover:text-indigo-300 sm:text-xl"
            >
              {job.title}
            </Link>

            {job.summary && (
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
                {job.summary}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300">
                <MapPin className="h-3 w-3 text-indigo-400" />
                {job.location || workMode}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300">
                <Briefcase className="h-3 w-3 text-indigo-400" />
                {workMode} · {jobType}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-emerald-300">
                {compensation}
              </span>

              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/[0.06] bg-[#181A24] px-2.5 py-1 text-[11px] font-medium text-zinc-400"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-2.5 border-t border-white/[0.06] pt-4 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
          <div className="flex items-center gap-2">
            <StatusBadge status={job.status || "active"} size="xs" />
            <button
              type="button"
              onClick={() => onToggleSave(jobId)}
              aria-label={isSaved ? "Unsave job" : "Save job"}
              aria-pressed={isSaved}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                isSaved
                  ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-300"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
              }`}
            >
              <Bookmark className="h-4 w-4" />
            </button>
          </div>

          <Link
            href={`/jobs/${jobId}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500/20 px-4 py-2 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-500/30 hover:text-white sm:mt-3"
          >
            <span>View &amp; Apply</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </HoverCardLift>
  );
}

/* ----------------------------- page ----------------------------- */

export default function BrowseJobsView({ jobs = [] }) {
  const [keyword, setKeyword] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedJobTypes, setSelectedJobTypes] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [savedIds, setSavedIds] = useState([]);

  // Derive unique job types and categories from the incoming jobs
  const { jobTypes, categories, typeCounts, categoryCounts } = useMemo(() => {
    const tSet = new Map();
    const cSet = new Map();
    const tCount = {};
    const cCount = {};

    for (const job of jobs) {
      const rawType = getJobType(job);
      if (rawType) {
        const key = normalize(rawType);
        if (!tSet.has(key)) tSet.set(key, rawType);
        const label = tSet.get(key);
        tCount[label] = (tCount[label] || 0) + 1;
      }

      if (job.category) {
        const key = normalize(job.category);
        if (!cSet.has(key)) cSet.set(key, job.category);
        const label = cSet.get(key);
        cCount[label] = (cCount[label] || 0) + 1;
      }
    }

    return {
      jobTypes: Array.from(tSet.values()),
      categories: Array.from(cSet.values()),
      typeCounts: tCount,
      categoryCounts: cCount,
    };
  }, [jobs]);

  const toggleItem = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  const handleReset = () => {
    setKeyword("");
    setLocationQuery("");
    setSelectedJobTypes([]);
    setSelectedCategories([]);
    setRemoteOnly(false);
    setSortBy("newest");
  };

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filteredJobs = useMemo(() => {
    const q = normalize(keyword);
    const loc = normalize(locationQuery);
    const activeTypeKeys = new Set(selectedJobTypes.map(normalize));
    const activeCatKeys = new Set(selectedCategories.map(normalize));

    const list = jobs.filter((job) => {
      const isJobRemote =
        Boolean(job.isRemote) || normalize(getWorkMode(job)) === "remote";

      if (remoteOnly && !isJobRemote) return false;

      if (activeTypeKeys.size > 0 && !activeTypeKeys.has(normalize(getJobType(job)))) {
        return false;
      }

      if (activeCatKeys.size > 0 && !activeCatKeys.has(normalize(job.category))) {
        return false;
      }

      if (q) {
        const match =
          normalize(job.title).includes(q) ||
          normalize(getCompanyName(job)).includes(q) ||
          normalize(job.category).includes(q) ||
          getSkills(job).some((s) => normalize(s).includes(q));
        if (!match) return false;
      }

      if (loc) {
        const locMatch = normalize(job.location).includes(loc);
        const remoteMatch = loc === "remote" && isJobRemote;
        if (!locMatch && !remoteMatch) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "highest-pay") {
      sorted.sort(
        (a, b) =>
          Number(b.maxSalary ?? b.minSalary ?? 0) -
          Number(a.maxSalary ?? a.minSalary ?? 0),
      );
    } else if (sortBy === "oldest") {
      sorted.sort((a, b) => getCreatedTime(a) - getCreatedTime(b));
    } else {
      sorted.sort((a, b) => getCreatedTime(b) - getCreatedTime(a));
    }
    return sorted;
  }, [jobs, keyword, locationQuery, selectedJobTypes, selectedCategories, remoteOnly, sortBy]);

  const activeFilterCount =
    selectedJobTypes.length +
    selectedCategories.length +
    (remoteOnly ? 1 : 0) +
    (keyword.trim() ? 1 : 0) +
    (locationQuery.trim() ? 1 : 0);

  const filterProps = {
    jobTypes,
    categories,
    selectedJobTypes,
    selectedCategories,
    remoteOnly,
    typeCounts,
    categoryCounts,
    onToggleJobType: (t) => toggleItem(setSelectedJobTypes, t),
    onToggleCategory: (c) => toggleItem(setSelectedCategories, c),
    onToggleRemote: () => setRemoteOnly((prev) => !prev),
    onReset: handleReset,
  };

  return (
    <div className="relative -mt-[84px] min-h-screen bg-[#07070A] pb-24 pt-32 text-white">
      {/* Top ambient aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Search */}
        <FadeInUp>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>
                  {filteredJobs.length} of {jobs.length} roles shown
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Explore Open Roles
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="sort-jobs" className="text-xs text-zinc-400">
                Sort by:
              </label>
              <select
                id="sort-jobs"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 rounded-xl border border-white/10 bg-[#11121A] px-3.5 text-xs font-medium text-zinc-200 [color-scheme:dark] focus:border-indigo-500 focus:outline-none"
              >
                <option value="newest" className="bg-[#11121A] text-white">Most Recent</option>
                <option value="highest-pay" className="bg-[#11121A] text-white">Highest Salary</option>
                <option value="oldest" className="bg-[#11121A] text-white">Oldest First</option>
              </select>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-white/[0.12] bg-[#101119]/80 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
            <div className="flex flex-col gap-2 md:flex-row md:items-center">
              <div className="flex flex-1 items-center gap-3 px-3.5 py-2">
                <Magnifier className="h-4 w-4 shrink-0 text-indigo-400" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Title, skill, company, or category..."
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                />
              </div>

              <div className="hidden h-7 w-px bg-white/10 md:block" />

              <div className="flex flex-1 items-center gap-3 border-t border-white/[0.06] px-3.5 py-2 md:border-t-0">
                <MapPin className="h-4 w-4 shrink-0 text-indigo-400" />
                <input
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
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
                  {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                </Button>
                {activeFilterCount > 0 && (
                  <Button
                    type="button"
                    onClick={handleReset}
                    className="h-11 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-xs font-semibold text-zinc-300 hover:text-white"
                  >
                    Clear
                  </Button>
                )}
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* Main 2-column layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 rounded-2xl border border-white/[0.09] bg-[#0F1017]/80 p-6 backdrop-blur-2xl">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Filters</span>
                <Sliders className="h-4 w-4 text-indigo-400" />
              </div>
              <FilterPanelContent {...filterProps} />
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-9">
            {/* layout-animated list: cards fade out and the rest glide into place */}
            <div className="relative space-y-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredJobs.map((job, idx) => {
                  const jobId = getJobId(job) || String(idx);
                  return (
                    <motion.div
                      key={jobId}
                      layout="position"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                        delay: Math.min(idx, 5) * 0.03,
                        layout: { type: "spring", stiffness: 420, damping: 38 },
                      }}
                    >
                      <JobCard
                        job={job}
                        jobId={jobId}
                        isSaved={savedIds.includes(jobId)}
                        onToggleSave={toggleSave}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {filteredJobs.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-white/[0.08] bg-[#101118]/80 p-12 text-center backdrop-blur-xl"
              >
                <p className="text-base font-semibold text-white">
                  No roles match your current filters
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Adjust or reset your active filters to see more roles.
                </p>
                <Button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 h-10 rounded-xl bg-white px-5 text-xs font-semibold text-zinc-950"
                >
                  Reset Filters
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-80 max-w-[88vw] overflow-y-auto border-l border-white/10 bg-[#0D0E14] p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-base font-bold text-white">Filters</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
                >
                  <Xmark className="h-4 w-4" />
                </button>
              </div>
              <FilterPanelContent {...filterProps} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}