"use client";

import { useState, useMemo } from "react";
import {
  Persons,
  Magnifier,
  ShieldCheck,
  TrashBin,
  CircleCheck,
  CircleExclamation,
} from "@gravity-ui/icons";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCardLift,
} from "@/components/motion/MotionPrimitives";
import { GlassToast } from "@/components/shared/GlassToast";
import { updateUserByAdmin, deleteUserByAdmin } from "@/lib/actions";

const ROLE_TABS = ["All", "Seeker", "Recruiter", "Admin"];

const PLAN_OPTIONS = [
  { value: "seeker-starter", label: "Seeker Starter" },
  { value: "seeker-pro", label: "Seeker Pro" },
  { value: "seeker-premium", label: "Seeker Premium" },
  { value: "recruiter-starter", label: "Recruiter Starter" },
  { value: "recruiter-growth", label: "Recruiter Growth" },
  { value: "recruiter-enterprise", label: "Recruiter Enterprise" },
];

function getInitials(name = "U") {
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "U";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function formatJoinedDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export default function AdminUsersView({
  initialUsers = [],
  currentAdminId = "",
}) {
  const normalized = useMemo(
    () =>
      (Array.isArray(initialUsers) ? initialUsers : []).map((u) => {
        const role = String(u.role || "seeker").toLowerCase();
        const defaultPlan =
          role === "recruiter" ? "recruiter-starter" : "seeker-starter";

        return {
          id: String(u._id ?? u.id ?? ""),
          name: u.name || "Unnamed User",
          email: u.email || "",
          role,
          plan: String(u.plan || defaultPlan).toLowerCase(),
          status: String(u.status || "active").toLowerCase(),
          createdAt: u.createdAt || null,
        };
      }),
    [initialUsers],
  );

  const [users, setUsers] = useState(normalized);
  const [roleFilter, setRoleFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState("");
  const [toast, setToast] = useState(null);

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      const matchesRole =
        roleFilter === "All" || u.role === roleFilter.toLowerCase();
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.plan.toLowerCase().includes(q);
      return matchesRole && matchesQuery;
    });
  }, [users, roleFilter, query]);

  const counts = useMemo(
    () => ({
      total: users.length,
      seekers: users.filter((u) => u.role === "seeker").length,
      recruiters: users.filter((u) => u.role === "recruiter").length,
      paid: users.filter(
        (u) =>
          u.plan &&
          !u.plan.endsWith("starter") &&
          u.plan !== "free",
      ).length,
    }),
    [users],
  );

  const handleFieldUpdate = async (user, field, value) => {
    if (!user.id || busyId) return;
    setBusyId(user.id);

    const previous = users;
    setUsers((prev) =>
      prev.map((item) =>
        item.id === user.id ? { ...item, [field]: value } : item,
      ),
    );

    const res = await updateUserByAdmin(user.id, {
      [field]: value,
      email: user.email,
    });
    setBusyId("");

    if (!res?.success) {
      setUsers(previous);
      setToast({
        type: "error",
        title: "Update Failed",
        message: res?.message || `Could not update ${user.name}.`,
      });
      return;
    }

    setToast({
      type: "success",
      title: "Account Updated",
      message: `${user.name}'s ${field} is now set to "${value}".`,
    });
  };

  const handleDeleteUser = async (user) => {
    if (!user.id || busyId || user.id === currentAdminId) return;
    setBusyId(user.id);

    const previous = users;
    setUsers((prev) => prev.filter((item) => item.id !== user.id));

    const res = await deleteUserByAdmin(user.id);
    setBusyId("");

    if (!res?.success) {
      setUsers(previous);
      setToast({
        type: "error",
        title: "Delete Failed",
        message: res?.message || `Could not remove ${user.name}.`,
      });
      return;
    }

    setToast({
      type: "success",
      title: "User Removed",
      message: `${user.name} has been deleted from the platform.`,
    });
  };

  return (
    <div className="space-y-8 pb-16">
      <GlassToast toast={toast} onClose={() => setToast(null)} />

      {/* Header */}
      <FadeInUp>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>User Directory &amp; Access Control</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Manage Platform Users
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Inspect registered accounts, adjust workspace roles or
              subscription tiers, and manage account access.
            </p>
          </div>
        </div>
      </FadeInUp>

      {/* Summary KPI Row */}
      <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Users", value: counts.total, delta: "All registered" },
          { label: "Job Seekers", value: counts.seekers, delta: "Candidate accounts" },
          { label: "Recruiters", value: counts.recruiters, delta: "Hiring teams" },
          { label: "Upgraded Plans", value: counts.paid, delta: "Pro / Growth / Enterprise" },
        ].map((stat) => (
          <StaggerItem key={stat.label}>
            <HoverCardLift className="flex h-36 flex-col justify-between rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#13141D]/90 to-[#0C0D13]/90 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-indigo-400">
                  <Persons className="h-4 w-4" />
                </span>
                <span className="text-[11px] font-medium text-zinc-500">
                  {stat.delta}
                </span>
              </div>
              <div>
                <div className="text-xs font-medium text-zinc-400">
                  {stat.label}
                </div>
                <div className="mt-1 text-2xl font-bold text-white tabular-nums">
                  {stat.value}
                </div>
              </div>
            </HoverCardLift>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Search & Role Filter Strip */}
      <FadeInUp delay={0.08}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex h-11 flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-[#101119]/90 px-4 backdrop-blur-xl focus-within:border-indigo-500/60">
            <Magnifier className="h-4 w-4 shrink-0 text-indigo-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, email, or plan..."
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ROLE_TABS.map((tab) => {
              const count =
                tab === "All"
                  ? users.length
                  : users.filter((u) => u.role === tab.toLowerCase()).length;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRoleFilter(tab)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    roleFilter === tab
                      ? "border-indigo-400/50 bg-indigo-500/20 text-white"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                  }`}
                >
                  <span>{tab}</span>
                  <span className="rounded-full bg-white/[0.08] px-1.5 py-0.2 text-[10px] text-zinc-300 tabular-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* Users Table */}
      <FadeInUp delay={0.12}>
        {filteredUsers.length === 0 ? (
          <div className="rounded-3xl border border-white/[0.08] bg-[#0F1017]/80 p-12 text-center backdrop-blur-2xl">
            <p className="text-sm font-semibold text-white">No users found</p>
            <p className="mt-1 text-xs text-zinc-400">
              Try adjusting your search query or switching to another role tab.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0F1017]/80 backdrop-blur-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.07] bg-white/[0.02] text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Subscription Plan</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Joined</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm">
                  {filteredUsers.map((user) => {
                    const isSelf = user.id === currentAdminId;
                    const isBusy = busyId === user.id;
                    const isSuspended = user.status === "suspended";

                    return (
                      <tr
                        key={user.id}
                        className="transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-xs font-bold text-indigo-300">
                              {getInitials(user.name)}
                            </span>
                            <div>
                              <div className="flex items-center gap-2 font-semibold text-white">
                                <span>{user.name}</span>
                                {isSelf && (
                                  <span className="rounded-md border border-indigo-400/30 bg-indigo-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-300">
                                    You
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-zinc-400">
                                {user.email}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Role Selector */}
                        <td className="px-6 py-4">
                          <select
                            aria-label={`Change role for ${user.name}`}
                            disabled={isSelf || isBusy}
                            value={user.role}
                            onChange={(e) =>
                              handleFieldUpdate(user, "role", e.target.value)
                            }
                            className="rounded-xl border border-white/10 bg-[#141622] px-3 py-1.5 text-xs font-semibold text-zinc-200 capitalize focus:border-indigo-500/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <option value="seeker">Seeker</option>
                            <option value="recruiter">Recruiter</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>

                        {/* Plan Selector */}
                        <td className="px-6 py-4">
                          <select
                            aria-label={`Change plan for ${user.name}`}
                            disabled={isBusy}
                            value={user.plan}
                            onChange={(e) =>
                              handleFieldUpdate(user, "plan", e.target.value)
                            }
                            className="rounded-xl border border-white/10 bg-[#141622] px-3 py-1.5 text-xs font-semibold text-zinc-200 focus:border-indigo-500/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {!PLAN_OPTIONS.some((p) => p.value === user.plan) && (
                              <option value={user.plan}>{user.plan}</option>
                            )}
                            {PLAN_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </td>

                        {/* Status Pill */}
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
                              isSuspended
                                ? "border-amber-400/30 bg-amber-500/15 text-amber-300"
                                : "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                            }`}
                          >
                            {isSuspended ? (
                              <CircleExclamation className="h-3 w-3" />
                            ) : (
                              <CircleCheck className="h-3 w-3" />
                            )}
                            {user.status}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-xs text-zinc-400 tabular-nums">
                          {formatJoinedDate(user.createdAt)}
                        </td>

                        {/* Suspend / Delete Actions */}
                        <td className="px-6 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              disabled={isSelf || isBusy}
                              onClick={() =>
                                handleFieldUpdate(
                                  user,
                                  "status",
                                  isSuspended ? "active" : "suspended",
                                )
                              }
                              className={`inline-flex h-8 items-center rounded-lg border px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 ${
                                isSuspended
                                  ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                                  : "border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
                              }`}
                            >
                              {isSuspended ? "Activate" : "Suspend"}
                            </button>

                            <button
                              type="button"
                              disabled={isSelf || isBusy}
                              onClick={() => handleDeleteUser(user)}
                              aria-label={`Delete ${user.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-rose-500/40 hover:bg-rose-500/15 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-45"
                            >
                              <TrashBin className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </FadeInUp>
    </div>
  );
}