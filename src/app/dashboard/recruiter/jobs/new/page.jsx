"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  CircleCheck,
  Factory,
  Globe,
  MapPin,
  Plus,
  Xmark,
} from "@gravity-ui/icons";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { getRecruiterCompanies, newJobPost } from "@/lib/actions";

const JOB_TYPES = ["Full-time", "Part-time", "Internship"];

const CATEGORIES = [
  "Engineering & Tech",
  "Product Design & UX",
  "AI & Machine Learning",
  "DevOps & Cloud Infrastructure",
  "Fintech & Operations",
  "Developer Relations",
];

const card =
  "rounded-3xl border border-white/[0.09] bg-[#0F1017]/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-8";
const label = "mb-1.5 block text-xs font-medium text-zinc-300";
const input =
  "h-11 w-full rounded-xl border border-white/10 bg-[#151722] px-4 text-sm text-white placeholder-zinc-500 transition focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none";
const textarea =
  "w-full resize-y rounded-2xl border border-white/10 bg-[#151722] p-4 text-sm leading-relaxed text-white placeholder-zinc-500 transition focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none";
const wrap =
  "flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#151722] px-3.5 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20";

function SectionTitle({ children }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
      <h2 className="text-base font-bold text-white">{children}</h2>
    </div>
  );
}

const Req = () => <span className="text-indigo-400">*</span>;

