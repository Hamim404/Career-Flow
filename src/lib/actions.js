import { getSession } from "./core/session";

// New Job Post
export async function newJobPost(jobData) {
  try {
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
          status: "pending",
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
