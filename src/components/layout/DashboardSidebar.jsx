"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutCellsLarge,
  CirclePlus,
  Briefcase,
  Persons,
  Factory,
  CreditCard,
  Gear,
  Bookmark,
  FileText,
  ChartBar,
  Bars,
  Xmark,
  ArrowUpRightFromSquare,
} from "@gravity-ui/icons";
import { motion, AnimatePresence } from "framer-motion";
import { CareerFlowLogo } from "@/components/shared/CareerFlowLogo";



const ROLE_CONFIGS = {
  recruiter: {
    user: {
      name: "Alex Sterling",
      initials: "AS",
      roleLabel: "Recruiter",
      planBadge: "Growth Plan",

    },
    links: [
      {
        label: "Dashboard",
        href: "/dashboard/recruiter",
        icon: LayoutCellsLarge,
      },
      {
        label: "Add Job",
        href: "/dashboard/recruiter/jobs/new",
        icon: CirclePlus,
      },
      {
        label: "Manage Jobs",
        href: "/dashboard/recruiter/jobs",
        icon: Briefcase,
      },
      {
        label: "My Company",
        href: "/dashboard/recruiter/company",
        icon: Factory,
      },
      {
        label: "Billing & Plans",
        href: "/dashboard/recruiter/billing",
        icon: CreditCard,
      },
      { label: "Settings", href: "/dashboard/recruiter/settings", icon: Gear },
    ],
  },
  seeker: {
    user: {
      name: "Alex Rivera",
      initials: "AR",
      roleLabel: "Job Seeker",
      planBadge: "Pro Member",
    },
    links: [
      { label: "Dashboard", href: "/dashboard/seeker", icon: LayoutCellsLarge },
      { label: "Browse Jobs", href: "/dashboard/seeker/jobs", icon: Briefcase },
      { label: "Saved Jobs", href: "/dashboard/seeker/saved", icon: Bookmark },
      {
        label: "My Applications",
        href: "/dashboard/seeker/applications",
        icon: FileText,
      },
      {
        label: "Subscription",
        href: "/dashboard/seeker/billing",
        icon: CreditCard,
      },
      { label: "Settings", href: "/dashboard/seeker/settings", icon: Gear },
    ],
  },
  admin: {
    user: {
      name: "Jordan Vance",
      initials: "JV",
      roleLabel: "Platform Admin",
      planBadge: "Super Admin",
    },
    links: [
      { label: "Overview", href: "/dashboard/admin", icon: ChartBar },
      { label: "Users", href: "/dashboard/admin/users", icon: Persons },
      { label: "Companies", href: "/dashboard/admin/companies", icon: Factory },
      { label: "All Jobs", href: "/dashboard/admin/jobs", icon: Briefcase },
      {
        label: "Payments",
        href: "/dashboard/admin/payments",
        icon: CreditCard,
      },
      { label: "Settings", href: "/dashboard/admin/settings", icon: Gear },
    ],
  },
};

function SidebarContent({ pathname, currentRole, config, onNavigate }) {
  return (
    <div className="flex h-full flex-col justify-between bg-[#0B0C11]/95 p-5 backdrop-blur-2xl">
      <div>
        {/* Brand Header */}
        <div className="px-1 pt-1">
          <CareerFlowLogo size="sm" />
        </div>

        {/* User Profile Glass Card */}
        <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white shadow-md">
              {config.user.initials}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-white">
                {config.user.name}
              </div>
              <div className="text-xs text-zinc-400">
                {config.user.roleLabel}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
            <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-300">
              {config.user.planBadge}
            </span>
            <Link
              href="/pricing"
              onClick={onNavigate}
              className="text-[11px] font-medium text-zinc-400 transition hover:text-white"
            >
              Upgrade
            </Link>
          </div>
        </div>

        {/* Primary Navigation Links */}
        <nav className="mt-6 space-y-1">
          {config.links.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "border border-indigo-400/30 bg-indigo-500/15 text-white shadow-[0_0_20px_rgba(99,102,241,0.18)]"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-indigo-400" : "text-zinc-500"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom UI Role Switcher & Public Site Link */}
      <div className="space-y-3 border-t border-white/[0.07] pt-4">
        <div>
          <div className="mb-1.5 px-1 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
            Switch UI Role Preview
          </div>
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/[0.08] bg-[#12131B] p-1 text-[11px] font-semibold">
            {[
              { key: "seeker", label: "Seeker", href: "/dashboard/seeker" },
              {
                key: "recruiter",
                label: "Recruiter",
                href: "/dashboard/recruiter/jobs/new",
              },
              { key: "admin", label: "Admin", href: "/dashboard/admin" },
            ].map((tab) => (
              <Link
                key={tab.key}
                href={tab.href}
                onClick={onNavigate}
                className={`rounded-lg py-1.5 text-center transition ${
                  currentRole === tab.key
                    ? "bg-indigo-500 text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-zinc-400 transition hover:border-white/15 hover:text-white"
        >
          <span>Back to Public Site</span>
          <ArrowUpRightFromSquare className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentRole = pathname?.includes("/dashboard/admin")
    ? "admin"
    : pathname?.includes("/dashboard/seeker")
      ? "seeker"
      : "recruiter";

  const config = ROLE_CONFIGS[currentRole];

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/[0.07] lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent
            pathname={pathname}
            currentRole={currentRole}
            config={config}
          />
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/[0.08] bg-[#0B0C11]/90 px-4 backdrop-blur-xl lg:hidden">
        <CareerFlowLogo size="sm" />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open Dashboard Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200"
        >
          <Bars className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Slide-Out Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="relative z-10 h-full w-72 border-r border-white/10"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close Menu"
                className="absolute top-4 right-4 z-20 rounded-lg border border-white/10 bg-white/[0.05] p-1.5 text-zinc-300"
              >
                <Xmark className="h-4 w-4" />
              </button>
              <SidebarContent
                pathname={pathname}
                currentRole={currentRole}
                config={config}
                onNavigate={() => setMobileOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
