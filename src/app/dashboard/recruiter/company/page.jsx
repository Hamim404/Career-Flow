"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  CircleCheck,
  CircleXmark,
  CloudArrowUpIn,
  Cubes3,
  Factory,
  Globe,
  MapPin,
  Pencil,
  Persons,
  Plus,
  TriangleExclamation,
  Xmark,
} from "@gravity-ui/icons";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { addNewCompany } from "@/lib/actions";

/* ----------------------------- data ----------------------------- */

// Replace with your fetched data. Empty array shows the "No data" state.
// Shape: { id, name, logo, industry, location, website, employees, description, status }
// status: "pending" | "approved" | "rejected"
const companies = [];

const INDUSTRIES = [
  "Fintech",
  "Artificial Intelligence",
  "Developer Tools",
  "E-Commerce",
  "Healthcare & Biotech",
  "Design & Creative",
  "SaaS",
  "Cybersecurity",
  "Education",
  "Other",
];

const EMPLOYEE_RANGES = [
  "1 – 10",
  "11 – 50",
  "51 – 100",
  "101 – 250",
  "251 – 500",
  "501 – 1,000",
  "1,000+",
];

const MAX_LOGO_MB = 2;

const STATUS = {
  pending: {
    label: "Pending",
    icon: Clock,
    cls: "border-amber-400/25 bg-amber-400/10 text-amber-400",
  },
  approved: {
    label: "Approved",
    icon: CircleCheck,
    cls: "border-emerald-400/25 bg-emerald-400/10 text-emerald-400",
  },
  rejected: {
    label: "Rejected",
    icon: CircleXmark,
    cls: "border-red-400/25 bg-red-400/10 text-red-400",
  },
};

/* ----------------------------- styles ----------------------------- */

// keeps the dark background when the browser autofills a field
const autofill =
  "[&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#151722_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#fff] caret-white";

const label = "mb-1.5 block text-xs font-medium text-zinc-300";
const input =
  "h-11 w-full rounded-xl border border-white/10 bg-[#151722] px-4 text-sm text-white placeholder-zinc-500 transition focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none [color-scheme:dark]";
const wrap =
  "flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#151722] px-3.5 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20";
const bare = `w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none ${autofill}`;
const opt = "bg-[#151722] text-white";
const primaryBtn =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60";

const Req = () => <span className="text-indigo-400">*</span>;

const subscribeToMount = () => () => {};
const getMountSnapshot = () => true;
const getServerMountSnapshot = () => false;

/* ----------------------------- imgbb ----------------------------- */

async function uploadToImgbb(file) {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!key) throw new Error("Missing NEXT_PUBLIC_IMGBB_API_KEY in .env");

  const body = new FormData();
  body.append("image", file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
    method: "POST",
    body,
  });
  const json = await res.json();

  if (!res.ok || !json?.success) {
    throw new Error(json?.error?.message || "Logo upload failed");
  }

  console.log("imgbb upload response:", json.data);
  console.log("Logo image link:", json.data.url);
  return json.data.url; // direct image URL
}

/* ----------------------------- modal ----------------------------- */

