import { redirect } from "next/navigation";
import { getSession } from "@/lib/core/session";
import { getSeekerApplications, getAllJobs } from "@/lib/actions";
import SeekerDashboardView from "@/components/layout/SeekerDashboardView";

const normalizeId = (value) => (value == null ? "" : String(value));

export default async function SeekerDashboardPage() {
  const user = await getSession();
  if (!user) {
    redirect("/auth/signin?redirect=/dashboard/seeker");
  }

  const [appsRes, jobsRes] = await Promise.all([
    getSeekerApplications(),
    getAllJobs(),
  ]);

  const applications = Array.isArray(appsRes?.data) ? appsRes.data : [];
  const allJobs = Array.isArray(jobsRes?.data) ? jobsRes.data : [];

  const jobsById = new Map(
    allJobs.map((job) => [normalizeId(job._id ?? job.id), job]),
  );

  // Join each application with its corresponding job details
  const enrichedApplications = applications
    .map((app) => {
      const jobId = normalizeId(app.jobId);
      const job = jobsById.get(jobId) || {};
      return {
        id: normalizeId(app._id ?? app.id),
        jobId,
        role: app.jobTitle || job.title || "Untitled Role",
        company:
          app.companyName || job.companyName || job.company || "Company",
        location: job.location
          ? `${job.location}${job.workMode ? ` · ${job.workMode}` : ""}`
          : job.workMode || "Flexible",
        salary: job.salary || "",
        minSalary: job.minSalary ?? null,
        maxSalary: job.maxSalary ?? null,
        currency: job.currency || "$",
        frequency: job.frequency || "",
        appliedAt: app.createdAt || app.appliedAt || null,
        status: app.status || "Under Review",
      };
    })
    .sort((a, b) => {
      const dateA = a.appliedAt ? new Date(a.appliedAt).getTime() : 0;
      const dateB = b.appliedAt ? new Date(b.appliedAt).getTime() : 0;
      return dateB - dateA;
    });

  const rawPlan = String(user.plan || "seeker-starter").toLowerCase();
  const isStarterPlan =
    !rawPlan || rawPlan === "seeker-starter" || rawPlan === "free";
  const applicationLimit = isStarterPlan ? 3 : Infinity;

  return (
    <SeekerDashboardView
      user={{
        name: user.name || "Job Seeker",
        email: user.email || "",
        plan: rawPlan,
      }}
      applications={enrichedApplications}
      applicationLimit={applicationLimit}
      totalOpenJobs={allJobs.filter(
        (j) => String(j.status || "active").toLowerCase() !== "closed",
      ).length}
    />
  );
}