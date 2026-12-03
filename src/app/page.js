import HomePageView from "@/components/layout/HomePageView";
import { getAllJobs } from "@/lib/actions";

export default async function HomePage() {
  const res = await getAllJobs();
  const featuredJobs = res?.data || [];

  return <HomePageView featuredJobs={featuredJobs} />;
}
