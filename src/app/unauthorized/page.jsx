import { getSession } from "@/lib/core/session";
import UnauthorizedView from "@/components/layout/UnauthorizedView";

export const metadata = {
  title: "Access Restricted | CareerFlow",
  description: "You do not have permission to view this page.",
};

export default async function UnauthorizedPage() {
  const user = await getSession().catch(() => null);

  return (
    <UnauthorizedView
      user={
        user
          ? {
              name: user.name || "",
              email: user.email || "",
              role: user.role || "",
            }
          : null
      }
    />
  );
}