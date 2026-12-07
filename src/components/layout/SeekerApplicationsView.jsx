"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Briefcase,
  ArrowUpRightFromSquare,
  TrashBin,
  Magnifier,
  Thunderbolt,
} from "@gravity-ui/icons";
import { toast } from "react-toastify";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { withdrawSeekerApplication } from "@/lib/actions";

const STAGE_FILTERS = [
  "All",
  "Applied",
  "Under Review",
  "Shortlisted",
  "Offered",
  "Rejected",
];

function formatCompensation(item) {
  if (item.salary) return item.salary;
  const currency = item.currency || "$";
  const freq = item.frequency ? ` / ${item.frequency}` : "";
  if (item.minSalary && item.maxSalary) {
    return `${currency}${Number(item.minSalary).toLocaleString()} – ${currency}${Number(item.maxSalary).toLocaleString()}${freq}`;
  }
  if (item.minSalary) {
    return `From ${currency}${Number(item.minSalary).toLocaleString()}${freq}`;
  }
  if (item.maxSalary) {
    return `Up to ${currency}${Number(item.maxSalary).toLocaleString()}${freq}`;
  }
  return "Competitive";
}

function formatSubmittedDate(value) {
  if (!value) return "Recently";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export default function SeekerApplicationsView({
  initialApplications = [],
  applicationLimit = 3,
}) {
  const router = useRouter();
  const [selectedStage, setSelectedStage] = useState("All");
  const [applications, setApplications] = useState(initialApplications);
  const [deletingId, setDeletingId] = useState("");
  const [, startTransition] = useTransition();

  const hasLimit = Number.isFinite(applicationLimit);
  const totalCount = applications.length;
  const limitReached = hasLimit && totalCount >= applicationLimit;

  const filtered =
    selectedStage === "All"
      ? applications
      : applications.filter(
          (a) =>
            String(a.status || "").toLowerCase() ===
            selectedStage.toLowerCase(),
        );

  const handleWithdraw = async (id) => {
    if (!id || deletingId) return;
    setDeletingId(id);

    const previous = applications;
    setApplications((prev) => prev.filter((item) => item.id !== id));

    const res = await withdrawSeekerApplication(id);
    setDeletingId("");

    if (!res?.success) {
      setApplications(previous);
      toast.error(res?.message || "Could not withdraw application.");
      return;
    }

    toast.success("Application withdrawn.");
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <div className="space-y-6 pb-16">
      <FadeInUp>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                My Applications
              </h1>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums ${
                  limitReached
                    ? "border-amber-400/30 bg-amber-500/15 text-amber-300"
                    : "border-indigo-400/25 bg-indigo-500/10 text-indigo-300"
                }`}
              >
                <Thunderbolt className="h-3 w-3" />
                {hasLimit
                  ? `${totalCount} / ${applicationLimit} Used`
                  : `${totalCount} Submitted · Unlimited`}
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-400">
              Monitor real-time hiring decisions across every role you have
              applied to.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {limitReached && (
              <Link
                href="/pricing"
                className="inline-flex h-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/15 px-4 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25"
              >
                Upgrade Plan
              </Link>
            )}
            <Link
              href="/dashboard/seeker/jobs"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition hover:brightness-110"
            >
              <Magnifier className="h-3.5 w-3.5" />
              <span>Find More Roles</span>
            </Link>
          </div>
        </div>

        {/* Stage Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {STAGE_FILTERS.map((stage) => {
            const count =
              stage === "All"
                ? applications.length
                : applications.filter(
                    (a) =>
                      String(a.status || "").toLowerCase() ===
                      stage.toLowerCase(),
                  ).length;

            return (
              <button
                key={stage}
                type="button"
                onClick={() => setSelectedStage(stage)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedStage === stage
                    ? "border-indigo-400/50 bg-indigo-500/20 text-white"
                    : "border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:text-white"
                }`}
              >
                <span>{stage}</span>
                <span className="rounded-full bg-white/[0.08] px-1.5 py-0.2 text-[10px] text-zinc-300 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </FadeInUp>

      {/* Applications Table or Empty State */}
      <FadeInUp delay={0.08}>
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-white/[0.08] bg-[#0F1017]/80 p-12 text-center backdrop-blur-2xl">
            <p className="text-sm font-semibold text-white">
              {selectedStage === "All"
                ? "You haven't applied to any roles yet"
                : `No applications in "${selectedStage}" stage`}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {selectedStage === "All"
                ? "Browse open positions and submit your first application in seconds."
                : "Switch to another stage pill or apply to new openings."}
            </p>
            {selectedStage === "All" ? (
              <Link
                href="/dashboard/seeker/jobs"
                className="mt-5 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] transition hover:brightness-110"
              >
                <Magnifier className="h-3.5 w-3.5" />
                <span>Browse Jobs</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setSelectedStage("All")}
                className="mt-4 inline-flex h-9 items-center rounded-xl border border-white/10 bg-white/[0.05] px-4 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.1]"
              >
                Show All Applications
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0F1017]/80 backdrop-blur-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.07] bg-white/[0.02] text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                    <th className="px-6 py-4">Position</th>
                    <th className="px-6 py-4">Compensation</th>
                    <th className="px-6 py-4">Date Submitted</th>
                    <th className="px-6 py-4">Stage</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm">
                  {filtered.map((app) => (
                    <tr
                      key={app.id}
                      className="group transition hover:bg-white/[0.03]"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-indigo-400">
                            <FileText className="h-4 w-4" />
                          </span>
                          <div>
                            <Link
                              href={`/jobs/${app.jobId}`}
                              className="font-semibold text-white transition group-hover:text-indigo-300"
                            >
                              {app.role}
                            </Link>
                            <div className="flex items-center gap-1 text-xs text-zinc-400">
                              <Briefcase className="h-3 w-3" />
                              <span>{app.company}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-xs font-semibold text-emerald-300 tabular-nums">
                        {formatCompensation(app)}
                      </td>

                      <td className="px-6 py-4 text-xs text-zinc-400 tabular-nums">
                        {formatSubmittedDate(app.appliedDate)}
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge status={app.status} />
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/jobs/${app.jobId}`}
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.1]"
                          >
                            <span>Role</span>
                            <ArrowUpRightFromSquare className="h-3 w-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleWithdraw(app.id)}
                            disabled={deletingId === app.id}
                            aria-label="Withdraw Application"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-rose-500/40 hover:bg-rose-500/15 hover:text-rose-300 disabled:opacity-50"
                          >
                            <TrashBin className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </FadeInUp>
    </div>
  );
}
