import { notFound } from "next/navigation";
import { getJobById, getAllJobs } from "@/lib/actions";
import JobDetailsView from "@/components/layout/JobDetailsView";
import { getSession } from "@/lib/core/session";

const normalizeId = (value) => (value == null ? "" : String(value));

function getSimilarJobs(currentJob, allJobs, limit = 3) {
  const currentId = normalizeId(currentJob._id ?? currentJob.id);
  const currentSkills = new Set(
    (currentJob.skills || []).map((s) => String(s).toLowerCase()),
  );

  return allJobs
    .filter((item) => {
      const id = normalizeId(item._id ?? item.id);
      if (!id || id === currentId) return false;
      if (String(item.status || "active").toLowerCase() === "closed") return false;
      return true;
    })
    .map((item) => {
      let score = 0;
      if (item.category && item.category === currentJob.category) score += 3;
      if (item.companyName && item.companyName === currentJob.companyName) score += 2;
      if (item.jobType && item.jobType === currentJob.jobType) score += 1;

      for (const skill of item.skills || []) {
        if (currentSkills.has(String(skill).toLowerCase())) score += 1;
      }

      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}

export default async function JobDetailsPage({ params }) {
  const { jobId } = await params;
  const targetId = normalizeId(jobId);

  const [jobRes, allJobsRes, user] = await Promise.all([
    getJobById(jobId),
    getAllJobs(),
    getSession(),
  ]);

  const allJobs = Array.isArray(allJobsRes?.data) ? allJobsRes.data : [];
  const rawJob =
    jobRes?.data ||
    allJobs.find((item) => normalizeId(item._id ?? item.id) === targetId);

  if (!rawJob) {
    notFound();
  }

  const job = {
    ...rawJob,
    _id: normalizeId(rawJob._id ?? rawJob.id),
  };

  const similarJobs = getSimilarJobs(job, allJobs, 3);

  return (
    <JobDetailsView
      job={job}
      similarJobs={similarJobs}
      user={user}
    />
  );
}