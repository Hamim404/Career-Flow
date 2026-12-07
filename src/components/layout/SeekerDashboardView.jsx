"use client";

import Link from "next/link";
import {
  FileText,
  Bookmark,
  Star,
  Thunderbolt,
  ArrowRight,
  Briefcase,
  Magnifier,
  CircleCheck,
} from "@gravity-ui/icons";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCardLift,
} from "@/components/motion/MotionPrimitives";
import { StatusBadge } from "@/components/shared/StatusBadge";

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

function formatAppliedDate(value) {
  if (!value) return "Recently";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function formatPlanTitle(plan = "seeker-starter") {
  const normalized = String(plan).toLowerCase();
  if (!normalized || normalized === "seeker-starter" || normalized === "free") {
    return "Starter Plan";
  }
  return normalized
    .replace(/^seeker-/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .concat(" Plan");
}

export default function SeekerDashboardView({
  user,
  applications = [],
  applicationLimit = 3,
  totalOpenJobs = 0,
}) {
  const totalApplied = applications.length;
  const hasLimit = Number.isFinite(applicationLimit);
  const remainingSlots = hasLimit
    ? Math.max(0, applicationLimit - totalApplied)
    : Infinity;
  const limitReached = hasLimit && totalApplied >= applicationLimit;
  const usagePercent = hasLimit
    ? Math.min(100, Math.round((totalApplied / applicationLimit) * 100))
    : 100;

  const shortlistedCount = applications.filter((app) => {
    const status = String(app.status || "").toLowerCase();
    return (
      status.includes("shortlist") ||
      status.includes("interview") ||
      status.includes("offer") ||
      status.includes("hired")
    );
  }).length;

  const interviewRate =
    totalApplied > 0
      ? `${Math.round((shortlistedCount / totalApplied) * 100)}% response rate`
      : "No applications yet";

  const planTitle = formatPlanTitle(user?.plan);
  const recentApplications = applications.slice(0, 5);

  const stats = [
    {
      id: "apps",
      label: "Total Applications",
      value: String(totalApplied),
      delta: hasLimit
        ? `${totalApplied} / ${applicationLimit} Starter quota`
        : "Unlimited applications",
      icon: FileText,
    },
    {
      id: "shortlisted",
      label: "Shortlisted & Offers",
      value: String(shortlistedCount),
      delta: interviewRate,
      icon: Star,
    },
    {
      id: "open-jobs",
      label: "Active Openings",
      value: String(totalOpenJobs),
      delta: "Verified roles live",
      icon: Bookmark,
    },
    {
      id: "remaining",
      label: hasLimit ? "Free Slots Left" : "Plan Allowance",
      value: hasLimit ? String(remainingSlots) : "∞",
      delta: hasLimit
        ? limitReached
          ? "Limit reached · Upgrade"
          : `${remainingSlots} remaining on Starter`
        : `${planTitle} active`,
      icon: Thunderbolt,
    },
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <FadeInUp>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
                hasLimit
                  ? "border-indigo-400/25 bg-indigo-500/10 text-indigo-300"
                  : "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
              }`}
            >
              <CircleCheck className="h-3.5 w-3.5" />
              <span>Job Seeker Workspace · {planTitle}</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back, {user?.name || "Job Seeker"}
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Track your live applications, monitor your plan quota, and apply
              to verified openings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasLimit && (
              <Link
                href="/pricing"
                className="inline-flex h-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] px-4 text-xs font-semibold text-zinc-200 transition hover:border-indigo-400/40 hover:bg-white/[0.08] hover:text-white"
              >
                Upgrade Plan
              </Link>
            )}
            <Link
              href="/dashboard/seeker/jobs"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition hover:brightness-110"
            >
              <Magnifier className="h-3.5 w-3.5" />
              <span>Browse Jobs</span>
            </Link>
          </div>
        </div>
      </FadeInUp>

      {/* 4-Card KPI Bento Stats */}
      <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <StaggerItem key={stat.id}>
              <HoverCardLift className="group flex h-40 flex-col justify-between rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#13141D]/90 to-[#0C0D13]/90 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl transition hover:border-indigo-500/40">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-zinc-300 transition group-hover:border-indigo-500/30 group-hover:text-indigo-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-medium text-zinc-500">
                    {stat.delta}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-medium text-zinc-400">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-3xl font-bold tracking-tight text-white tabular-nums">
                    {stat.value}
                  </div>
                </div>
              </HoverCardLift>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Plan Quota / Membership Banner */}
      <FadeInUp delay={0.1}>
        {hasLimit ? (
          <div
            className={`flex flex-col justify-between gap-6 rounded-3xl border p-6 backdrop-blur-2xl sm:flex-row sm:items-center ${
              limitReached
                ? "border-amber-400/30 bg-gradient-to-r from-[#241A14]/90 via-[#141218]/90 to-[#1E1624]/90"
                : "border-indigo-400/25 bg-gradient-to-r from-[#141628]/90 via-[#101119]/90 to-[#141628]/90"
            }`}
          >
            <div className="max-w-xl">
              <div
                className={`flex items-center gap-2 text-xs font-semibold ${
                  limitReached ? "text-amber-300" : "text-indigo-300"
                }`}
              >
                <Thunderbolt className="h-4 w-4" />
                <span>
                  Starter Plan Quota ({totalApplied} of {applicationLimit}{" "}
                  Applications Used)
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {limitReached ? (
                  <>
                    You&apos;ve reached your free application limit. Upgrade to{" "}
                    <span className="font-semibold text-white">Pro</span> or{" "}
                    <span className="font-semibold text-white">Premium</span>{" "}
                    to unlock unlimited applications and priority recruiter
                    visibility.
                  </>
                ) : (
                  <>
                    Upgrade to{" "}
                    <span className="font-semibold text-white">Pro</span> or{" "}
                    <span className="font-semibold text-white">Premium</span>{" "}
                    for unlimited job applications and #1 recruiter spotlight.
                  </>
                )}
              </p>
              <div className="mt-3 h-2 w-full max-w-md overflow-hidden rounded-full bg-white/10">
                <div
                  style={{ width: `${usagePercent}%` }}
                  className={`h-full rounded-full transition-all duration-300 ${
                    limitReached
                      ? "bg-gradient-to-r from-amber-400 to-rose-400"
                      : "bg-gradient-to-r from-indigo-500 to-violet-400"
                  }`}
                />
              </div>
            </div>

            <Link
              href="/pricing"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              <span>{limitReached ? "Upgrade Now" : "Compare Plans"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-emerald-400/25 bg-gradient-to-r from-[#10201C]/90 via-[#10131C]/90 to-[#141628]/90 p-6 backdrop-blur-2xl sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <CircleCheck className="h-4 w-4" />
                <span>{planTitle} Active · Unlimited Applications</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                You have unrestricted job applications and priority placement
                across verified hiring teams.
              </p>
            </div>
            <Link
              href="/dashboard/seeker/jobs"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
            >
              <span>Explore Roles</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </FadeInUp>

      {/* Recent Applications Table */}
      <FadeInUp delay={0.15}>
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              Recent Applications
            </h2>
            <Link
              href="/dashboard/seeker/applications"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 transition hover:text-indigo-300"
            >
              <span>View all applications</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentApplications.length === 0 ? (
            <div className="rounded-3xl border border-white/[0.08] bg-[#0F1017]/80 p-10 text-center backdrop-blur-2xl">
              <p className="text-sm font-semibold text-white">
                No applications submitted yet
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                {hasLimit
                  ? `You have ${applicationLimit} free applications ready to use on your Starter plan.`
                  : "Start applying to open roles with 1-click from your profile."}
              </p>
              <Link
                href="/dashboard/seeker/jobs"
                className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] transition hover:brightness-110"
              >
                <Magnifier className="h-3.5 w-3.5" />
                <span>Find Your First Role</span>
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0F1017]/80 backdrop-blur-2xl">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-white/[0.07] bg-white/[0.02] text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                      <th className="px-6 py-4">Role &amp; Company</th>
                      <th className="px-6 py-4">Location</th>
                      <th className="px-6 py-4">Compensation</th>
                      <th className="px-6 py-4">Applied</th>
                      <th className="px-6 py-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-sm">
                    {recentApplications.map((app) => (
                      <tr
                        key={app.id}
                        className="group transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="px-6 py-4">
                          <Link
                            href={`/jobs/${app.jobId}`}
                            className="font-semibold text-white transition group-hover:text-indigo-300"
                          >
                            {app.role}
                          </Link>
                          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-400">
                            <Briefcase className="h-3 w-3 text-indigo-400" />
                            <span>{app.company}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs text-zinc-400">
                          {app.location}
                        </td>
                        <td className="px-6 py-4 text-xs font-semibold text-emerald-300 tabular-nums">
                          {formatCompensation(app)}
                        </td>
                        <td className="px-6 py-4 text-xs text-zinc-400 tabular-nums">
                          {formatAppliedDate(app.appliedAt)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <StatusBadge status={app.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </FadeInUp>
    </div>
  );
}