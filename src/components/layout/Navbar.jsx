"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import { Bars, Xmark, ArrowRight, LayoutCellsLarge } from "@gravity-ui/icons";
import { motion, AnimatePresence } from "framer-motion";
import { CareerFlowLogo } from "@/components/shared/CareerFlowLogo";
import { useSession } from "@/lib/auth-client";

const NAV_LINKS = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Companies", href: "/companies" },
  { label: "Pricing", href: "/pricing" },
];

export function Navbar() {
  const { data, isPending } = useSession();
  const user = data?.user;

  // Inside handleSubmit after !error:
  console.log(user);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
      <div
        className={`relative mx-auto flex h-[68px] max-w-7xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-white/[0.12] bg-[#0B0C12]/75 shadow-[0_16px_48px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
            : "border-white/[0.07] bg-[#0B0C12]/45 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl"
        }`}
      >
        {/* Top Specular Glass Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Left Brand */}
        <CareerFlowLogo />

        {/* Center Glass Navigation Pill */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 backdrop-blur-md md:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/dashboard/seeker"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-300 backdrop-blur-md transition hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
          >
            <LayoutCellsLarge className="h-3.5 w-3.5 text-indigo-400" />
            <span>Dashboards</span>
          </Link>

          <Link
            href="/auth/signin"
            className="rounded-xl px-3.5 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.05] hover:text-white"
          >
            Sign In
          </Link>

          <Link
            href="/auth/signup"
            className=" px-5 py-3 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Glass Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-200 backdrop-blur-md transition hover:bg-white/[0.1] md:hidden"
        >
          {mobileOpen ? (
            <Xmark className="h-5 w-5" />
          ) : (
            <Bars className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Frosted-Glass Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0C12]/90 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl md:hidden"
          >
            <div className="space-y-4 p-5">
              <div className="flex flex-col space-y-1.5">
                {NAV_LINKS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "border border-white/10 bg-white/[0.08] text-white"
                          : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/dashboard/seeker"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-indigo-400 transition hover:bg-white/[0.05]"
                >
                  <LayoutCellsLarge className="h-4 w-4" />
                  <span>Role Dashboards (UI Preview)</span>
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4">
                <Button
                  as={Link}
                  href="/auth/signin"
                  variant="bordered"
                  onClick={() => setMobileOpen(false)}
                  className="h-10 rounded-xl border-white/15 bg-white/[0.03] text-sm font-medium text-white"
                >
                  Sign In
                </Button>
                <Button
                  as={Link}
                  href="/auth/signup"
                  onClick={() => setMobileOpen(false)}
                  className="h-10 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] text-sm font-semibold text-white"
                >
                  <span>Get Started</span>
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
