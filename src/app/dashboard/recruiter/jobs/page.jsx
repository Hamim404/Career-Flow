import React from "react";
import RecruiterJobs from "./RecruiterJobs";
import { getRecruiterJobs } from "@/lib/actions";

const RecruiterJobsPage = async () => {
  const { data: jobs } = await getRecruiterJobs();
  return (
    <div>
      <RecruiterJobs jobs={jobs} />
    </div>
  );
};

export default RecruiterJobsPage;
