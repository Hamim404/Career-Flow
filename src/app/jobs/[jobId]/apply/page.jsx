import { notFound, redirect } from "next/navigation";
import {
  getJobById,
  getAllJobs,
  getSeekerApplications,
  getPlanById,
} from "@/lib/actions";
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

  const isSeeker = String(user.role || "").toLowerCase() === "seeker";

  // Normalize user's plan ID (defaults to "seeker-starter" if unset or "free")
  const rawPlan = String(user.plan || "seeker-starter").toLowerCase().trim();
  const planId =
    !rawPlan || rawPlan === "free" || rawPlan === "starter"
      ? "seeker-starter"
      : rawPlan;

  const [jobRes, allJobsRes, appsRes, planRes] = await Promise.all([
    getJobById(jobId),
    getAllJobs(),
    isSeeker ? getSeekerApplications() : Promise.resolve({ data: [] }),
    getPlanById(planId),
  ]);

  const allJobs = Array.isArray(allJobsRes?.data) ? allJobsRes.data : [];
  const rawJob =
    jobRes?.data ||
    allJobs.find((item) => normalizeId(item._id ?? item.id) === targetId);

  if (!rawJob) {
    notFound();
  }

  const normalizedJobId = normalizeId(rawJob._id ?? rawJob.id);
  const job = {
    ...rawJob,
    id: normalizedJobId,
    _id: normalizedJobId,
  };

  // Extract plan document (handles either single object or array response from /api/plans)
  const rawPlanData = planRes?.data;
  const planDoc = Array.isArray(rawPlanData)
    ? rawPlanData.find((p) => String(p.id).toLowerCase() === planId) || rawPlanData[0]
    : rawPlanData?.data || rawPlanData;

  const planName = planDoc?.name || "Starter";
  const rawMaxLimit =
    planDoc?.maxLimit !== undefined ? Number(planDoc.maxLimit) : 3;

  // -1 in MongoDB represents Unlimited
  const applicationLimit = rawMaxLimit < 0 ? Infinity : rawMaxLimit;

  const applications = Array.isArray(appsRes?.data) ? appsRes.data : [];
  const isClosed = String(job.status || "active").toLowerCase() === "closed";

  return (
    <ApplyJobView
      job={job}
      user={{
        name: user.name || "",
        email: user.email || "",
        role: user.role || "",
        plan: planId,
        planName,
      }}
      isSeeker={isSeeker}
      isClosed={isClosed}
      applicationsCount={applications.length}
      applicationLimit={applicationLimit}
    />
  );
}
