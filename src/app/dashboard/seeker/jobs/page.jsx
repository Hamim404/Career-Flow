import SeekerBrowseJobsView from "@/components/layout/SeekerBrowseJobsView";
import { getAllJobs, getSeekerApplications } from "@/lib/actions";

export default async function SeekerBrowseJobsPage() {
  const [jobsRes, appsRes] = await Promise.all([
    getAllJobs(),
    getSeekerApplications(),
  ]);

  const jobs = Array.isArray(jobsRes?.data) ? jobsRes.data : [];
  const applications = Array.isArray(appsRes?.data) ? appsRes.data : [];
  const appliedJobIds = applications.map((app) => String(app.jobId || ""));

  return <SeekerBrowseJobsView jobs={jobs} appliedJobIds={appliedJobIds} />;
}
