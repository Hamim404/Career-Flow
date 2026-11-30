"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import {
  FileText,
  Persons,
  Thunderbolt,
  CircleCheck,
  Plus,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  ChartBar,
} from "@gravity-ui/icons";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCardLift,
} from "@/components/motion/MotionPrimitives";
import { StatusBadge } from "@/components/shared/StatusBadge";

const RECRUITER_STATS = [
  {
    id: "total-posts",
    label: "Total Job Posts",
    value: "48",
    delta: "+4 this month",
    icon: FileText,
  },
  {
    id: "total-applicants",
    label: "Total Applicants",
    value: "1,284",
    delta: "+18% vs last mo",
    icon: Persons,
  },
  {
    id: "active-jobs",
    label: "Active Jobs",
    value: "18",
    delta: "7 / 10 Growth slots",
    icon: Thunderbolt,
  },
  {
    id: "jobs-closed",
    label: "Jobs Closed",
    value: "32",
    delta: "24 hires completed",
    icon: CircleCheck,
  },
];

const RECENT_APPLICATIONS = [
  {
    id: "app-01",
    candidate: "Julianne Moore",
    initials: "JM",
    avatarBg: "from-indigo-500 to-violet-600",
    role: "Lead AI Product Designer",
    jobId: "job-02",
    appliedDate: "Nov 28, 2026 · 2 days ago",
    experience: "8 years",
    status: "Shortlisted",
  },
  {
    id: "app-02",
    candidate: "Robert Downey",
    initials: "RD",
    avatarBg: "from-sky-500 to-indigo-600",
    role: "Senior Frontend Engineer",
    jobId: "job-01",
    appliedDate: "Nov 27, 2026 · 3 days ago",
    experience: "5 years",
    status: "Applied",
  },
  {
    id: "app-03",
    candidate: "Emma Stone",
    initials: "ES",
    avatarBg: "from-emerald-500 to-teal-600",
    role: "Developer Experience Advocate",
    jobId: "job-06",
    appliedDate: "Nov 25, 2026 · 5 days ago",
    experience: "6 years",
    status: "Under Review",
  },
  {
    id: "app-04",
    candidate: "Chris Pratt",
    initials: "CP",
    avatarBg: "from-amber-500 to-orange-600",
    role: "Principal DevOps Architect",
    jobId: "job-03",
    appliedDate: "Nov 21, 2026 · 9 days ago",
    experience: "7 years",
    status: "Rejected",
  },
  {
    id: "app-05",
    candidate: "Elena Rostova",
    initials: "ER",
    avatarBg: "from-fuchsia-500 to-pink-600",
    role: "Full-Stack Product Engineer",
    jobId: "job-04",
    appliedDate: "Nov 19, 2026 · 11 days ago",
    experience: "4 years",
    status: "Offered",
  },
];

const WEEKLY_APPLICANT_BARS = [
  { day: "Mon", count: 24, pct: 48 },
  { day: "Tue", count: 38, pct: 76 },
  { day: "Wed", count: 31, pct: 62 },
  { day: "Thu", count: 46, pct: 92 },
  { day: "Fri", count: 42, pct: 84 },
  { day: "Sat", count: 19, pct: 38 },
  { day: "Sun", count: 28, pct: 56 },
];

