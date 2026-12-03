import CompanyClient from "@/components/layout/CompanyClient";
import { getRecruiterCompanies } from "@/lib/actions";

export default async function RecruiterCompanyPage() {
  const res = await getRecruiterCompanies();

  const rawData = res?.data;
  const companies = Array.isArray(rawData)
    ? rawData
    : Array.isArray(rawData?.companies)
      ? rawData.companies
      : rawData && typeof rawData === "object" && (rawData._id || rawData.name)
        ? [rawData]
        : [];

  const firstCompany = res?.success ? companies[0] || null : null;
  const company = firstCompany
    ? {
        ...firstCompany,
        _id: firstCompany._id ? String(firstCompany._id) : undefined,
      }
    : null;

  const error = res?.success ? "" : res?.message || "Failed to load company profile.";

  return <CompanyClient company={company} error={error} />;
}