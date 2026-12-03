"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";

import { motion } from "framer-motion";
import {
  HERO_TRENDING,
  PLATFORM_STATS,
  PLATFORM_FEATURES,
  PRICING_PLANS,
} from "@/lib/careerFlowData";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  HoverCardLift,
} from "@/components/motion/MotionPrimitives";

import {
  Briefcase,
  Factory,
  Persons,
  Star,
  Magnifier,
  MapPin,
  ArrowRight,
  ChartLine,
  Bookmark,
  Thunderbolt,
  FileText,
  Target,
  Rocket,
  CrownDiamond,
  ChartBar,
  Plus,
  Clock,
} from "@gravity-ui/icons";

const ICON_MAP = {
  briefcase: Briefcase,
  buildings: Factory,
  persons: Persons,
  star: Star,
  magnifier: Magnifier,
  chartLine: ChartLine,
  bookmark: Bookmark,
  thunderbolt: Thunderbolt,
  fileText: FileText,
  target: Target,
  rocket: Rocket,
  crown: CrownDiamond,
  chartBar: ChartBar,
};

export default function HomePageView({ featuredJobs = [] }) {
  const [pricingAudience, setPricingAudience] = useState("seeker");
  const [billingCycle, setBillingCycle] = useState("monthly");

  const activePlans = PRICING_PLANS[pricingAudience];

  return (
    <>
      <div className="min-h-screen bg-[#07070A] text-white selection:bg-indigo-500/30 selection:text-indigo-200">
        {/* =====================================================================
          1. FULL-BLEED GLASSMORPHISM & AURORA HERO (SEAMLESS BEHIND NAVBAR)
      ====================================================================== */}
        <section className="relative -mt-[84px] overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
          {/* Top-to-Bottom Aurora Spotlight Mesh (Reaches behind Navbar) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 z-0 h-[560px] w-[1080px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-600/25 via-violet-600/20 to-sky-500/15 blur-[130px]"
          />

          {/* Secondary Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-40 left-1/4 z-0 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[110px]"
          />

          {/* Architectural Micro-Grid with Radial Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.22] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,black_35%,transparent_100%)]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />

          {/* Hero Foreground Content */}
          <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            {/* Top Glass Eyebrow Pill */}
            <FadeInUp delay={0.05}>
              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-semibold tracking-wider text-zinc-200 uppercase shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">
                  <Briefcase className="h-3 w-3" />
                </span>
                <span>50,000+ NEW JOBS THIS MONTH</span>
              </div>
            </FadeInUp>

            {/* Main Display Title */}
            <FadeInUp delay={0.12}>
              <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[64px] lg:leading-[1.08]">
                Find Your{" "}
                <span className="bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
                  Dream Job
                </span>{" "}
                Today
              </h1>
            </FadeInUp>

            {/* Subheadline */}
            <FadeInUp delay={0.18}>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                CareerFlow connects top talent with world-class companies.
                Browse thousands of curated opportunities and land your next
                role — faster.
              </p>
            </FadeInUp>

            {/* Dual-Field Frosted Glass Search Bar */}
            <FadeInUp delay={0.25}>
              <div className="relative mx-auto mt-10 max-w-2xl rounded-2xl border border-white/[0.14] bg-[#11121A]/75 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl">
                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                  {/* Keyword Input */}
                  <div className="flex flex-1 items-center gap-3 px-3.5 py-2.5">
                    <Magnifier className="h-4 w-4 shrink-0 text-indigo-400" />
                    <input
                      type="text"
                      placeholder="Job title, skill, or company"
                      className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />
                  </div>

                  {/* Vertical Divider */}
                  <div className="hidden h-7 w-[1px] bg-white/10 sm:block" />

                  {/* Location Input */}
                  <div className="flex flex-1 items-center gap-3 border-t border-white/[0.06] px-3.5 py-2.5 sm:border-t-0">
                    <MapPin className="h-4 w-4 shrink-0 text-indigo-400" />
                    <input
                      type="text"
                      placeholder="Location or Remote"
                      className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />
                  </div>

                  {/* Search CTA Button */}
                  <Button
                    as={Link}
                    href="/jobs"
                    isIconOnly
                    aria-label="Search Jobs"
                    className="h-11 w-full rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] text-white shadow-[0_0_28px_rgba(99,102,241,0.55),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110 sm:w-11"
                  >
                    <Magnifier className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </FadeInUp>

            {/* Trending Position Glass Chips */}
            <FadeInUp delay={0.32}>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="mr-1 text-zinc-500">Trending Position</span>
                {HERO_TRENDING.map((role) => (
                  <Link
                    key={role}
                    href="/jobs"
                    className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 text-zinc-300 backdrop-blur-md transition hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                  >
                    {role}
                  </Link>
                ))}
              </div>
            </FadeInUp>

            {/* Dual Glass & Solid Quick Action Buttons */}
            <FadeInUp delay={0.38}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Button
                  as={Link}
                  href="/jobs"
                  className="h-11 rounded-xl bg-white px-7 text-sm font-semibold text-zinc-950 shadow-[0_0_30px_rgba(255,255,255,0.2)] transition hover:bg-zinc-200"
                >
                  Search Jobs
                </Button>
                <Button
                  as={Link}
                  href="/dashboard/recruiter/jobs/new"
                  className="h-11 rounded-xl border border-white/[0.14] bg-white/[0.05] px-7 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl transition hover:border-indigo-400/40 hover:bg-white/[0.1]"
                >
                  Post a Job Free
                </Button>
              </div>
            </FadeInUp>

            {/* Glassmorphic Live Activity & Social Proof Strip */}
            <FadeInUp delay={0.44}>
              <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-white/[0.09] bg-white/[0.03] px-6 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
                <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                  <div className="flex items-center gap-3">
                    {/* Stacked Avatar Initials */}
                    <div className="flex -space-x-2">
                      {[
                        { init: "AR", bg: "bg-indigo-500" },
                        { init: "SK", bg: "bg-violet-500" },
                        { init: "MT", bg: "bg-emerald-500" },
                        { init: "JL", bg: "bg-amber-500" },
                      ].map((av) => (
                        <span
                          key={av.init}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B0C12] ${av.bg} text-[11px] font-bold text-white`}
                        >
                          {av.init}
                        </span>
                      ))}
                    </div>
                    <p className="text-left text-xs leading-snug text-zinc-300 sm:text-sm">
                      Assisting over{" "}
                      <span className="font-semibold text-white">
                        15,000+ job seekers
                      </span>{" "}
                      land their dream roles.
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    142 offers accepted this week
                  </span>
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>

        {/* =====================================================================
          2. 4-CARD BENTO STATS ROW
      ====================================================================== */}
        <section className="relative z-10 mx-auto -mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.slice(0, 6).map((job) => {
              const jobId = job._id || job.id;
              return (
                <StaggerItem key={jobId}>
                  <HoverCardLift className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#101116] p-6 transition-all hover:border-indigo-500/40 hover:bg-[#13151C]">
                    <div>
                      {/* Company Header */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white"
                            style={{
                              backgroundColor: `${job.accentColor || "#6366F1"}28`,
                              border: `1px solid ${job.accentColor || "#6366F1"}55`,
                            }}
                          >
                            {job.companyInitials ||
                              job.company?.slice(0, 2).toUpperCase()}
                          </span>
                          <span className="text-xs font-medium text-zinc-400">
                            {job.company}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500">
                          <Clock className="h-3 w-3" />
                          {job.postedAt || "Recently"}
                        </span>
                      </div>

                      {/* Role Title & Summary */}
                      <h3 className="mt-4 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-indigo-300">
                        {job.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                        {job.summary}
                      </p>

                      {/* Location, Work Mode & Salary Pills */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#171922] px-2.5 py-1 text-xs text-zinc-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#171922] px-2.5 py-1 text-xs text-zinc-300">
                          <Briefcase className="h-3 w-3 text-indigo-400" />
                          {job.workMode}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#171922] px-2.5 py-1 text-xs font-medium text-zinc-200 tabular-nums">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          {job.salary}
                        </span>
                      </div>
                    </div>

                    {/* Footer Action Link */}
                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                      <Link
                        href={`/jobs/${jobId}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 transition group-hover:text-indigo-400"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>

                      <span className="text-[11px] font-medium text-zinc-500">
                        {job.category}
                      </span>
                    </div>
                  </HoverCardLift>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>

        {/* =====================================================================
          3. SMART JOB DISCOVERY (6 FEATURED ROLE CARDS)
      ====================================================================== */}
        <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <FadeInUp className="text-center">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
              <span className="h-1.5 w-1.5 rounded-xs bg-indigo-500" />
              <span>SMART JOB DISCOVERY</span>
              <span className="h-1.5 w-1.5 rounded-xs bg-indigo-500" />
            </div>
            <h2 className="mx-auto mt-3 max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The roles you’d never find by searching
            </h2>
          </FadeInUp>

          <StaggerContainer className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.map((job) => (
              <StaggerItem key={job._id}>
                <HoverCardLift className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#101116] p-6 transition-all hover:border-indigo-500/40 hover:bg-[#13151C]">
                  <div>
                    {/* Company Header */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white"
                          style={{
                            backgroundColor: `${job.accentColor}28`,
                            border: `1px solid ${job.accentColor}55`,
                          }}
                        >
                          {job.companyInitials}
                        </span>
                        <span className="text-xs font-medium text-zinc-400">
                          {job.company}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500">
                        <Clock className="h-3 w-3" />
                        {job.postedAt}
                      </span>
                    </div>

                    {/* Role Title & Summary */}
                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-indigo-300">
                      {job.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                      {job.summary}
                    </p>

                    {/* Location, Work Mode & Salary Pills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#171922] px-2.5 py-1 text-xs text-zinc-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#171922] px-2.5 py-1 text-xs text-zinc-300">
                        <Briefcase className="h-3 w-3 text-indigo-400" />
                        {job.workMode}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#171922] px-2.5 py-1 text-xs font-medium text-zinc-200 tabular-nums">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {job.salary}
                      </span>
                    </div>
                  </div>

                  {/* Footer Action Link */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <Link
                      href={`/jobs/${job.id}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 transition group-hover:text-indigo-400"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>

                    <span className="text-[11px] font-medium text-zinc-500">
                      {job.category}
                    </span>
                  </div>
                </HoverCardLift>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* View All Open Roles Button */}
          <FadeInUp className="mt-12 text-center">
            <Button
              as={Link}
              href="/jobs"
              className="h-11 rounded-xl bg-white px-7 text-sm font-semibold text-zinc-950 shadow-lg transition hover:bg-zinc-200"
            >
              View all open roles
            </Button>
          </FadeInUp>
        </section>

        {/* =====================================================================
          4. FEATURES MATRIX (8-ITEM PLATFORM CAPABILITIES)
      ====================================================================== */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <FadeInUp className="text-center">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
              <span className="h-1.5 w-1.5 rounded-xs bg-indigo-500" />
              <span>PLATFORM FEATURES</span>
              <span className="h-1.5 w-1.5 rounded-xs bg-indigo-500" />
            </div>
            <h2 className="mx-auto mt-3 max-w-md text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Everything you need to succeed
            </h2>
          </FadeInUp>

          <StaggerContainer className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PLATFORM_FEATURES.map((feat) => {
              const IconComponent = ICON_MAP[feat.icon] || Magnifier;
              return (
                <StaggerItem key={feat.title}>
                  <div className="group flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111218] text-zinc-300 transition-colors group-hover:border-indigo-500/40 group-hover:bg-indigo-500/10 group-hover:text-indigo-400">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {feat.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>

        {/* =====================================================================
          5. PRICING SECTION (SEEKER / RECRUITER + MONTHLY / YEARLY)
      ====================================================================== */}
        <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <FadeInUp className="text-center">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
              <span className="h-1.5 w-1.5 rounded-xs bg-indigo-500" />
              <span>PRICING</span>
              <span className="h-1.5 w-1.5 rounded-xs bg-indigo-500" />
            </div>
            <h2 className="mx-auto mt-3 max-w-lg text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Pay for the leverage, not the listings
            </h2>

            {/* Dual Switch Controls: Role Switch + Billing Cycle Pill */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {/* Seeker vs Recruiter Toggle */}
              <div className="inline-flex rounded-full border border-white/10 bg-[#111218] p-1">
                {[
                  { key: "seeker", label: "For Job Seekers" },
                  { key: "recruiter", label: "For Recruiters" },
                ].map((tab) => {
                  const active = pricingAudience === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setPricingAudience(tab.key)}
                      className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "text-zinc-950"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="audience-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-white"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Monthly vs Yearly Toggle */}
              <div className="inline-flex items-center rounded-full border border-white/10 bg-[#111218] p-1">
                <button
                  type="button"
                  onClick={() => setBillingCycle("monthly")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    billingCycle === "monthly"
                      ? "bg-white/12 text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle("yearly")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    billingCycle === "yearly"
                      ? "bg-white/12 text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span>Yearly</span>
                  <span className="rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-2 py-0.5 text-[10px] font-bold text-white">
                    25%
                  </span>
                </button>
              </div>
            </div>
          </FadeInUp>

          {/* 3-Card Pricing Grid */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {activePlans.map((plan, index) => {
              const IconComponent = ICON_MAP[plan.icon] || Crown;
              const displayPrice =
                billingCycle === "monthly"
                  ? plan.monthlyPrice
                  : plan.yearlyPrice;

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={`flex flex-col justify-between rounded-2xl border p-7 transition-all ${
                    plan.featured
                      ? "border-indigo-500/50 bg-gradient-to-b from-[#171926] to-[#0E0F15] shadow-[0_0_50px_rgba(99,102,241,0.18)]"
                      : "border-white/[0.08] bg-[#101116]"
                  }`}
                >
                  <div>
                    {/* Card Top: Icon + Plan Name + Price */}
                    <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] pb-6">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                            plan.featured
                              ? "border-indigo-400/40 bg-indigo-500/20 text-indigo-300"
                              : "border-white/10 bg-white/[0.04] text-zinc-300"
                          }`}
                        >
                          <IconComponent className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            {plan.name}
                          </h3>
                          <span className="text-[11px] font-medium text-indigo-400">
                            {plan.badge}
                          </span>
                        </div>
                      </div>

                      <div className="text-right tabular-nums">
                        <span className="text-3xl font-bold text-white sm:text-4xl">
                          ${displayPrice}
                        </span>
                        <span className="text-xs text-zinc-500">/month</span>
                      </div>
                    </div>

                    {/* Plan Tagline */}
                    <p className="mt-5 text-sm font-medium text-zinc-300">
                      {plan.tagline}
                    </p>

                    {/* Feature List with '+' Badges */}
                    <ul className="mt-5 space-y-3.5">
                      {plan.features.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-zinc-400"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-xs bg-white/[0.08] text-zinc-200">
                            <Plus className="h-3 w-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Action Button */}
                  <div className="mt-8 pt-4">
                    <Button
                      as={Link}
                      href="/pricing"
                      className={`flex h-11 w-full items-center justify-between rounded-xl px-5 text-sm font-semibold transition ${
                        plan.featured
                          ? "bg-white text-zinc-950 hover:bg-zinc-200"
                          : "border border-white/10 bg-[#171820] text-zinc-200 hover:border-white/20 hover:bg-[#1E202B]"
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
        {/* =====================================================================
          6. MODERN GLASS CONVERSION SHOWCASE (ZERO EXTERNAL BG NEEDED)
      ====================================================================== */}
        <section className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8">
          <FadeInUp>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-b from-[#12131C] via-[#0B0C12] to-[#08090E] px-6 py-20 text-center shadow-[0_30px_100px_rgba(0,0,0,0.85)] sm:px-14 sm:py-24">
              {/* Top Electric-Indigo Aurora Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/35 via-violet-500/30 to-sky-500/25 blur-[110px]"
              />

              {/* Subtle Architectural Grid Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.16] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_30%,black_30%,transparent_100%)]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                }}
              />

              {/* Top Glowing Hairline Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1/4 top-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-400/80 to-transparent"
              />

              <div className="relative z-10 mx-auto max-w-2xl">
                {/* Live Match Status Pill */}
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300 backdrop-blur-md">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  <span>2,400+ verified companies actively hiring today</span>
                </div>

                {/* Headline */}
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.14]">
                  Your next role is already looking for you
                </h2>

                {/* Supporting Copy */}
                <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Build a profile in three minutes. Curated matches, transparent
                  salary bands, and direct recruiter invites start arriving
                  tomorrow morning.
                </p>

                {/* Action Buttons */}
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                  <Button
                    as={Link}
                    href="/auth/signup  "
                    className="h-11 rounded-xl bg-white px-7 text-sm font-semibold text-zinc-950 shadow-[0_0_30px_rgba(255,255,255,0.2)] transition hover:bg-zinc-200"
                  >
                    Create a free account
                  </Button>
                  <Button
                    as={Link}
                    href="/pricing"
                    className="h-11 rounded-xl border border-white/12 bg-white/[0.04] px-7 text-sm font-semibold text-white backdrop-blur-md transition hover:border-indigo-400/40 hover:bg-white/[0.08]"
                  >
                    View pricing
                  </Button>
                </div>

                {/* Bottom Micro-Trust Row */}
                <div className="mt-10 flex flex-wrap items-center justify-center gap-6 border-t border-white/[0.06] pt-7 text-xs text-zinc-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                    Free forever starter tier
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    No credit card required
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    Instant 1-click applications
                  </span>
                </div>
              </div>
            </div>
          </FadeInUp>
        </section>
      </div>
    </>
  );
}
