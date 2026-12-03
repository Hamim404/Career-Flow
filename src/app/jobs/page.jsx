import BrowseJobsView from "@/components/layout/BrowseJobsView";
import { getAllJobs } from "@/lib/actions";

export default async function BrowseJobsPage() {
  const res = await getAllJobs();
  const jobs = res?.data || [];

  return <BrowseJobsView jobs={jobs} />;
}
