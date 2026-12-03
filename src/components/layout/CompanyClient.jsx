"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  CircleCheck,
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
import { addNewCompany, updateCompanyProfile } from "@/lib/actions";

/* ----------------------------- config ----------------------------- */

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

/* ----------------------------- styles ----------------------------- */

const autofill =
  "[&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#151722_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#fff] caret-white";

const card =
  "rounded-3xl border border-white/[0.09] bg-[#0F1017]/80 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl";
const label = "mb-1.5 block text-xs font-medium text-zinc-300";
const input =
  "h-11 w-full rounded-xl border border-white/10 bg-[#151722] px-4 text-sm text-white placeholder-zinc-500 transition focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none [color-scheme:dark]";
const wrap =
  "flex h-11 items-center gap-3 rounded-xl border border-white/10 bg-[#151722] px-3.5 transition focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20";
const bare = `w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none ${autofill}`;
const opt = "bg-[#151722] text-white";
const primaryBtn =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5B54F5] to-[#7C5CFA] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60";
const ghostBtn =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-zinc-200 backdrop-blur-md transition hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white";

const Req = () => <span className="text-indigo-400">*</span>;

const subscribeToMount = () => () => {};
const getMountSnapshot = () => true;
const getServerMountSnapshot = () => false;

/* ----------------------------- helpers ----------------------------- */

const idOf = (c) => String(c?._id ?? c?.id ?? "");

// uses createdAt when present, otherwise reads the creation time stored inside Mongo's _id
function createdDate(c) {
  if (c?.createdAt) return c.createdAt;
  const id = idOf(c);
  return /^[0-9a-f]{24}$/i.test(id)
    ? new Date(parseInt(id.slice(0, 8), 16) * 1000)
    : null;
}

function formatDate(date) {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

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

  if (!res.ok || !json?.success)
    throw new Error(json?.error?.message || "Logo upload failed");

  console.log("Logo image link:", json.data.url);
  return json.data.url;
}

/* ----------------------------- modal body ----------------------------- */
/* Mounted only while the modal is open, so its state (and the prefilled
   values in edit mode) is fresh every time. */

function ModalBody({ mode, company, loading, setLoading, onClose, onSuccess }) {
  const isEdit = mode === "edit";
  const fileRef = useRef(null);
  const submittingRef = useRef(false);

  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(
    isEdit ? company?.logo || "" : "",
  );
  const [logoRemoved, setLogoRemoved] = useState(false);
  const [brief, setBrief] = useState(isEdit ? company?.description || "" : "");
  const [error, setError] = useState("");

  // free the temporary preview url on unmount
  useEffect(() => {
    return () => {
      if (logoFile && logoPreview) URL.revokeObjectURL(logoPreview);
    };
  }, [logoFile, logoPreview]);

  const clearLogo = () => {
    if (fileRef.current) fileRef.current.value = "";
    setLogoFile(null);
    setLogoPreview("");
    setLogoRemoved(true);
  };

  const onLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_LOGO_MB * 1024 * 1024) {
      if (fileRef.current) fileRef.current.value = "";
      setError(`Logo must be smaller than ${MAX_LOGO_MB}MB.`);
      return;
    }
    setError("");
    setLogoFile(file);
    setLogoRemoved(false);
    setLogoPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;

    const form = e.currentTarget;
    setError("");
    setLoading(true);

    try {
      // new file → upload · removed → empty · otherwise keep the current url
      const logo = logoFile
        ? await uploadToImgbb(logoFile)
        : logoRemoved
          ? ""
          : company?.logo || "";

      const data = Object.fromEntries(new FormData(form));
      delete data.logo;
      const payload = { ...data, logo };

      const res = isEdit
        ? await handleUpdate(idOf(company), payload)
        : await addNewCompany(payload);

      if (!res?.success)
        throw new Error(res?.message || "Something went wrong.");

      onSuccess();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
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
                defaultValue={company?.name ?? ""}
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
              defaultValue={company?.industry ?? ""}
              className={input}
            >
              <option value="" disabled className="bg-[#151722] text-zinc-500">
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
                defaultValue={company?.website ?? ""}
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
                defaultValue={company?.location ?? ""}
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
              defaultValue={company?.employees ?? ""}
              className={`${input} pl-10`}
            >
              <option value="" disabled className="bg-[#151722] text-zinc-500">
                Select company size
              </option>
              {EMPLOYEE_RANGES.map((r) => (
                <option key={r} value={r} className={opt}>
                  {r}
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
              <p className="text-xs leading-relaxed text-red-300">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* footer */}
      <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-white/[0.07] bg-[#0F1017] px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
        <button
          type="button"
          onClick={onClose}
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
              {isEdit ? "Saving…" : "Registering…"}
            </>
          ) : isEdit ? (
            "Save Changes"
          ) : (
            "Register Company"
          )}
        </button>
      </div>
    </form>
  );
}

/* ----------------------------- modal shell ----------------------------- */

function CompanyModal({ open, mode, company, onClose, onSuccess }) {
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getMountSnapshot,
    getServerMountSnapshot,
  );
  const [loading, setLoading] = useState(false);
  const isEdit = mode === "edit";

  const close = () => {
    if (!loading) onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && !loading && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, loading, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="company-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-white/[0.09] bg-[#0F1017] shadow-[0_30px_90px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] sm:rounded-3xl"
          >
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/[0.07] px-6 py-5 sm:px-8">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
                  {isEdit ? (
                    <Pencil className="h-5 w-5" />
                  ) : (
                    <Factory className="h-5 w-5" />
                  )}
                </span>
                <div>
                  <h2
                    id="company-modal-title"
                    className="text-lg font-bold text-white"
                  >
                    {isEdit ? "Edit Company" : "Register Company"}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {isEdit
                      ? "Update your company profile. Changes appear on your public page."
                      : "Add your company details to start posting jobs and receiving applicants."}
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

            <ModalBody
              mode={mode}
              company={company}
              loading={loading}
              setLoading={setLoading}
              onClose={close}
              onSuccess={onSuccess}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/* ----------------------------- profile view ----------------------------- */

function InfoTile({ icon: Icon, label: title, children }) {
  return (
    <div className={`${card} flex items-center gap-4 p-5`}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          {title}
        </p>
        <div className="mt-0.5 truncate text-sm font-semibold text-white">
          {children}
        </div>
      </div>
    </div>
  );
}

function CompanyProfile({ company, onEdit }) {
  const site = company.website?.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div className="space-y-6">
      {/* hero — lightweight glass */}
      <FadeInUp delay={0.04}>
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_20px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
          {/* cover: soft light wash + glass shapes (gradients only, no heavy blur) */}
          <div
            className="relative h-32 overflow-hidden border-b border-white/[0.07] sm:h-40"
            style={{
              backgroundImage:
                "radial-gradient(60% 120% at 12% 0%, rgba(99,102,241,0.28), transparent 70%), radial-gradient(50% 110% at 92% 100%, rgba(139,92,246,0.20), transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))",
            }}
          >
            {/* faint dot pattern */}
            <div
              className="absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
                maskImage: "linear-gradient(180deg, black, transparent 90%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, black, transparent 90%)",
              }}
            />
            {/* glass orbs */}
            <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full border border-white/10 bg-gradient-to-br from-white/[0.10] to-white/[0.01]" />
            <div className="absolute right-24 top-10 hidden h-16 w-16 rounded-full border border-white/10 bg-gradient-to-br from-white/[0.08] to-transparent sm:block" />
            {/* top sheen */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>

          <div className="px-6 pb-7 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                {/* logo — z-10 keeps it above the cover */}
                <div className="relative z-10 -mt-12 shrink-0 rounded-[28px] border border-white/15 bg-white/[0.07] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md sm:-mt-14">
                  <div className="grid h-20 w-20 place-items-center overflow-hidden rounded-3xl bg-[#151722] sm:h-24 sm:w-24">
                    {company.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={company.logo}
                        alt={company.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-indigo-400">
                        {company.name?.[0]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="min-w-0 sm:pb-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {company.name}
                    </h1>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Active
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">
                    {company.industry}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onEdit}
                className={`${ghostBtn} self-start sm:self-auto`}
              >
                <Pencil className="h-4 w-4 text-indigo-400" />
                Edit Company
              </button>
            </div>
          </div>
        </section>
      </FadeInUp>

      {/* quick facts */}
      <FadeInUp delay={0.08}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <InfoTile icon={MapPin} label="Location">
            <span title={company.location}>{company.location || "—"}</span>
          </InfoTile>
          <InfoTile icon={Persons} label="Employees">
            {company.employees || "—"}
          </InfoTile>
          <InfoTile icon={Globe} label="Website">
            {company.website ? (
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                title={company.website}
                className="inline-flex max-w-full items-center gap-1 transition hover:text-indigo-300"
              >
                <span className="truncate">{site}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            ) : (
              "—"
            )}
          </InfoTile>
          <InfoTile icon={Calendar} label="Registered">
            {formatDate(createdDate(company))}
          </InfoTile>
        </div>
      </FadeInUp>

      {/* about + actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <FadeInUp delay={0.12}>
          <section className={`${card} h-full p-6 sm:p-8`}>
            <h2 className="flex items-center gap-2.5 text-base font-bold text-white">
              <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
              About {company.name}
            </h2>
            <p className="mt-4 whitespace-pre-line break-words text-sm leading-relaxed text-zinc-300">
              {company.description || "No description added yet."}
            </p>
          </section>
        </FadeInUp>

        <FadeInUp delay={0.16}>
          <section className={`${card} h-full p-6`}>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                <CircleCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-white">Ready to hire</h2>
                <p className="text-xs text-zinc-400">Your company is live.</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <Link
                href="/dashboard/recruiter/jobs/new"
                className={`${primaryBtn} w-full`}
              >
                Post a Job
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dashboard/recruiter/jobs"
                className={`${ghostBtn} w-full`}
              >
                <Briefcase className="h-4 w-4 text-indigo-400" />
                Manage Jobs
              </Link>
            </div>
          </section>
        </FadeInUp>
      </div>
    </div>
  );
}

/* ----------------------------- empty + error ----------------------------- */

function EmptyState({ onCreate }) {
  return (
    <FadeInUp delay={0.06}>
      <div className="relative overflow-hidden rounded-3xl border border-dashed border-white/[0.12] bg-[#0F1017]/60 px-6 py-16 text-center backdrop-blur-2xl sm:py-24">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-48"
          style={{
            backgroundImage:
              "radial-gradient(50% 100% at 50% 0%, rgba(99,102,241,0.18), transparent 70%)",
          }}
        />
        <div className="relative flex flex-col items-center">
          <span className="grid h-16 w-16 place-items-center rounded-2xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
            <Cubes3 className="h-7 w-7" />
          </span>
          <h2 className="mt-5 text-xl font-bold text-white">No data</h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
            You haven&apos;t registered a company yet. Register one to start
            posting jobs and receiving applicants.
          </p>
          <button
            type="button"
            onClick={onCreate}
            className={`${primaryBtn} mt-7 h-11 px-6`}
          >
            <Plus className="h-4 w-4" />
            Register Company
          </button>
        </div>
      </div>
    </FadeInUp>
  );
}

function ErrorState({ message }) {
  const router = useRouter();
  return (
    <FadeInUp delay={0.06}>
      <div className="flex flex-col items-center rounded-3xl border border-red-500/25 bg-red-500/[0.05] px-6 py-14 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-red-500/15 text-red-400">
          <TriangleExclamation className="h-6 w-6" />
        </span>
        <h2 className="mt-4 text-lg font-bold text-white">
          Couldn&apos;t load your company
        </h2>
        <p className="mt-2 max-w-sm text-sm text-zinc-400">{message}</p>
        <button
          type="button"
          onClick={() => router.refresh()}
          className={`${ghostBtn} mt-6`}
        >
          Try again
        </button>
      </div>
    </FadeInUp>
  );
}

/* ----------------------------- page ----------------------------- */

export default function CompanyClient({ company = null, error = "" }) {
  const router = useRouter();
  const [modal, setModal] = useState(null); // null | "create" | "edit"

  const closeModal = () => setModal(null);
  const onSuccess = () => {
    setModal(null);
    router.refresh(); // re-runs the server page → fresh data
  };

  return (
    <div className="space-y-8 pb-16">
      <FadeInUp>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            My Company
          </p>
          <p className="mt-1 max-w-xl text-sm text-zinc-400">
            {company
              ? "Your company profile as candidates see it."
              : "Register your company to start posting jobs."}
          </p>
        </div>
      </FadeInUp>

      {error ? (
        <ErrorState message={error} />
      ) : company ? (
        <CompanyProfile company={company} onEdit={() => setModal("edit")} />
      ) : (
        <EmptyState onCreate={() => setModal("create")} />
      )}

      <CompanyModal
        open={modal !== null}
        mode={modal ?? "create"}
        company={company}
        onClose={closeModal}
        onSuccess={onSuccess}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * YOUR UPDATE LOGIC — PATCH request goes here.
 *
 * id      → the company's _id
 * payload → { name, industry, website, location, employees, description, logo }
 *           (logo is the imgbb url: new upload, existing url, or "" if removed)
 *
 * Return { success: true } on success, or { success: false, message }
 * to show an error inside the modal. On success the modal closes and the
 * page refreshes by itself.
 * ------------------------------------------------------------------ */
async function handleUpdate(id, payload) {
  return await updateCompanyProfile(id, payload);
}