export default function RecruiterDashboardPage() {
  return (
    <div className="relative space-y-8 pb-20">
      {/* ===================================================================
          1. HEADER & COMPANY VERIFICATION PILL
      ==================================================================== */}
      <FadeInUp>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Vercelis Cloud · Verified Company Profile</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back, Alex Sterling
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Here&apos;s what&apos;s happening across your active job listings
              and candidate pipeline today.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/recruiter/jobs"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-300 backdrop-blur-md transition hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
            >
              Manage Jobs
            </Link>
            <Link
              href="/dashboard/recruiter/jobs/new"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110"
            >
              <Plus className="mr-1.5 h-4 w-4" />
              <span>Post a Job</span>
            </Link>
          </div>
        </div>
      </FadeInUp>

      {/* ===================================================================
          2. 4-CARD KPI BENTO STATS ROW
      ==================================================================== */}
      <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {RECRUITER_STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <StaggerItem key={stat.id}>
              <HoverCardLift className="group flex h-40 flex-col justify-between rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#13141D]/90 to-[#0C0D13]/90 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition hover:border-indigo-500/40">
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

      {/* ===================================================================
          3. APPLICANT VELOCITY & PLAN QUOTA STRIP
      ==================================================================== */}
      <FadeInUp delay={0.1}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 7-Day Applicant Velocity Chart */}
          <div className="rounded-3xl border border-white/[0.08] bg-[#0F1017]/80 p-6 backdrop-blur-2xl lg:col-span-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white">
                  Applicant Velocity (Last 7 Days)
                </h2>
                <p className="text-xs text-zinc-400">
                  211 total applications received across 18 active roles
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-300">
                <ChartBar className="h-3.5 w-3.5" />
                +22.4%
              </span>
            </div>

            <div className="mt-6 grid grid-cols-7 items-end gap-3 pt-4">
              {WEEKLY_APPLICANT_BARS.map((bar) => (
                <div
                  key={bar.day}
                  className="group flex flex-col items-center gap-2"
                >
                  <span className="text-[11px] font-semibold text-zinc-400 opacity-0 transition group-hover:opacity-100 tabular-nums">
                    {bar.count}
                  </span>
                  <div className="flex h-28 w-full items-end rounded-xl bg-white/[0.03] p-1">
                    <div
                      style={{ height: `${bar.pct}%` }}
                      className="w-full rounded-lg bg-gradient-to-t from-indigo-600/80 to-violet-400 transition-all duration-300 group-hover:brightness-115"
                    />
                  </div>
                  <span className="text-[11px] font-medium text-zinc-500">
                    {bar.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Growth Plan Slot Meter */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#141624]/85 to-[#0D0E15]/90 p-6 backdrop-blur-2xl lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-300">
                  Growth Plan ($49/mo)
                </span>
                <Briefcase className="h-4 w-4 text-indigo-400" />
              </div>

              <h3 className="mt-4 text-lg font-bold text-white">
                Active Job Slot Usage
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                You are using 7 of your 10 concurrent job post slots. Upgrade to
                Enterprise for up to 50 active listings.
              </p>

              <div className="mt-5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-zinc-300">7 / 10 Slots Used</span>
                  <span className="text-indigo-400 tabular-nums">70%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-indigo-500 to-violet-400" />
                </div>
              </div>
            </div>

            <Button
              as={Link}
              href="/dashboard/recruiter/billing"
              className="mt-6 flex h-10 w-full items-center justify-between rounded-xl border border-white/12 bg-white/[0.05] px-4 text-xs font-semibold text-white transition hover:border-indigo-400/40 hover:bg-white/[0.1]"
            >
              <span>Manage Plan &amp; Billing</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </FadeInUp>

      {/* ===================================================================
          4. RECENT APPLICATIONS TABLE
      ==================================================================== */}
      <FadeInUp delay={0.16}>
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              Recent Applications
            </h2>
            <Link
              href="/dashboard/recruiter/jobs"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 transition hover:text-white"
            >
              <span>View all</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0F1017]/80 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.07] bg-white/[0.02] text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                    <th className="px-6 py-4">Candidate Name</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Date Applied</th>
                    <th className="px-6 py-4">Experience</th>
                    <th className="px-6 py-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm">
                  {RECENT_APPLICATIONS.map((app) => (
                    <tr
                      key={app.id}
                      className="group transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${app.avatarBg} text-xs font-bold text-white`}
                          >
                            {app.initials}
                          </span>
                          <Link
                            href={`/dashboard/recruiter/jobs/${app.jobId}/applicants`}
                            className="font-semibold text-white transition group-hover:text-indigo-300"
                          >
                            {app.candidate}
                          </Link>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-zinc-400">{app.role}</td>

                      <td className="px-6 py-4 text-xs text-zinc-400 tabular-nums">
                        {app.appliedDate}
                      </td>

                      <td className="px-6 py-4 text-xs font-medium text-zinc-300 tabular-nums">
                        {app.experience}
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
        </div>
      </FadeInUp>

      {/* ===================================================================
          5. FLOATING WHITE QUICK-POST '+' ACTION BUTTON (BOTTOM RIGHT)
      ==================================================================== */}
      <Link
        href="/dashboard/recruiter/jobs/new"
        aria-label="Post a New Job"
        title="Post a New Job"
        className="fixed right-6 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-white text-zinc-950 shadow-[0_12px_40px_rgba(255,255,255,0.28)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-8 sm:bottom-8"
      >
        <Plus className="h-6 w-6" />
      </Link>
    </div>
  );
}
