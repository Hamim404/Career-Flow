import { notFound, redirect } from "next/navigation";
import { getJobById, getAllJobs } from "@/lib/actions";
import { getSession } from "@/lib/core/session";
import ApplyJobView from "@/components/layout/ApplyJobView";

const normalizeId = (value) => (value == null ? "" : String(value));

export default async function ApplyJobPage({ params }) {
  const { jobId } = await params;
  const targetId = normalizeId(jobId);
  const applyPath = `/jobs/${targetId}/apply`;

  const user = await getSession();
  if (!user) {
    redirect(`/auth/signin?redirect=${encodeURIComponent(applyPath)}`);
  }

  const [jobRes, allJobsRes] = await Promise.all([
    getJobById(jobId),
    getAllJobs(),
  ]);

  const allJobs = Array.isArray(allJobsRes?.data) ? allJobsRes.data : [];
  const job =
    jobRes?.data ||
    allJobs.find((item) => normalizeId(item._id ?? item.id) === targetId);

  if (!job) {
    notFound();
  }

  const isSeeker = String(user.role || "").toLowerCase() === "seeker";
  const isClosed = String(job.status || "active").toLowerCase() === "closed";

  return (
    <ApplyJobView
      job={{ ...job, _id: normalizeId(job._id ?? job.id) }}
      user={{
        name: user.name || "",
        email: user.email || "",
        role: user.role || "",
      }}
      isSeeker={isSeeker}
      isClosed={isClosed}
    />
  );
}