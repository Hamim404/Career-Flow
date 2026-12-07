import { redirect } from "next/navigation";
import { getSession } from "@/lib/core/session";
import { getSeekerApplications, getAllJobs } from "@/lib/actions";
import SeekerApplicationsView from "@/components/layout/SeekerApplicationsView";

const normalizeId = (value) => (value == null ? "" : String(value));

export default async function SeekerApplicationsPage() {
  const user = await getSession();
  if (!user) {
    redirect("/auth/signin?redirect=/dashboard/seeker/applications");
  }

  const [appsRes, jobsRes] = await Promise.all([
    getSeekerApplications(),
    getAllJobs(),
  ]);

  const rawApplications = Array.isArray(appsRes?.data) ? appsRes.data : [];
  const allJobs = Array.isArray(jobsRes?.data) ? jobsRes.data : [];

  const jobsById = new Map(
    allJobs.map((job) => [normalizeId(job._id ?? job.id), job]),
  );

  const applications = rawApplications
    .map((app) => {
      const jobId = normalizeId(app.jobId);
      const job = jobsById.get(jobId) || {};

      return {
        id: normalizeId(app._id ?? app.id),
        jobId,
        role: app.jobTitle || job.title || "Untitled Role",
        company:
          app.companyName || job.companyName || job.company || "Company",
        appliedDate: app.createdAt || app.appliedAt || null,
        salary: job.salary || "",
        minSalary: job.minSalary ?? null,
        maxSalary: job.maxSalary ?? null,
        currency: job.currency || "$",
        frequency: job.frequency || "",
        status: app.status || "Applied",
      };
    })
    .sort((a, b) => {
      const dateA = a.appliedDate ? new Date(a.appliedDate).getTime() : 0;
      const dateB = b.appliedDate ? new Date(b.appliedDate).getTime() : 0;
      return dateB - dateA;
    });

  const rawPlan = String(user.plan || "seeker-starter").toLowerCase();
  const isStarterPlan =
    !rawPlan || rawPlan === "seeker-starter" || rawPlan === "free";
  const applicationLimit = isStarterPlan ? 3 : Infinity;

  return (
    <SeekerApplicationsView
      initialApplications={applications}
      applicationLimit={applicationLimit}
      plan={rawPlan}
    />
  );
}