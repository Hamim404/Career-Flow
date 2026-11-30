"use client";

import {
  CircleCheck,
  Clock,
  CircleXmark,
  Star,
  Briefcase,
  ShieldCheck,
} from "@gravity-ui/icons";

const STATUS_STYLES = {
  // Application Stages
  Applied: {
    classes: "border-sky-500/30 bg-sky-500/15 text-sky-300",
    icon: Clock,
  },
  "Under Review": {
    classes: "border-indigo-500/30 bg-indigo-500/15 text-indigo-300",
    icon: Briefcase,
  },
  Shortlisted: {
    classes: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
    icon: Star,
  },
  Offered: {
    classes: "border-amber-500/30 bg-amber-500/15 text-amber-300",
    icon: CircleCheck,
  },
  Rejected: {
    classes: "border-rose-500/30 bg-rose-500/15 text-rose-300",
    icon: CircleXmark,
  },

  // Company / Job / Payment Statuses
  Approved: {
    classes: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
    icon: ShieldCheck,
  },
  Active: {
    classes: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
    icon: CircleCheck,
  },
  Pending: {
    classes: "border-amber-500/30 bg-amber-500/15 text-amber-300",
    icon: Clock,
  },
  Closed: {
    classes: "border-zinc-500/30 bg-zinc-500/15 text-zinc-400",
    icon: CircleXmark,
  },
  Paid: {
    classes: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
    icon: CircleCheck,
  },
};

export function StatusBadge({ status = "Active", size = "sm" }) {
  const config = STATUS_STYLES[status] || {
    classes: "border-white/15 bg-white/[0.06] text-zinc-300",
    icon: CircleCheck,
  };
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold backdrop-blur-md ${
        size === "xs" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"
      } ${config.classes}`}
    >
      <Icon className={size === "xs" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      <span>{status}</span>
    </span>
  );
}
