import { DashboardSidebar } from "@/components/layout/DashboardSidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#07070A] text-white lg:flex-row">
      <DashboardSidebar />
      <div className="relative flex-1 overflow-x-hidden">
        {/* Subtle Top Aurora Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/3 h-80 w-[640px] rounded-full bg-indigo-600/15 blur-[130px]"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
          <h1 className="mb-6 text-2xl font-semibold text-white sm:text-3xl">
            Dashboard
          </h1>
          {children}
        </div>
      </div>
    </div>
  );
}
