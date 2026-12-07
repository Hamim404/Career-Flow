"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  MapPin,
  FileText,
  CircleCheck,
  TriangleExclamation,
  Thunderbolt,
} from "@gravity-ui/icons";
import { motion } from "framer-motion";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { newJobApplication } from "@/lib/actions";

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
  return "Competitive compensation";
}

function ApplicationSuccessCard({
  job,
  companyName,
  portfolioUrl,
  updatedCount,
  applicationLimit,
  planName,
}) {
  const jobId = job.id || job._id;
  const hasLimit = Number.isFinite(applicationLimit);
  const progressPercent = hasLimit
    ? Math.min(100, Math.round((updatedCount / applicationLimit) * 100))
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="py-4 text-center sm:py-6"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
        <CircleCheck className="h-7 w-7" />
      </div>

      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-emerald-300 uppercase">
        Application Sent
      </span>

      <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
        Application submitted successfully
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
        Your application for{" "}
        <span className="font-semibold text-zinc-200">{job.title}</span> at{" "}
        <span className="font-semibold text-zinc-200">{companyName}</span> has
        been recorded.
      </p>

      <div className="mx-auto mt-6 max-w-md rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-left text-xs">
        <div className="flex items-center justify-between gap-3 py-1">
          <span className="text-zinc-500">Role</span>
          <span className="font-medium text-zinc-200">{job.title}</span>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] py-2">
          <span className="text-zinc-500">Company</span>
          <span className="font-medium text-zinc-200">{companyName}</span>
        </div>
        {portfolioUrl && (
          <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] py-2">
            <span className="text-zinc-500">Portfolio</span>
            <span className="max-w-[230px] truncate font-medium text-indigo-300">
              {portfolioUrl}
            </span>
          </div>
        )}

        {hasLimit && (
          <div className="mt-2 border-t border-white/[0.06] pt-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400">{planName} Plan Usage</span>
              <span
                className={`font-semibold tabular-nums ${
                  updatedCount >= applicationLimit
                    ? "text-amber-300"
                    : "text-indigo-300"
                }`}
              >
                {updatedCount} / {applicationLimit} used
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full rounded-full ${
                  updatedCount >= applicationLimit
                    ? "bg-gradient-to-r from-amber-400 to-rose-400"
                    : "bg-gradient-to-r from-indigo-500 to-emerald-400"
                }`}
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/dashboard/seeker/applications"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition hover:brightness-110"
        >
          <span>View My Applications</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        {hasLimit && updatedCount >= applicationLimit && (
          <Link
            href="/pricing"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-500/15 px-5 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25"
          >
            <Thunderbolt className="h-3.5 w-3.5" />
            <span>Upgrade Plan</span>
          </Link>
        )}

        <Link
          href={`/jobs/${jobId}`}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.08]"
        >
          <span>Back to Role</span>
        </Link>
      </div>
    </motion.div>
  );
}

function ApplicationLimitCard({
  job,
  applicationsCount,
  applicationLimit,
  planName,
}) {
  const jobId = job.id || job._id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="py-4 text-center sm:py-6"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.08,
          type: "spring",
          stiffness: 360,
          damping: 24,
        }}
        className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/15 text-amber-400 shadow-[0_0_32px_rgba(245,158,11,0.22)]"
      >
        <TriangleExclamation className="h-7 w-7" />
      </motion.div>

      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-300 uppercase">
        Application Limit Reached
      </span>

      <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
        You&apos;ve used all {applicationLimit} applications on {planName}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
        Your <span className="font-semibold text-zinc-200">{planName}</span>{" "}
        plan includes up to{" "}
        <span className="font-semibold text-zinc-200">
          {applicationLimit} job applications
        </span>
        . Upgrade your plan to unlock higher or unlimited applications and
        priority profile placement.
      </p>

      <div className="mx-auto mt-6 max-w-md rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-left text-xs">
        <div className="flex items-center justify-between">
          <span className="text-zinc-400">{planName} Plan Usage</span>
          <span className="font-semibold text-amber-300 tabular-nums">
            {applicationsCount} / {applicationLimit} used
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-400"
          />
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-[11px] text-zinc-500">
          <span>Target Role</span>
          <span className="max-w-[220px] truncate font-medium text-zinc-300">
            {job.title}
          </span>
        </div>
      </div>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/pricing"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-6 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition hover:brightness-110"
        >
          <Thunderbolt className="h-3.5 w-3.5" />
          <span>Upgrade Plan</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        <Link
          href="/dashboard/seeker/applications"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.08]"
        >
          <span>View My Applications</span>
        </Link>

        <Link
          href={`/jobs/${jobId}`}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-transparent px-4 text-xs font-semibold text-zinc-400 transition hover:text-white"
        >
          <span>Back to Role</span>
        </Link>
      </div>
    </motion.div>
  );
}

export default function ApplyJobView({
  job,
  user,
  isSeeker,
  isClosed,
  applicationsCount = 0,
  applicationLimit = 3,
}) {
  const router = useRouter();
  const [coverNote, setCoverNote] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [limitCrossed, setLimitCrossed] = useState(
    applicationsCount >= applicationLimit,
  );
  const [errorMsg, setErrorMsg] = useState("");

  const jobId = job.id || job._id;
  const companyName = job.companyName || job.company || "Company";
  const workMode = job.workMode || (job.isRemote ? "Remote" : "On-site");
  const jobType = job.jobType || job.type || "Full-time";
  const compensation = formatCompensation(job);
  const planName = user?.planName || "Starter";

  const hasLimit = Number.isFinite(applicationLimit);
  const remainingSlots = hasLimit
    ? Math.max(0, applicationLimit - applicationsCount)
    : Infinity;
  const usagePercent = hasLimit
    ? Math.min(100, Math.round((applicationsCount / applicationLimit) * 100))
    : 0;
  const isLastSlot = hasLimit && remainingSlots === 1;

  const resumeFileName = user?.name
    ? `${user.name.toLowerCase().trim().replace(/\s+/g, "_")}_resume.pdf`
    : "Candidate_Resume.pdf";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!isSeeker) {
      setErrorMsg("Only job seeker accounts can submit applications.");
      return;
    }
    if (isClosed) {
      setErrorMsg(
        "This position is closed and no longer accepting applications.",
      );
      return;
    }
    if (applicationsCount >= applicationLimit) {
      setLimitCrossed(true);
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData(e.target);
      const applicationData = Object.fromEntries(formData.entries());
      const res = await newJobApplication(jobId, companyName, applicationData);

      if (res?.limitReached) {
        setLimitCrossed(true);
        return;
      }

      if (!res?.success) {
        setErrorMsg(res?.message || "Could not submit application.");
        return;
      }

      setSubmitted(true);
      router.refresh();
    } catch {
      setErrorMsg("Could not submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative -mt-[84px] min-h-screen bg-[#07070A] pt-32 pb-24 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[400px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <Link
            href={`/jobs/${jobId}`}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to job details</span>
          </Link>
        </FadeInUp>

        {/* Job Summary Header */}
        <FadeInUp delay={0.05}>
          <div className="mt-6 rounded-3xl border border-white/[0.1] bg-[#0F1017]/85 p-6 backdrop-blur-2xl sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">
                  Job Application
                </p>
                <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                  {job.title}
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                  {companyName} · {job.category}
                </p>
              </div>

              <span className="rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 tabular-nums">
                {compensation}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-300">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1">
                <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                {job.location || "Flexible"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1">
                <Briefcase className="h-3.5 w-3.5 text-indigo-400" />
                {workMode} · {jobType}
              </span>
            </div>
          </div>
        </FadeInUp>

        {/* Application Form, Success State, Limit Card, or Role Block */}
        <FadeInUp delay={0.1}>
          <div className="mt-6 rounded-3xl border border-white/[0.09] bg-[#0F1017]/85 p-6 backdrop-blur-2xl sm:p-8">
            {submitted ? (
              <ApplicationSuccessCard
                job={job}
                companyName={companyName}
                portfolioUrl={portfolioUrl}
                updatedCount={applicationsCount + 1}
                applicationLimit={applicationLimit}
                planName={planName}
              />
            ) : !isSeeker ? (
              <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-5 text-sm text-amber-200">
                <div className="flex items-center gap-2 font-semibold text-amber-300">
                  <TriangleExclamation className="h-4 w-4" />
                  <span>Job Seeker Account Required</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-amber-200/80">
                  You are signed in as{" "}
                  <span className="font-semibold">{user?.email}</span> (
                  {user?.role || "non-seeker"}). Only accounts with the{" "}
                  <span className="font-semibold">seeker</span> role can apply
                  to jobs.
                </p>
              </div>
            ) : isClosed ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-zinc-300">
                This job posting is currently closed and no longer accepting
                applications.
              </div>
            ) : limitCrossed ? (
              <ApplicationLimitCard
                job={job}
                applicationsCount={applicationsCount}
                applicationLimit={applicationLimit}
                planName={planName}
              />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Last-Slot Warning Banner */}
                {isLastSlot && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs">
                    <div className="flex items-center gap-2 text-amber-200">
                      <TriangleExclamation className="h-4 w-4 shrink-0 text-amber-400" />
                      <span>
                        This is your{" "}
                        <strong className="font-semibold text-white">
                          last remaining application
                        </strong>{" "}
                        on the {planName} plan ({applicationsCount} of{" "}
                        {applicationLimit} used).
                      </span>
                    </div>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center gap-1 font-semibold text-amber-300 transition hover:text-amber-200"
                    >
                      <span>Upgrade</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                )}

                {/* Candidate Profile Summary + Quota Bar */}
                <div className="rounded-2xl border border-indigo-400/25 bg-indigo-500/10 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                        <FileText className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {user?.name || "Job Seeker"} · {resumeFileName}
                        </p>
                        <p className="text-xs text-zinc-400">{user?.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      {hasLimit ? (
                        <span
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold tabular-nums ${
                            isLastSlot
                              ? "border-amber-400/30 bg-amber-500/15 text-amber-200"
                              : "border-white/10 bg-white/[0.05] text-indigo-200"
                          }`}
                        >
                          {remainingSlots} of {applicationLimit} left
                        </span>
                      ) : (
                        <span className="rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 text-[11px] font-semibold text-indigo-200">
                          {planName} · Unlimited
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                        <CircleCheck className="h-3.5 w-3.5" />
                        Seeker Verified
                      </span>
                    </div>
                  </div>

                  {hasLimit && (
                    <div className="mt-3 border-t border-white/[0.07] pt-3">
                      <div className="flex items-center justify-between text-[11px] text-zinc-400">
                        <span>{planName} Plan Application Quota</span>
                        <span className="tabular-nums">
                          {applicationsCount} / {applicationLimit} used
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          style={{ width: `${usagePercent}%` }}
                          className={`h-full rounded-full transition-all duration-300 ${
                            isLastSlot
                              ? "bg-amber-400"
                              : "bg-gradient-to-r from-indigo-400 to-violet-400"
                          }`}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="portfolioUrl"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Portfolio / GitHub / LinkedIn URL
                  </label>
                  <input
                    id="portfolioUrl"
                    type="url"
                    name="portfolioUrl"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://github.com"
                    className="w-full rounded-xl border border-white/10 bg-[#151722] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="coverLetter"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Cover letter
                  </label>
                  <textarea
                    id="coverLetter"
                    name="coverLetter"
                    rows={5}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder={`Why are you a strong fit for ${job.title} at ${companyName}?`}
                    className="w-full rounded-2xl border border-white/10 bg-[#151722] p-3.5 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
                    required
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                    {errorMsg}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <Link
                    href={`/jobs/${jobId}`}
                    className="inline-flex h-10 items-center rounded-xl border border-white/10 bg-white/[0.04] px-4 text-xs font-semibold text-zinc-300 transition hover:bg-white/[0.08]"
                  >
                    Cancel
                  </Link>
                  <Button
                    type="submit"
                    isLoading={submitting}
                    className="flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-6 text-xs font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45)]"
                  >
                    <Thunderbolt className="h-3.5 w-3.5" />
                    <span>Submit Application</span>
                  </Button>
                </div>
              </form>
            )}
          </div>
        </FadeInUp>
      </div>
    </div>
  );
}
