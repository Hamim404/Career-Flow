import { redirect } from "next/navigation";
import { getSession } from "@/lib/core/session";
import AdminUsersView from "@/components/layout/AdminUsersView";

async function fetchUsers() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/users`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
  } catch {
    return [];
  }
}

export default async function AdminUsersPage() {
  const currentUser = await getSession();
  if (!currentUser) {
    redirect("/auth/signin?redirect=/dashboard/admin/users");
  }
  if (String(currentUser.role || "").toLowerCase() !== "admin") {
    redirect("/unauthorized");
  }

  const users = await fetchUsers();

  return (
    <AdminUsersView
      initialUsers={users}
      currentAdminId={String(currentUser.id || currentUser._id || "")}
    />
  );
}