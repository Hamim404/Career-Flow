"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  ArrowRight,
  Factory,
  Globe,
  MapPin,
  Calendar,
  ChevronRight,
  Plus,
  Xmark,
  CircleCheck,
} from "@gravity-ui/icons";
import { FadeInUp } from "@/components/motion/MotionPrimitives";

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

const CATEGORIES = [
  "Engineering & Tech",
  "Product Design & UX",
  "AI & Machine Learning",
  "DevOps & Cloud Infrastructure",
  "Fintech & Operations",
  "Developer Relations",
];

const INITIAL_SKILLS = ["Next.js", "TypeScript", "React", "Tailwind CSS"];

export default function RecruiterPostJobPage() {
  const [selectedJobType, setSelectedJobType] = useState("Full-time");
  const [isRemote, setIsRemote] = useState(true);
  const [currency, setCurrency] = useState("$");
  const [skills, setSkills] = useState(INITIAL_SKILLS);
  const [skillInput, setSkillInput] = useState("");

  const addSkill = (e) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault();
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
      }
      setSkillInput("");
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  return (
    <div className="space-y-8 pb-16">
      {/* ===================================================================
          TOP BREADCRUMB & PAGE HEADER BAR
      ==================================================================== */}
      <FadeInUp>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
              <Link
                href="/dashboard/recruiter/jobs"
                className="transition hover:text-white"
              >
                Manage Jobs
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
              <span className="text-indigo-400">Create New Listing</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Post a New Job
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Fill in the position specifications to attract vetted talent
              across the CareerFlow network.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/recruiter/jobs"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-300 backdrop-blur-md transition hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
            >
              Save Draft
            </Link>
            <Link
              href="/dashboard/recruiter/jobs"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110"
            >
              <span>Publish Job</span>
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </FadeInUp>

      {/* ===================================================================
          SECTION 1: BASIC INFORMATION
      ==================================================================== */}
      <FadeInUp delay={0.06}>
        <section className="rounded-3xl border border-white/[0.09] bg-[#0F1017]/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
            <h2 className="text-base font-bold text-white">
              1. Basic Information
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {/* Job Title */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Job Title <span className="text-indigo-400">*</span>
              </label>
              <input
                type="text"
                defaultValue="Senior Frontend Engineer"
                placeholder="e.g., Senior Frontend Engineer"
                className="h-11 w-full rounded-xl border border-white/10 bg-[#151722] px-4 text-sm text-white placeholder-zinc-500 transition focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              />
            </div>

            {/* Company Name & Job Category */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Company Name
                </label>
                <div className="flex h-11 items-center justify-between rounded-xl border border-white/10 bg-[#151722]/70 px-4 text-sm text-zinc-300">
                  <div className="flex items-center gap-2.5">
                    <Factory className="h-4 w-4 text-indigo-400" />
                    <span>Vercelis Cloud</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                    <CircleCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Job Category <span className="text-indigo-400">*</span>
                </label>
                <select className="h-11 w-full rounded-xl border border-white/10 bg-[#151722] px-4 text-sm text-white transition focus:border-indigo-500/60 focus:outline-none">
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Job Type Pill Selector */}
            <div>
              <label className="mb-2 block text-xs font-medium text-zinc-300">
                Job Type <span className="text-indigo-400">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {JOB_TYPES.map((type) => {
                  const active = selectedJobType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedJobType(type)}
                      className={`h-11 rounded-xl border text-xs font-semibold transition ${
                        active
                          ? "border-indigo-400/60 bg-indigo-500/20 text-white shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                          : "border-white/10 bg-[#151722] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </FadeInUp>

      {/* ===================================================================
          SECTION 2: LOCATION, COMPENSATION & TIMELINE
      ==================================================================== */}
      <FadeInUp delay={0.12}>
        <section className="rounded-3xl border border-white/[0.09] bg-[#0F1017]/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
            <h2 className="text-base font-bold text-white">
              2. Location, Compensation &amp; Timeline
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {/* Remote Work Toggle Banner */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#151722]/90 p-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
                  <Globe className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">
                    Remote Work Allowed
                  </div>
                  <div className="text-xs text-zinc-400">
                    Enable worldwide or distributed candidate applications
                  </div>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isRemote}
                onClick={() => setIsRemote((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                  isRemote ? "bg-indigo-500" : "bg-white/15"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                    isRemote ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Job Location & Application Deadline */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-medium text-zinc-300">
                    Job Location
                  </label>
                  <span className="text-[11px] text-zinc-500">Required</span>
                </div>
                <div className="flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#151722] px-3.5 focus-within:border-indigo-500/60">
                  <MapPin className="h-4 w-4 shrink-0 text-indigo-400" />
                  <input
                    type="text"
                    defaultValue="San Francisco, USA (or Remote)"
                    placeholder="City, Country"
                    className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Application Deadline
                </label>
                <div className="flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#151722] px-3.5 focus-within:border-indigo-500/60">
                  <Calendar className="h-4 w-4 shrink-0 text-indigo-400" />
                  <input
                    type="date"
                    defaultValue="2026-12-30"
                    className="w-full bg-transparent text-sm text-white [color-scheme:dark] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Min Salary, Max Salary & Frequency */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Min Salary / Rate
                </label>
                <div className="flex h-11 items-center rounded-xl border border-white/10 bg-[#151722] px-3 focus-within:border-indigo-500/60">
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="mr-2 bg-transparent text-xs font-bold text-indigo-400 focus:outline-none"
                  >
                    <option value="$">$</option>
                    <option value="€">€</option>
                    <option value="£">£</option>
                  </select>
                  <input
                    type="number"
                    defaultValue={165000}
                    className="w-full bg-transparent text-sm text-white tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Max Salary / Rate
                </label>
                <div className="flex h-11 items-center rounded-xl border border-white/10 bg-[#151722] px-3 focus-within:border-indigo-500/60">
                  <span className="mr-2 text-xs font-bold text-indigo-400">
                    {currency}
                  </span>
                  <input
                    type="number"
                    defaultValue={210000}
                    className="w-full bg-transparent text-sm text-white tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Frequency
                </label>
                <select className="h-11 w-full rounded-xl border border-white/10 bg-[#151722] px-4 text-sm text-white focus:border-indigo-500/60 focus:outline-none">
                  <option value="year">per year</option>
                  <option value="month">per month</option>
                  <option value="hour">per hour</option>
                </select>
              </div>
            </div>
          </div>
        </section>
      </FadeInUp>

      {/* ===================================================================
          SECTION 3: RESPONSIBILITIES, REQUIREMENTS & TECH STACK
      ==================================================================== */}
      <FadeInUp delay={0.18}>
        <section className="rounded-3xl border border-white/[0.09] bg-[#0F1017]/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
            <h2 className="text-base font-bold text-white">
              3. Responsibilities &amp; Requirements
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {/* Key Responsibilities */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Key Responsibilities <span className="text-indigo-400">*</span>
              </label>
              <textarea
                rows={4}
                defaultValue="Showcase your commitment to delivering exceptional user interfaces and digital experiences. You will collaborate directly with systems designers and backend engineers to craft responsive, micro-interaction rich products."
                className="w-full rounded-2xl border border-white/10 bg-[#151722] p-4 text-sm leading-relaxed text-white placeholder-zinc-500 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              />
            </div>

            {/* Qualifications & Requirements */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Qualifications &amp; Requirements{" "}
                <span className="text-indigo-400">*</span>
              </label>
              <textarea
                rows={4}
                defaultValue={`• 4+ years of production experience with React, Next.js, TypeScript, and modern state architectures.\n• Solid understanding of rendering performance, accessibility, and component-driven design systems.\n• Experience partnering closely with product teams and UI/UX designers.`}
                className="w-full rounded-2xl border border-white/10 bg-[#151722] p-4 text-sm leading-relaxed text-white placeholder-zinc-500 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              />
            </div>

            {/* Interactive Skill Pills */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Required Skills &amp; Stack Tags
              </label>
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#151722] p-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-200"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      aria-label={`Remove ${skill}`}
                      className="text-indigo-300 hover:text-white"
                    >
                      <Xmark className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                <div className="flex flex-1 items-center gap-1.5 px-1">
                  <Plus className="h-3.5 w-3.5 text-zinc-500" />
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={addSkill}
                    placeholder="Type skill & press Enter..."
                    className="min-w-[160px] flex-1 bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Form Footer Actions */}
          <div className="mt-8 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row">
            <span className="text-xs text-zinc-500">
              Active Slot Usage:{" "}
              <span className="font-semibold text-zinc-300 tabular-nums">
                7 / 10 Growth Plan slots used
              </span>
            </span>

            <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
              <Button
                as={Link}
                href="/dashboard/recruiter/jobs"
                className="h-11 rounded-xl border border-white/10 bg-white/[0.04] px-5 text-xs font-semibold text-zinc-300 hover:bg-white/[0.08]"
              >
                Cancel
              </Button>
              <Button
                as={Link}
                href="/dashboard/recruiter/jobs"
                className="h-11 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-7 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110"
              >
                <span>Publish Job</span>
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </FadeInUp>
    </div>
  );
}
