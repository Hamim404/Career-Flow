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
// New Application
export async function newJobApplication(jobId, companyName, applicationData) {
  try {
    const user = await getSession();
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to apply for this job.",
      };
    }
    if (String(user.role || "").toLowerCase() !== "seeker") {
      return {
        success: false,
        message: "Only job seeker accounts can submit applications.",
      };
    }

    // 1. Resolve user's active plan limit dynamically
    const rawPlan = String(user.plan || "seeker-starter")
      .toLowerCase()
      .trim();
    const planId =
      !rawPlan || rawPlan === "free" || rawPlan === "starter"
        ? "seeker-starter"
        : rawPlan;

    const [planRes, appsRes] = await Promise.all([
      getPlanById(planId),
      getSeekerApplications(),
    ]);

    const rawPlanData = planRes?.data;
    const planDoc = Array.isArray(rawPlanData)
      ? rawPlanData.find((p) => String(p.id).toLowerCase() === planId) ||
        rawPlanData[0]
      : rawPlanData?.data || rawPlanData;

    const maxLimit =
      planDoc?.maxLimit !== undefined ? Number(planDoc.maxLimit) : 3;

    const existingApps = Array.isArray(appsRes?.data) ? appsRes.data : [];

    // 2. Prevent duplicate application to the same role
    const alreadyApplied = existingApps.some(
      (app) => String(app.jobId) === String(jobId),
    );
    if (alreadyApplied) {
      return {
        success: false,
        message: "You have already applied to this position.",
      };
    }

    // 3. Enforce plan quota (maxLimit < 0 means unlimited)
    if (maxLimit >= 0 && existingApps.length >= maxLimit) {
      return {
        success: false,
        limitReached: true,
        message: `You have reached your ${planDoc?.name || "Starter"} plan limit of ${maxLimit} applications.`,
      };
    }

    // 4. Submit application to backend API
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/applications`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...applicationData,
          jobId,
          companyName,
          seekerId: user.id,
          applicationId: user.id,
          applicationName: user.name,
          applicationEmail: user.email,
          status: "Applied",
        }),
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message:
          result?.message || result?.error || "Failed to submit application.",
      };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error submitting job application:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}

// Get Seeker Applications
export async function getSeekerApplications() {
  try {
    const user = await getSession();
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to view your applications.",
      };
    }
    if (user.role !== "seeker") {
      return {
        success: false,
        message: "Only job seekers can view seeker applications.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/applications?applicationId=${user.id}`,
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
          result?.message || result?.error || "Failed to fetch applications.",
      };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching seeker applications:", error);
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
      return {
        success: false,
        message: "You must be signed in to update your company profile.",
      };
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
      return {
        success: false,
        message: result?.message || "Failed to update company.",
      };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating company profile:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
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
// Withdraw / Delete Seeker Application
export async function withdrawSeekerApplication(applicationId) {
  try {
    const user = await getSession();
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to withdraw an application.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/applications/${applicationId}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message:
          result?.message || result?.error || "Failed to withdraw application.",
      };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error withdrawing application:", error);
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

// Get Plans by PlanID

export async function getPlanById(planId) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/plans?planId=${planId}`,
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

// Create Subscription Record
export async function createSubscription(subscriptionData) {
  try {
    const user = await getSession();
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to record a subscription.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/subscription`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...subscriptionData,
          userId: subscriptionData?.userId || user.id,
          email: subscriptionData?.email || user.email,
          status: subscriptionData?.status || "active",
        }),
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message:
          result?.message || result?.error || "Failed to save subscription.",
      };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error creating subscription:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}

// Update User Plan
export async function updateUserPlan(userId, plan, email = "") {
  try {
    const user = await getSession().catch(() => null);
    const targetId = userId || user?.id || "by-email";
    const targetEmail = email || user?.email || "";

    if (!plan || (!userId && !targetEmail)) {
      return {
        success: false,
        message: "Missing user identifier or plan.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/user/${targetId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan,
          email: targetEmail,
        }),
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("Backend PATCH /api/user failed:", response.status, result);
      return {
        success: false,
        message:
          result?.message || result?.error || "Failed to update user plan.",
      };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating user plan:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}

// admin
// Admin: Update User Role, Plan, or Status
export async function updateUserByAdmin(userId, updates) {
  try {
    const admin = await getSession();
    if (!admin || String(admin.role || "").toLowerCase() !== "admin") {
      return {
        success: false,
        message: "Only administrators can modify user accounts.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/user/${userId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message: result?.message || result?.error || "Failed to update user.",
      };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating user:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}

// Admin: Delete User Account
export async function deleteUserByAdmin(userId) {
  try {
    const admin = await getSession();
    if (!admin || String(admin.role || "").toLowerCase() !== "admin") {
      return {
        success: false,
        message: "Only administrators can delete user accounts.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/user/${userId}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      },
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message: result?.message || result?.error || "Failed to delete user.",
      };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error deleting user:", error);
    return {
      success: false,
      message: "Could not reach the server. Please try again.",
    };
  }
}
