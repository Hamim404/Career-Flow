"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  Person,
  Envelope,
  Lock,
  Eye,
  EyeSlash,
  ArrowRight,
  Briefcase,
  Factory,
  CircleCheck,
  ShieldCheck,
  Sparkles,
} from "@gravity-ui/icons";
import { motion } from "framer-motion";
import { CareerFlowLogo } from "@/components/shared/CareerFlowLogo";
import { signUpWithEmailAndPassword } from "@/lib/actions";
import { useRouter } from "next/navigation";
import { GlassToast } from "@/components/shared/GlassToast";
import { authClient } from "@/lib/auth-client";

const ROLE_OPTIONS = [
  {
    key: "seeker",
    title: "Job Seeker",
    subtitle: "Discover roles & apply in 1 click",
    icon: Briefcase,
    perks: [
      "Apply to 3 verified roles/month free forever",
      "Real-time status tracking from review to offer",
      "Benchmark salaries across 140+ countries",
    ],
  },
  {
    key: "recruiter",
    title: "Recruiter",
    subtitle: "Post openings & manage applicants",
    icon: Factory,
    perks: [
      "Post up to 3 active job listings free",
      "Verified company badge & branded profile",
      "Structured applicant stage & resume pipeline",
    ],
  },
];

export default function SignUpPage() {
  const [selectedRole, setSelectedRole] = useState("seeker");
  const [showPassword, setShowPassword] = useState(false);

  const activeRoleObj =
    ROLE_OPTIONS.find((r) => r.key === selectedRole) || ROLE_OPTIONS[0];

  const router = useRouter();
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    const userData = Object.fromEntries(formData.entries());
    userData.role = selectedRole;
    const plan =
      selectedRole === "seeker" ? "seeker-starter" : "recruiter-starter";
    userData.plan = plan;
    const { error } = await authClient.signUp.email({
      ...userData,
      callbackURL: "/",
    });

    setIsSubmitting(false);

    if (error) {
      setToast({
        type: "error",
        title: "Unable to Create Account",
        message: error.message || "Something went wrong. Please try again.",
      });
      return;
    }

    setToast({
      type: "success",
      title: "Account Created!",
      message: `Welcome to CareerFlow as a ${
        selectedRole === "seeker" ? "Job Seeker" : "Recruiter"
      }.`,
    });

    setTimeout(() => {
      router.push(
        selectedRole === "seeker"
          ? "/dashboard/seeker"
          : "/dashboard/recruiter",
      );
    }, 1200);
  };

  return (
    <>
      <GlassToast toast={toast} onClose={() => setToast(null)} />
      <div className="relative -mt-[84px] flex min-h-screen items-center justify-center overflow-hidden bg-[#07070A] px-4 pt-28 pb-16 text-white sm:px-6 lg:px-8">
        {/* Background Aurora & Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[1040px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-600/25 via-indigo-600/20 to-emerald-500/10 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.2] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,black_35%,transparent_100%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* =================================================================
            LEFT: FROSTED GLASS SIGN UP CARD
        ================================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0F1017]/75 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl sm:p-10">
              {/* Top Specular Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent"
              />

              {/* Header */}
              <div>
                <CareerFlowLogo size="sm" />
                <h1 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Create your CareerFlow account
                </h1>
                <p className="mt-2 text-sm text-zinc-400">
                  Choose your workspace role to get started in under two
                  minutes.
                </p>
              </div>

              {/* Interactive Role Selector Cards */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {ROLE_OPTIONS.map((role) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.key;
                  return (
                    <button
                      key={role.key}
                      type="button"
                      onClick={() => setSelectedRole(role.key)}
                      className={`relative rounded-2xl border p-3.5 text-left transition ${
                        isSelected
                          ? "border-indigo-400/60 bg-indigo-500/15 shadow-[0_0_25px_rgba(99,102,241,0.2)]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                            isSelected
                              ? "bg-indigo-500 text-white"
                              : "bg-white/[0.07] text-zinc-400"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span
                          className={`h-4 w-4 rounded-full border transition ${
                            isSelected
                              ? "border-4 border-indigo-400 bg-white"
                              : "border-white/25"
                          }`}
                        />
                      </div>
                      <div className="mt-3 text-sm font-semibold text-white">
                        {role.title}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-snug text-zinc-400">
                        {role.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Form Inputs (UI Only) */}
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Full Name
                  </label>
                  <div className="flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#141620]/90 px-3.5 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20">
                    <Person className="h-4 w-4 shrink-0 text-zinc-500" />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Work or Personal Email
                  </label>
                  <div className="flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#141620]/90 px-3.5 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20">
                    <Envelope className="h-4 w-4 shrink-0 text-zinc-500" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Create Password
                  </label>
                  <div className="flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#141620]/90 px-3.5 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20">
                    <Lock className="h-4 w-4 shrink-0 text-zinc-500" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Min. 8 characters"
                      className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                      className="text-zinc-500 transition hover:text-zinc-300"
                    >
                      {showPassword ? (
                        <EyeSlash className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Visual Password Strength Meter */}
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <span className="h-1 flex-1 rounded-full bg-emerald-400" />
                    <span className="h-1 flex-1 rounded-full bg-emerald-400" />
                    <span className="h-1 flex-1 rounded-full bg-emerald-400/40" />
                    <span className="h-1 flex-1 rounded-full bg-white/10" />
                    <span className="ml-2 text-[11px] font-medium text-zinc-400">
                      Strong
                    </span>
                  </div>
                </div>

                {/* Terms Agreement */}
                <label
                  htmlFor="agreeTerms"
                  className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-relaxed text-zinc-400 select-none"
                >
                  <input
                    id="agreeTerms"
                    type="checkbox"
                    defaultChecked
                    required
                    className="mt-0.5 h-4 w-4 rounded border-white/15 bg-white/5 accent-indigo-500"
                  />
                  <span>
                    I agree to CareerFlow&apos;s{" "}
                    <Link href="#" className="text-zinc-200 underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="#" className="text-zinc-200 underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                {/* Primary Submit Button */}
                <Button
                  type="submit"
                  className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110"
                >
                  <span>Create Account</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              {/* Bottom Switch Link */}
              <p className="mt-7 text-center text-xs text-zinc-400">
                Already have an account?{" "}
                <Link
                  href="/auth/signin"
                  className="font-semibold text-indigo-400 transition hover:text-indigo-300"
                >
                  Sign in to your account
                </Link>
              </p>
            </div>
          </motion.div>

          {/* RIGHT: COMPACT GLASS TRUST CARD */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hidden lg:col-span-6 lg:block"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0F1017]/75 p-9 shadow-[0_24px_80px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 right-0 h-56 w-56 rounded-full bg-indigo-500/20 blur-[80px]"
              />

              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Built for modern careers
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Everything you need to discover verified opportunities and
                manage your applications in one workspace.
              </p>

              <div className="mt-7 space-y-3.5">
                {[
                  {
                    label: "Secure & Encrypted",
                    desc: "Enterprise-grade protection for your profile and resume data.",
                    icon: ShieldCheck,
                  },
                  {
                    label: "Professional Job Search",
                    desc: "Curated roles with transparent salary bands and remote filters.",
                    icon: Briefcase,
                  },
                  {
                    label: "Easy Application Process",
                    desc: "Apply in one click and track every interview stage live.",
                    icon: CircleCheck,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {item.label}
                        </div>
                        <div className="mt-0.5 text-[13px] leading-snug text-zinc-400">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
