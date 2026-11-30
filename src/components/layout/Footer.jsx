"use client";

import Link from "next/link";
import { CareerFlowLogo } from "@/components/shared/CareerFlowLogo";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Job Discovery", href: "/jobs" },
      { label: "Verified Companies", href: "/companies" },
      { label: "Salary Benchmarks", href: "/pricing" },
      { label: "Seeker Workspace", href: "/dashboard/seeker" },
    ],
  },
  {
    title: "For Employers",
    links: [
      { label: "Post a Job Free", href: "/dashboard/recruiter/jobs/new" },
      { label: "Recruiter Plans", href: "/pricing" },
      { label: "Applicant Tracking", href: "/dashboard/recruiter" },
      { label: "Company Verification", href: "/dashboard/recruiter/company" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Pricing & FAQ", href: "/pricing" },
      { label: "Candidate Guide", href: "/jobs" },
      { label: "Admin Console", href: "/dashboard/admin" },
      { label: "Support Center", href: "/pricing#faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#07070A] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Brand Column */}
          <div className="space-y-4 lg:col-span-5">
            <CareerFlowLogo />
            <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
              The modern talent marketplace built for ambitious job seekers and
              high-velocity hiring teams.
            </p>
          </div>

          {/* Right Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-4">
                <h4 className="text-sm font-semibold text-white">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-zinc-500 transition-colors hover:text-zinc-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-white/[0.06] pt-8 sm:flex-row">
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {[
              { name: "X", symbol: "𝕏" },
              { name: "GitHub", symbol: "GH" },
              { name: "LinkedIn", symbol: "in" },
            ].map((social, idx) => (
              <Link
                key={social.name}
                href="#"
                aria-label={social.name}
                className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition ${
                  idx === 1
                    ? "border-indigo-500/40 bg-indigo-500/20 text-indigo-300"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {social.symbol}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-600">
            <span>Copyright © {new Date().getFullYear()} CareerFlow Inc.</span>
            <Link href="#" className="transition hover:text-zinc-400">
              Terms & Policy
            </Link>
            <Link href="#" className="transition hover:text-zinc-400">
              Privacy Guideline
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