function RegisterCompanyModal({ open, onClose }) {
  const fileRef = useRef(null);
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getMountSnapshot,
    getServerMountSnapshot,
  );
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [brief, setBrief] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const resetAll = () => {
    if (logoPreview) URL.revokeObjectURL(logoPreview);
    if (fileRef.current) fileRef.current.value = "";
    setLogoFile(null);
    setLogoPreview("");
    setBrief("");
    setError("");
  };

  const close = () => {
    if (loading) return;
    resetAll();
    onClose();
  };

  // lock page scroll + close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, loading]);

  const clearLogo = () => {
    if (logoPreview) URL.revokeObjectURL(logoPreview);
    if (fileRef.current) fileRef.current.value = "";
    setLogoFile(null);
    setLogoPreview("");
  };

  const onLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return clearLogo();

    if (file.size > MAX_LOGO_MB * 1024 * 1024) {
      clearLogo();
      setError(`Logo must be smaller than ${MAX_LOGO_MB}MB.`);
      return;
    }
    if (logoPreview) URL.revokeObjectURL(logoPreview);
    setError("");
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setError("");
    setLoading(true);

    try {
      const logo = logoFile ? await uploadToImgbb(logoFile) : "";
      const data = Object.fromEntries(new FormData(form));
      delete data.logo; // raw file is replaced by the uploaded url

      const res = await addNewCompany({ ...data, logo });
      if (!res?.success) {
        throw new Error(res?.message || "Failed to register company.");
      }

      resetAll();
      onClose();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  // portal → escapes the animated page wrapper so `fixed` is relative to the screen
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
          {/* backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="register-company-title"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-white/[0.09] bg-[#0F1017] shadow-[0_30px_90px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] sm:rounded-3xl"
          >
            {/* header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/[0.07] px-6 py-5 sm:px-8">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
                  <Factory className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="register-company-title"
                    className="text-lg font-bold text-white"
                  >
                    Register Company
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Add your company details. An admin reviews every
                    registration before it goes public.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
              >
                <Xmark className="h-4 w-4" />
              </button>
            </div>

            {/* form */}
            <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
              {/* scrollable body */}
              <div
                aria-busy={loading}
                className={`min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8 ${
                  loading ? "pointer-events-none opacity-60" : ""
                }`}
              >
                {/* logo */}
                <div className="flex items-center gap-4">
                  <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border border-dashed border-white/15 bg-[#151722]">
                    {logoPreview ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={logoPreview}
                        alt="Logo preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Cubes3 className="h-7 w-7 text-zinc-600" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        htmlFor="logo"
                        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-xs font-semibold text-zinc-200 transition hover:border-indigo-400/40 hover:bg-indigo-500/10"
                      >
                        <CloudArrowUpIn className="h-4 w-4 text-indigo-400" />
                        {logoPreview ? "Replace" : "Upload logo"}
                      </label>
                      {logoPreview && (
                        <button
                          type="button"
                          onClick={clearLogo}
                          className="inline-flex h-9 items-center rounded-xl px-3 text-xs font-medium text-red-400 transition hover:bg-red-500/10"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <p className="mt-1.5 truncate text-[11px] text-zinc-500">
                      {logoFile?.name ||
                        `PNG, JPG or SVG. Square, max ${MAX_LOGO_MB}MB.`}
                    </p>
                    <input
                      ref={fileRef}
                      id="logo"
                      name="logo"
                      type="file"
                      accept="image/png,image/jpeg,image/svg+xml,image/webp"
                      onChange={onLogoChange}
                      className="sr-only"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={label}>
                      Company Name <Req />
                    </label>
                    <div className={wrap}>
                      <Factory className="h-4 w-4 shrink-0 text-indigo-400" />
                      <input
                        id="name"
                        name="name"
                        required
                        autoComplete="organization"
                        placeholder="e.g., Vercelis Cloud"
                        className={bare}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="industry" className={label}>
                      Industry <Req />
                    </label>
                    <select
                      id="industry"
                      name="industry"
                      required
                      defaultValue=""
                      className={input}
                    >
                      <option
                        value=""
                        disabled
                        className="bg-[#151722] text-zinc-500"
                      >
                        Select an industry
                      </option>
                      {INDUSTRIES.map((i) => (
                        <option key={i} value={i} className={opt}>
                          {i}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="website" className={label}>
                      Website URL
                    </label>
                    <div className={wrap}>
                      <Globe className="h-4 w-4 shrink-0 text-indigo-400" />
                      <input
                        id="website"
                        name="website"
                        type="url"
                        placeholder="https://yourcompany.com"
                        className={bare}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="location" className={label}>
                      Location <Req />
                    </label>
                    <div className={wrap}>
                      <MapPin className="h-4 w-4 shrink-0 text-indigo-400" />
                      <input
                        id="location"
                        name="location"
                        required
                        placeholder="City, Country"
                        className={bare}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="employees" className={label}>
                    Employee Count Range <Req />
                  </label>
                  <div className="relative">
                    <Persons className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-400" />
                    <select
                      id="employees"
                      name="employees"
                      required
                      defaultValue=""
                      className={`${input} pl-10`}
                    >
                      <option
                        value=""
                        disabled
                        className="bg-[#151722] text-zinc-500"
                      >
                        Select company size
                      </option>
                      {EMPLOYEE_RANGES.map((r) => (
                        <option key={r} value={r} className={opt}>
                          {r} employees
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="description"
                      className="text-xs font-medium text-zinc-300"
                    >
                      Brief Description <Req />
                    </label>
                    <span className="text-[11px] tabular-nums text-zinc-500">
                      {brief.length} / 300
                    </span>
                  </div>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    required
                    maxLength={300}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="In a few sentences: what does your company do and who do you hire?"
                    className="w-full resize-none rounded-2xl border border-white/10 bg-[#151722] p-4 text-sm leading-relaxed text-white placeholder-zinc-500 transition focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  />
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <p className="text-xs leading-relaxed text-zinc-300">
                    Saved as{" "}
                    <span className="font-semibold text-amber-400">
                      Pending
                    </span>{" "}
                    until an admin approves it.
                  </p>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-red-500/25 bg-red-500/[0.07] p-4"
                    >
                      <TriangleExclamation className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <p className="text-xs leading-relaxed text-red-300">
                        {error}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* footer — always visible */}
              <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-white/[0.07] bg-[#0F1017] px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
                <button
                  type="button"
                  onClick={close}
                  disabled={loading}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 text-xs font-semibold text-zinc-300 transition hover:bg-white/[0.08] disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`${primaryBtn} h-11 px-7`}
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Registering…
                    </>
                  ) : (
                    "Register Company"
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/* ----------------------------- page ----------------------------- */

export default function RecruiterCompanyPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-8 pb-16">
      {/* header */}
      <FadeInUp>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              My Company
            </h1>
            <p className="mt-1 max-w-xl text-sm text-zinc-400">
              Register and manage the companies you hire for. Approved companies
              appear publicly and can post jobs.
            </p>
          </div>
          {companies.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={primaryBtn}
            >
              <Plus className="h-4 w-4" />
              Register Company
            </button>
          )}
        </div>
      </FadeInUp>

      {/* list / empty */}
      {companies.length === 0 ? (
        <FadeInUp delay={0.06}>
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-white/[0.12] bg-[#0F1017]/60 px-6 py-16 text-center backdrop-blur-2xl sm:py-20">
            <span className="grid h-16 w-16 place-items-center rounded-2xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
              <Cubes3 className="h-7 w-7" />
            </span>
            <h2 className="mt-5 text-lg font-bold text-white">No data</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
              You haven&apos;t registered a company yet. Register one to start
              posting jobs and receiving applicants.
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`${primaryBtn} mt-7 h-11 px-6`}
            >
              <Plus className="h-4 w-4" />
              Register Company
            </button>
          </div>
        </FadeInUp>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {companies.map((c, i) => {
            const s = STATUS[c.status] ?? STATUS.pending;
            const Icon = s.icon;
            return (
              <FadeInUp key={c.id} delay={0.05 * i}>
                <article className="h-full rounded-3xl border border-white/[0.09] bg-[#0F1017]/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-[#151722]">
                        {c.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={c.logo}
                            alt={c.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="text-lg font-bold text-indigo-400">
                            {c.name?.[0]}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-white">
                          {c.name}
                        </h3>
                        <p className="truncate text-xs text-zinc-400">
                          {c.industry}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${s.cls}`}
                    >
                      <Icon className="h-3 w-3" />
                      {s.label}
                    </span>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                    {c.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-4 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                      {c.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Persons className="h-3.5 w-3.5 text-indigo-400" />
                      {c.employees}
                    </span>
                    {c.website && (
                      <span className="inline-flex items-center gap-1.5">
                        <Globe className="h-3.5 w-3.5 text-indigo-400" />
                        {c.website.replace(/^https?:\/\//, "")}
                      </span>
                    )}
                    <button
                      type="button"
                      className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 font-semibold text-zinc-200 transition hover:bg-white/[0.08]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                  </div>
                </article>
              </FadeInUp>
            );
          })}
        </div>
      )}

      <RegisterCompanyModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
