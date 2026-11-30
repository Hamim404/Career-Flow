"use client";

import Link from "next/link";

export function CareerFlowLogo({ size = "md" }) {
  const textSize = size === "sm" ? "text-lg" : "text-[22px]";
  const iconSize = size === "sm" ? "h-6 w-6" : "h-7 w-7";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 select-none focus:outline-none"
    >
      <span
        className={`relative flex ${iconSize} items-center justify-center rounded-lg bg-gradient-to-br from-[#6366F1] via-[#7C3AED] to-[#F59E0B] p-[1.5px] shadow-[0_0_20px_rgba(99,102,241,0.45)] transition-transform duration-300 group-hover:scale-105`}
      >
        <span className="flex h-full w-full items-center justify-center rounded-[6.5px] bg-[#090A0F]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 text-white"
            xmlns="http://w3.org"
          >
            <path
              d="M4 15C6.5 15 8.5 9 12 9C15.5 9 16.5 15 20 15"
              stroke="url(#cf-grad)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="20" cy="15" r="2" fill="#F59E0B" />
            <defs>
              <linearGradient
                id="cf-grad"
                x1="4"
                y1="9"
                x2="20"
                y2="15"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#60A5FA" />
                <stop offset="0.55" stopColor="#8B5CF6" />
                <stop offset="1" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </span>

      <span className={`${textSize} font-bold tracking-tight text-white`}>
        career
        <span className="bg-gradient-to-r from-[#818CF8] via-[#A78BFA] to-[#FBBF24] bg-clip-text text-transparent">
          flow
        </span>
      </span>
    </Link>
  );
}