export default function RecruiterPostJobPage() {
  const [companyName, setCompanyName] = useState("Loading"); // Placeholder company name
  const [companyId, setCompanyId] = useState(null); // Placeholder company ID
  useEffect(() => {
    let active = true;

    const fetchCompanyName = async () => {
      try {
        const result = await getRecruiterCompanies();
        if (!active) return;

        setCompanyName(
          result?.success && result.data?.name
            ? result.data.name
            : "No Company Found",
        );
        setCompanyId(
          result?.success && result.data?._id ? result.data._id : null,
        );
      } catch (error) {
        console.error("Error fetching company name:", error);
        if (active) setCompanyName("Error Loading Company");
      }
    };

    fetchCompanyName();
    return () => {
      active = false;
    };
  }, []);

  const [jobType, setJobType] = useState("Full-time");
  const [isRemote, setIsRemote] = useState(false);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  const addSkill = (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const s = skillInput.trim();
    if (s && !skills.includes(s)) setSkills([...skills, s]);
    setSkillInput("");
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.currentTarget));

    const newJob = {
      ...formData,
      jobType,
      isRemote,
      skills,
      companyId,
      companyName,
    };
    newJobPost(newJob);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-8 pb-16">
      {/* HEADER */}
      <FadeInUp>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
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

          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110 active:scale-[.98]"
          >
            Publish Job
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </FadeInUp>

      {/* 1. BASIC INFORMATION */}
      <FadeInUp delay={0.06}>
        <section className={card}>
          <SectionTitle>1. Basic Information</SectionTitle>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="title" className={label}>
                Job Title <Req />
              </label>
              <input
                id="title"
                name="title"
                required
                placeholder="e.g., Senior Frontend Engineer"
                className={input}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <span className={label}>Company Name</span>
                <div className="flex h-11 items-center justify-between rounded-xl border border-white/10 bg-[#151722]/70 px-4 text-sm text-zinc-300">
                  <div className="flex items-center gap-2.5">
                    <Factory className="h-4 w-4 text-indigo-400" />
                    <span>{companyName}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                    <CircleCheck className="h-3.5 w-3.5" /> Verified
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="category" className={label}>
                  Job Category <Req />
                </label>
                <select
                  id="category"
                  name="category"
                  required
                  defaultValue=""
                  className={input}
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c} className="text-black">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className={label}>
                Job Type <Req />
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {JOB_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setJobType(t)}
                    className={`h-11 rounded-xl border text-xs font-semibold transition ${
                      jobType === t
                        ? "border-indigo-400/60 bg-indigo-500/20 text-white shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                        : "border-white/10 bg-[#151722] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeInUp>

      {/* 2. LOCATION, COMPENSATION & TIMELINE */}
      <FadeInUp delay={0.12}>
        <section className={card}>
          <SectionTitle>2. Location, Compensation &amp; Timeline</SectionTitle>

          <div className="mt-6 space-y-5">
            {/* Remote toggle */}
            <label
              htmlFor="remote"
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 transition ${
                isRemote
                  ? "border-indigo-400/40 bg-indigo-500/10"
                  : "border-white/[0.08] bg-[#151722]/90 hover:border-white/20"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
                  <Globe className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">
                    Remote Work Allowed
                  </div>
                  <div className="text-xs text-zinc-400">
                    {isRemote
                      ? "Open to candidates worldwide — location is not required."
                      : "Enable worldwide or distributed candidate applications"}
                  </div>
                </div>
              </div>

              <input
                id="remote"
                type="checkbox"
                role="switch"
                checked={isRemote}
                onChange={(e) => setIsRemote(e.target.checked)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  isRemote ? "bg-indigo-500" : "bg-white/15"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${
                    isRemote ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </span>
            </label>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="location"
                    className="text-xs font-medium text-zinc-300"
                  >
                    Job Location
                  </label>
                  <span className="text-[11px] text-zinc-500">
                    {isRemote ? "Not needed for remote" : "Required"}
                  </span>
                </div>
                <div className={`${wrap} ${isRemote ? "opacity-40" : ""}`}>
                  <MapPin className="h-4 w-4 shrink-0 text-indigo-400" />
                  <input
                    key={
                      isRemote ? "remote" : "onsite"
                    } /* clears the value when toggled */
                    id="location"
                    name="location"
                    disabled={isRemote}
                    required={!isRemote}
                    placeholder={
                      isRemote ? "Remote — anywhere" : "City, Country"
                    }
                    className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="deadline" className={label}>
                  Application Deadline <Req />
                </label>
                <div className={wrap}>
                  <Calendar className="h-4 w-4 shrink-0 text-indigo-400" />
                  <input
                    id="deadline"
                    name="deadline"
                    type="date"
                    required
                    className="w-full bg-transparent text-sm text-white [color-scheme:dark] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="minSalary" className={label}>
                  Min Salary / Rate
                </label>
                <div className={wrap}>
                  <select
                    name="currency"
                    aria-label="Currency"
                    className="bg-transparent text-xs font-bold text-indigo-400 focus:outline-none"
                  >
                    <option value="$" className="text-black">
                      $
                    </option>
                    <option value="€" className="text-black">
                      €
                    </option>
                    <option value="£" className="text-black">
                      £
                    </option>
                  </select>
                  <input
                    id="minSalary"
                    name="minSalary"
                    type="number"
                    min={0}
                    placeholder="0"
                    className="w-full bg-transparent text-sm tabular-nums text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="maxSalary" className={label}>
                  Max Salary / Rate
                </label>
                <div className={wrap}>
                  <input
                    id="maxSalary"
                    name="maxSalary"
                    type="number"
                    min={0}
                    placeholder="0"
                    className="w-full bg-transparent text-sm tabular-nums text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="frequency" className={label}>
                  Frequency
                </label>
                <select
                  id="frequency"
                  name="frequency"
                  defaultValue="year"
                  className={input}
                >
                  <option value="year" className="text-black">
                    per year
                  </option>
                  <option value="month" className="text-black">
                    per month
                  </option>
                  <option value="hour" className="text-black">
                    per hour
                  </option>
                </select>
              </div>
            </div>
          </div>
        </section>
      </FadeInUp>

      {/* 3. RESPONSIBILITIES & REQUIREMENTS */}
      <FadeInUp delay={0.18}>
        <section className={card}>
          <SectionTitle>3. Responsibilities &amp; Requirements</SectionTitle>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="responsibilities" className={label}>
                Key Responsibilities <Req />
              </label>
              <textarea
                id="responsibilities"
                name="responsibilities"
                rows={4}
                required
                placeholder="What will this person own day-to-day?"
                className={textarea}
              />
            </div>

            <div>
              <label htmlFor="requirements" className={label}>
                Qualifications &amp; Requirements <Req />
              </label>
              <textarea
                id="requirements"
                name="requirements"
                rows={4}
                required
                placeholder={"• Years of experience\n• Core technical skills"}
                className={textarea}
              />
            </div>

            <div>
              <label htmlFor="skills" className={label}>
                Required Skills &amp; Stack Tags
              </label>
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#151722] p-3 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-200"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() =>
                        setSkills(skills.filter((s) => s !== skill))
                      }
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
                    id="skills"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={addSkill}
                    placeholder="Type a skill & press Enter..."
                    className="min-w-[160px] flex-1 bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row">
            <span className="text-xs text-zinc-500">
              Active Slot Usage:{" "}
              <span className="font-semibold tabular-nums text-zinc-300">
                7 / 10 Growth Plan slots used
              </span>
            </span>
            <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
              <Link
                href="/dashboard/recruiter/jobs"
                className="inline-flex h-11 items-center rounded-xl border border-white/10 bg-white/[0.04] px-5 text-xs font-semibold text-zinc-300 transition hover:bg-white/[0.08]"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-7 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110 active:scale-[.98]"
              >
                Publish Job
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </FadeInUp>
    </form>
  );
}
