"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  Envelope,
  Lock,
  Eye,
  EyeSlash,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  CircleCheck,
} from "@gravity-ui/icons";
import { motion } from "framer-motion";
import { CareerFlowLogo } from "@/components/shared/CareerFlowLogo";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { GlassToast } from "@/components/shared/GlassToast";

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());
    const { data, error } = await authClient.signIn.email({
      ...user,
    });

    setIsSubmitting(false);

    if (error) {
      setToast({
        type: "error",
        title: "Sign In Failed",
        message: error.message || "Invalid email or password.",
      });
      return;
    }

    const session = await authClient.getSession();
    const role = session?.data?.user?.role;
    const dashboardPath =
      role === "admin"
        ? "/dashboard/admin"
        : role === "recruiter"
          ? "/dashboard/recruiter"
          : "/dashboard/seeker";

    setToast({
      type: "success",
      title: "Signed In!",
      message: `Welcome back, ${session?.data?.user?.name || "Member"}.`,
    });

    setTimeout(() => {
      router.push(dashboardPath);
      router.refresh();
    }, 800);
  };

  return (
    <>
      <GlassToast toast={toast} onClose={() => setToast(null)} />

      <div className="relative -mt-[84px] flex min-h-screen items-center justify-center overflow-hidden bg-[#07070A] px-4 pt-28 pb-16 text-white sm:px-6 lg:px-8">
        {/* Background Aurora & Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[1040px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-600/25 via-violet-600/20 to-sky-500/15 blur-[130px]"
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
            LEFT: FROSTED GLASS SIGN IN CARD
        ================================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0F1017]/75 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl sm:p-10">
              {/* Top Specular Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent"
              />

              {/* Header */}
              <div className="mb-8">
                <CareerFlowLogo size="sm" />
                <h1 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Welcome back
                </h1>
                <p className="mt-2 text-sm text-zinc-400">
                  Sign in to access your applications, saved roles, and hiring
                  pipeline.
                </p>
              </div>

              {/* Social OAuth Buttons (UI Only) */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className="flex h-11 items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-xs font-semibold text-zinc-200 transition hover:border-white/20 hover:bg-white/[0.08]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                    />
                  </svg>
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  className="flex h-11 items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-xs font-semibold text-zinc-200 transition hover:border-white/20 hover:bg-white/[0.08]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                  </svg>
                  <span>GitHub</span>
                </button>
              </div>

              {/* Divider */}
              <div className="my-6 flex items-center gap-3">
                <div className="h-[1px] flex-1 bg-white/[0.08]" />
                <span className="text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                  or continue with email
                </span>
                <div className="h-[1px] flex-1 bg-white/[0.08]" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Email Address
                  </label>
                  <div className="flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#141620]/90 px-3.5 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20">
                    <Envelope className="h-4 w-4 shrink-0 text-zinc-500" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="alex@careerflow.io"
                      className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="text-xs font-medium text-zinc-300"
                    >
                      Password
                    </label>
                    <Link
                      href="#"
                      className="text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#141620]/90 px-3.5 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20">
                    <Lock className="h-4 w-4 shrink-0 text-zinc-500" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="••••••••••••"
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
                </div>

                {/* Primary Submit Button */}
                <Button
                  type="submit"
                  isDisabled={isSubmitting}
                  className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110 disabled:opacity-60"
                >
                  <span>
                    {isSubmitting ? "Signing In..." : "Sign In to CareerFlow"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              {/* Bottom Switch Link */}
              <p className="mt-7 text-center text-xs text-zinc-400">
                Don&apos;t have an account yet?{" "}
                <Link
                  href="/auth/signup"
                  className="font-semibold text-indigo-400 transition hover:text-indigo-300"
                >
                  Create a free account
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
                    <div
                      key={item.label}
                      className="flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {item.label}
                        </div>
                        <div className="mt-0.5 text-xs text-zinc-400">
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
