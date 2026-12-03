import { getSession } from "./core/session";

// New Job Post
export async function newJobPost(jobData) {
  //if user is not signed in, return an error
  try {
    const user = await getSession();
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to post a job.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/jobs`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jobData),
      },
    );
    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error posting job:", error);
    throw error;
  }
}
// Add New Company
export async function addNewCompany(companyData) {
  try {
    const user = await getSession();
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to register a company.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/companies`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...companyData,
          recruiterId: user.id, // always taken from the session, never from the client
          recruiterEmail: user.email, // optional: your admin table shows the recruiter email
          status: "active", // optional: default status for new companies
        }),
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message:
          result?.message || result?.error || "Failed to register company.",
      };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error adding company:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}
// Update Company Profile
export async function updateCompanyProfile(companyId, updatedData) {
  try {
    const user = await getSession();
    if (!user) {
      return { success: false, message: "You must be signed in to update your company profile." };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/companies/${companyId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...updatedData, recruiterId: user.id }),
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return { success: false, message: result?.message || "Failed to update company." };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating company profile:", error);
    return { success: false, message: "Could not reach the server. Please try again." };
  }
}
// Get Companies for Recruiter
export async function getRecruiterCompanies() {
  try {
    const user = await getSession();
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to view your companies.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/companies?recruiterId=${user.id}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      },
    );
    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message:
          result?.message || result?.error || "Failed to fetch companies.",
      };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching companies:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}
//Get All Jobs
export async function getAllJobs() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/jobs`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      },
    );
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        message: result?.message || result?.error || "Failed to fetch jobs.",
      };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}
// Get Job by ID
export async function getJobById(jobId) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/jobs/${jobId}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      },
    );
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        message: result?.message || result?.error || "Failed to fetch job.",
      };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching job:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}

// Get Jobs for Recruiter
export async function getRecruiterJobs() {
  try {
    const user = await getSession();
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to view your jobs.",
      };
    }
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/jobs?recruiterId=${user.id}`,
    );
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      return {
        success: false,
        message: result?.message || result?.error || "Failed to fetch jobs.",
      };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}
