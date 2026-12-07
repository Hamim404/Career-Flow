"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  CircleCheck,
  CircleXmark,
  Clock,
  MapPin,
  Magnifier,
  Pencil,
  Persons,
  Plus,
  TrashBin,
  TriangleExclamation,
} from "@gravity-ui/icons";
import { FadeInUp } from "@/components/motion/MotionPrimitives";

/* ----------------------------- config ----------------------------- */

const FILTERS = ["all", "active", "closed"];

const STATUS = {
  active: "border-emerald-400/25 bg-emerald-400/10 text-emerald-400",
  closed: "border-zinc-400/25 bg-zinc-400/10 text-zinc-400",
};

const card =
  "rounded-3xl border border-white/[0.09] bg-[#0F1017]/80 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl";
const primaryBtn =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110 active:scale-[.98]";
const iconBtn =
  "grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white";

const subscribeToMount = () => () => {};
const getMountSnapshot = () => true;
const getServerMountSnapshot = () => false;

/* ----------------------------- helpers ----------------------------- */

const idOf = (job) => String(job._id ?? job.id);
const statusOf = (job) => String(job.status || "active").toLowerCase();

function timeAgo(date) {
  if (!date) return "—";
  const diff = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (diff < 60) return "Just now";
  const units = [
    ["y", 31536000],
    ["mo", 2592000],
    ["w", 604800],
    ["d", 86400],
    ["h", 3600],
    ["m", 60],
  ];
  for (const [label, s] of units) {
    if (diff >= s) return `${Math.floor(diff / s)}${label} ago`;
  }
  return "Just now";
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize ${
        STATUS[status] ?? STATUS.closed
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

/* ----------------------------- delete modal ----------------------------- */

function DeleteModal({ job, loading, onCancel, onConfirm }) {
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getMountSnapshot,
    getServerMountSnapshot,
  );
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {job && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={loading ? undefined : onCancel}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-sm rounded-3xl border border-white/[0.09] bg-[#0F1017] p-6 text-center shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
          >
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-red-500/15 text-red-400">
              <TriangleExclamation className="h-6 w-6" />
            </span>
            <h2 id="delete-title" className="mt-4 text-lg font-bold text-white">
              Delete this job?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              <span className="font-semibold text-zinc-200">{job.title}</span>{" "}
              and its applicant data will be removed. This can&apos;t be undone.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onCancel}
                disabled={loading}
                className="h-11 rounded-xl border border-white/10 bg-white/[0.04] text-sm font-semibold text-zinc-300 transition hover:bg-white/[0.08] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-500 text-sm font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
              >
                {loading && (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                )}
                Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/* ----------------------------- row actions ----------------------------- */

function Actions({ job, onToggle, onDelete }) {
  const id = idOf(job);
  const status = statusOf(job);
  const isClosed = status === "closed";

  return (
    <div className="flex items-center gap-1.5">
      <Link
        href={`/dashboard/recruiter/jobs/${id}/edit`}
        title="Edit"
        aria-label="Edit job"
        className={iconBtn}
      >
        <Pencil className="h-3.5 w-3.5" />
      </Link>
      <Link
        href={`/dashboard/recruiter/jobs/${id}/applicants`}
        title="View applicants"
        aria-label="View applicants"
        className={iconBtn}
      >
        <Persons className="h-3.5 w-3.5" />
      </Link>
      <button
        type="button"
        onClick={() => onToggle(job)}
        title={isClosed ? "Reopen" : "Close"}
        aria-label={isClosed ? "Reopen job" : "Close job"}
        className={iconBtn}
      >
        {isClosed ? (
          <CircleCheck className="h-3.5 w-3.5" />
        ) : (
          <CircleXmark className="h-3.5 w-3.5" />
        )}
      </button>
      <button
        type="button"
        onClick={() => onDelete(job)}
        title="Delete"
        aria-label="Delete job"
        className={`${iconBtn} hover:!border-red-400/40 hover:!bg-red-500/10 hover:!text-red-400`}
      >
        <TrashBin className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/* ----------------------------- page ----------------------------- */

export default function RecruiterJobs({
  jobs = [],
  plan = { name: "Free", limit: 3 },
}) {
  const router = useRouter();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const activeCount = jobs.filter((j) => statusOf(j) === "active").length;
  const limitReached = activeCount >= plan.limit;
  const pct = Math.min(100, Math.round((activeCount / plan.limit) * 100));

  const visible = jobs.filter((j) => {
    const matchStatus = filter === "all" || statusOf(j) === filter;
    const matchQuery = j.title
      ?.toLowerCase()
      .includes(query.trim().toLowerCase());
    return matchStatus && matchQuery;
  });

  const counts = {
    all: jobs.length,
    active: activeCount,
    closed: jobs.filter((j) => statusOf(j) === "closed").length,
  };

  async function handleToggleStatus(job) {
    const next = statusOf(job) === "closed" ? "active" : "closed";
    console.log("toggle status", idOf(job), "→", next);
    router.refresh();
  }

  async function handleDelete(job) {
    console.log("delete job", idOf(job));
    router.refresh();
  }

  const confirmDelete = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await handleDelete(toDelete);
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* header */}
      <FadeInUp>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Manage Jobs
            </h1>
            <p className="mt-1 max-w-xl text-sm text-zinc-400">
              Edit listings, review applicants, and close or reopen positions.
            </p>
          </div>

          {limitReached ? (
            <button
              type="button"
              disabled
              title={`You've used all ${plan.limit} active slots on the ${plan.name} plan`}
              className="inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-semibold text-zinc-500"
            >
              <Plus className="h-4 w-4" />
              Post New Job
            </button>
          ) : (
            <Link href="/dashboard/recruiter/jobs/new" className={primaryBtn}>
              <Plus className="h-4 w-4" />
              Post New Job
            </Link>
          )}
        </div>
      </FadeInUp>

      {/* plan usage */}
      <FadeInUp delay={0.05}>
        <div className={`${card} p-5 sm:p-6`}>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
                <Briefcase className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  Active job slots
                </p>
                <p className="text-xs text-zinc-400">{plan.name} plan</p>
              </div>
            </div>
            <p className="text-sm tabular-nums text-zinc-300">
              <span className="text-xl font-bold text-white">
                {activeCount}
              </span>{" "}
              / {plan.limit} used
            </p>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full rounded-full ${
                limitReached
                  ? "bg-red-400"
                  : pct >= 80
                    ? "bg-amber-400"
                    : "bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA]"
              }`}
            />
          </div>

          {limitReached && (
            <p className="mt-3 flex items-center gap-2 text-xs text-red-300">
              <TriangleExclamation className="h-3.5 w-3.5" />
              Limit reached. Close a job or upgrade your plan to post another.
            </p>
          )}
        </div>
      </FadeInUp>

      {/* toolbar */}
      <FadeInUp delay={0.1}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="scrollbar-thin flex gap-1 overflow-x-auto rounded-xl border border-white/10 bg-[#0F1017]/80 p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className="relative shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition"
              >
                {filter === f && (
                  <motion.span
                    layoutId="jobs-filter"
                    className="absolute inset-0 rounded-lg bg-indigo-500/20 ring-1 ring-indigo-400/40"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span
                  className={`relative ${filter === f ? "text-white" : "text-zinc-400 hover:text-zinc-200"}`}
                >
                  {f}{" "}
                  <span className="ml-1 tabular-nums opacity-60">
                    {counts[f]}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="flex h-10 w-full items-center gap-2.5 rounded-xl border border-white/10 bg-[#151722] px-3.5 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20 lg:w-72">
            <Magnifier className="h-4 w-4 shrink-0 text-zinc-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your jobs..."
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
            />
          </div>
        </div>
      </FadeInUp>

      {/* list */}
      {visible.length === 0 ? (
        <FadeInUp delay={0.12}>
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-white/[0.12] bg-[#0F1017]/60 px-6 py-16 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-2xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
              <Briefcase className="h-7 w-7" />
            </span>
            <h2 className="mt-5 text-lg font-bold text-white">
              {jobs.length === 0 ? "No data" : "No jobs match your filters"}
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
              {jobs.length === 0
                ? "You haven't posted a job yet. Create your first listing to start receiving applicants."
                : "Try a different status or search term."}
            </p>
            {jobs.length === 0 && !limitReached && (
              <Link
                href="/dashboard/recruiter/jobs/new"
                className={`${primaryBtn} mt-7 h-11 px-6`}
              >
                <Plus className="h-4 w-4" />
                Post New Job
              </Link>
            )}
          </div>
        </FadeInUp>
      ) : (
        <FadeInUp delay={0.12}>
          {/* desktop table */}
          <div className={`${card} hidden overflow-hidden md:block`}>
            <div className="scrollbar-thin overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/[0.07] text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    <th className="px-6 py-4">Job Title</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-4 py-4">Applicants</th>
                    <th className="px-4 py-4">Date Posted</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence initial={false}>
                    {visible.map((job) => (
                      <motion.tr
                        key={idOf(job)}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-b border-white/[0.05] transition last:border-0 hover:bg-white/[0.025]"
                      >
                        <td className="px-6 py-4">
                          <p className="font-semibold text-white">
                            {job.title}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500">
                            <MapPin className="h-3 w-3" />
                            {job.isRemote ? "Remote" : job.location || "—"}
                            <span className="text-zinc-700">•</span>
                            {job.jobType || job.type}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <StatusBadge status={statusOf(job)} />
                        </td>
                        <td className="px-4 py-4">
                          <Link
                            href={`/dashboard/recruiter/jobs/${idOf(job)}/applicants`}
                            className="inline-flex items-center gap-1.5 font-semibold tabular-nums text-zinc-200 transition hover:text-indigo-300"
                          >
                            <Persons className="h-3.5 w-3.5 text-indigo-400" />
                            {job.applicantsCount ?? 0}
                          </Link>
                        </td>
                        <td className="px-4 py-4 text-zinc-400">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-zinc-600" />
                            {timeAgo(job.createdAt)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end">
                            <Actions
                              job={job}
                              onToggle={handleToggleStatus}
                              onDelete={setToDelete}
                            />
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>

          {/* mobile cards */}
          <div className="space-y-3 md:hidden">
            {visible.map((job) => (
              <div key={idOf(job)} className={`${card} p-5`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">
                      {job.title}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500">
                      <MapPin className="h-3 w-3" />
                      {job.isRemote ? "Remote" : job.location || "—"}
                    </p>
                  </div>
                  <StatusBadge status={statusOf(job)} />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <div className="text-xs text-zinc-400">
                    <span className="font-semibold tabular-nums text-zinc-200">
                      {job.applicantsCount ?? 0}
                    </span>{" "}
                    applicants · {timeAgo(job.createdAt)}
                  </div>
                  <Actions
                    job={job}
                    onToggle={handleToggleStatus}
                    onDelete={setToDelete}
                  />
                </div>
              </div>
            ))}
          </div>
        </FadeInUp>
      )}

      <DeleteModal
        job={toDelete}
        loading={deleting}
        onCancel={() => setToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
