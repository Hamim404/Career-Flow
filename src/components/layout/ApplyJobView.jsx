"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  FileText,
  CircleCheck,
  TriangleExclamation,
  Thunderbolt,
} from "@gravity-ui/icons";
import { FadeInUp } from "@/components/motion/MotionPrimitives";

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

export default function ApplyJobView({
  job,
  user,
  isSeeker,
  isClosed,
}) {
  const router = useRouter();
  const [coverNote, setCoverNote] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const companyName = job.companyName || job.company || "Company";
  const workMode = job.workMode || (job.isRemote ? "Remote" : "On-site");
  const jobType = job.jobType || job.type || "Full-time";
  const compensation = formatCompensation(job);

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
      setErrorMsg("This position is closed and no longer accepting applications.");
      return;
    }

    setSubmitting(true);
    try {
      // Connect your application server action / API route here:
      // const res = await submitJobApplication({ jobId: job._id, coverNote, portfolioUrl });
      router.push("/dashboard/seeker/applications");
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
            href={`/jobs/${job._id}`}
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

        {/* Application Form or Role Block */}
        <FadeInUp delay={0.1}>
          <div className="mt-6 rounded-3xl border border-white/[0.09] bg-[#0F1017]/85 p-6 backdrop-blur-2xl sm:p-8">
            {!isSeeker ? (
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
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Candidate Profile Summary */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-400/25 bg-indigo-500/10 p-4">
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
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                    <CircleCheck className="h-3.5 w-3.5" />
                    Seeker Verified
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="portfolioUrl"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Portfolio / GitHub / LinkedIn URL (Optional)
                  </label>
                  <input
                    id="portfolioUrl"
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://github.com/your-username"
                    className="w-full rounded-xl border border-white/10 bg-[#151722] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="coverNote"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Cover Note (Optional)
                  </label>
                  <textarea
                    id="coverNote"
                    rows={5}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder={`Why are you a strong fit for ${job.title} at ${companyName}?`}
                    className="w-full rounded-2xl border border-white/10 bg-[#151722] p-3.5 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                    {errorMsg}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <Button
                    as={Link}
                    href={`/jobs/${job._id}`}
                    className="h-10 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-xs font-semibold text-zinc-300"
                  >
                    Cancel
                  </Button>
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