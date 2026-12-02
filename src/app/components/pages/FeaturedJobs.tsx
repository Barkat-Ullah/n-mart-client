"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { FEATURED_JOBS, type JobPosting } from "@/lib/demo-jobs";
import JobCard from "../shared/JobCard";

export interface JobApplicationPayload {
  job: JobPosting;
  fullName: string;
  email: string;
  portfolioUrl: string;
}

export interface FeaturedJobsProps {
  title?: string;
  subtitle?: string;
  badgeLabel?: string;
  seeAllLabel?: string;
  seeAllHref?: string;
  onSeeAllClick?: () => void;
  jobs?: readonly JobPosting[];
  onApply?: (job: JobPosting) => void;
  onSubmitApplication?: (payload: JobApplicationPayload) => void | Promise<void>;
  onToggleSave?: (job: JobPosting, saved: boolean) => void;
  className?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SEE_ALL_PILL_CLASSES =
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#DCDCDC] bg-[#F7F7F7] px-6 py-2 text-sm font-semibold whitespace-nowrap text-[#141414] transition-colors hover:border-[#141414] hover:bg-[#141414] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer";

const FeaturedJobs = ({
  title = "Featured Jobs",
  subtitle = "Verified roles posted by leading marketplace companies — apply directly in seconds.",
  seeAllLabel = "See All Jobs",
  seeAllHref = "/jobs",
  onSeeAllClick,
  jobs = FEATURED_JOBS,
  onApply,
  onSubmitApplication,
  onToggleSave,
  className,
}: FeaturedJobsProps) => {
  const uid = useId();
  const headingId = `${uid}-heading`;
  const dialogTitleId = `${uid}-dialog-title`;
  const nameId = `${uid}-applicant-name`;
  const emailId = `${uid}-applicant-email`;
  const portfolioId = `${uid}-applicant-portfolio`;
  const nameErrorId = `${uid}-name-error`;
  const emailErrorId = `${uid}-email-error`;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [appliedJobIds, setAppliedJobIds] = useState<ReadonlySet<string>>(
    () => new Set()
  );

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "submitted"
  >("idle");

  // Safari fallback for closedby="any" light dismiss without breaking text-selection drags
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === "undefined") return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const resetFormState = () => {
    setFullName("");
    setEmail("");
    setPortfolioUrl("");
    setNameError(null);
    setEmailError(null);
    setSubmitState("idle");
  };

  const handleOpenApply = (job: JobPosting) => {
    if (onApply) {
      onApply(job);
      return;
    }

    resetFormState();
    setSelectedJob(job);

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => {
        nameInputRef.current?.focus();
      });
    }
  };

  const handleDialogClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    setSelectedJob(null);
    resetFormState();
  };

  const handleApplicationSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    if (!selectedJob) return;

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    const nextNameError = trimmedName ? null : "Please enter your full name.";
    const nextEmailError = !trimmedEmail
      ? "Please enter your email address."
      : !EMAIL_PATTERN.test(trimmedEmail)
        ? "Please enter a valid email address, such as name@example.com."
        : null;

    setNameError(nextNameError);
    setEmailError(nextEmailError);

    if (nextNameError) {
      nameInputRef.current?.focus();
      return;
    }
    if (nextEmailError) {
      emailInputRef.current?.focus();
      return;
    }

    setSubmitState("submitting");
    try {
      await onSubmitApplication?.({
        job: selectedJob,
        fullName: trimmedName,
        email: trimmedEmail,
        portfolioUrl: portfolioUrl.trim(),
      });
      setAppliedJobIds((prev) => new Set(prev).add(selectedJob.id));
      setSubmitState("submitted");
    } catch {
      setSubmitState("idle");
      setEmailError("Could not submit right now. Please try again.");
      emailInputRef.current?.focus();
    }
  };

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "w-full border-y border-[#E6E6E6] bg-white font-sans text-[#141414]",
        className
      )}
    >
      <div className="mx-auto w-full max-w-340 px-4 py-10 sm:px-6 md:py-12 lg:px-10 lg:py-14">
        {/* Distinct Section Header */}
        <div className="mb-7 flex flex-col gap-4 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-155">
       

            <h2
              id={headingId}
              className="mt-2.5 text-[1.375rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#141414] sm:text-[1.625rem] lg:text-[1.875rem]"
            >
              {title}
            </h2>

            <p className="mt-1.5 text-sm leading-[1.55] text-pretty text-[#525252] sm:text-[0.9375rem]">
              {subtitle}
            </p>
          </div>

          {onSeeAllClick ? (
            <button
              type="button"
              onClick={onSeeAllClick}
              className={SEE_ALL_PILL_CLASSES}
            >
              {seeAllLabel}
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
            </button>
          ) : (
            <Link href={seeAllHref} className={SEE_ALL_PILL_CLASSES}>
              {seeAllLabel}
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
            </Link>
          )}
        </div>

        {/* Featured Job Cards Grid */}
        <ul
          role="list"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:gap-6"
        >
          {jobs.map((job) => (
            <li key={job.id} className="min-w-0">
              <JobCard
                job={job}
                isApplied={appliedJobIds.has(job.id)}
                onApply={handleOpenApply}
                onToggleSave={onToggleSave}
              />
            </li>
          ))}
        </ul>
      </div>

      {/* Native Modal Dialog for Quick Apply */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={handleDialogClose}
        className="job-apply-dialog m-auto w-[min(calc(100dvw-2rem),480px)] rounded-3xl border border-[#E6E6E6] bg-white p-0 text-[#141414] shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#7349E8]">
                {selectedJob ? `${selectedJob.company} · ${selectedJob.location}` : ""}
              </p>
              <h1
                id={dialogTitleId}
                className="mt-1 text-lg leading-[1.3] font-bold text-balance text-[#141414] sm:text-xl"
              >
                {selectedJob ? `Apply for ${selectedJob.title}` : "Apply for Role"}
              </h1>
              {selectedJob && (
                <p className="mt-1 text-xs font-medium text-[#5C5C5C] tabular-nums">
                  {selectedJob.employmentType} · {selectedJob.salaryRange}
                  {selectedJob.salaryPeriod}
                </p>
              )}
            </div>

            <button
              type="button"
              aria-label="Close application dialog"
              onClick={() => dialogRef.current?.close()}
              className="flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#525252] transition-colors hover:bg-[#F3F3F3] hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
            >
              <X aria-hidden="true" className="size-4" strokeWidth={2} />
            </button>
          </div>

          {submitState === "submitted" && selectedJob ? (
            <div className="mt-6 flex flex-col items-center rounded-[18px] bg-[#F6FEF9] px-5 py-7 text-center">
              <CheckCircle2
                aria-hidden="true"
                className="size-11 text-[#16A34A]"
                strokeWidth={1.75}
              />
              <p className="mt-3 text-base font-bold text-[#141414]">
                Application Submitted!
              </p>
              <p className="mt-1.5 text-sm leading-[1.55] text-pretty text-[#525252]">
                Your application for{" "}
                <strong className="font-semibold text-[#141414]">
                  {selectedJob.title}
                </strong>{" "}
                at{" "}
                <strong className="font-semibold text-[#141414]">
                  {selectedJob.company}
                </strong>{" "}
                has been sent.
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#141414] px-7 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#333333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              aria-labelledby={dialogTitleId}
              method="POST"
              action="/api/jobs/apply"
              noValidate
              onSubmit={handleApplicationSubmit}
              className="mt-5 space-y-4"
            >
              <div>
                <label
                  htmlFor={nameId}
                  className="mb-1.5 block text-sm font-semibold text-[#141414]"
                >
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id={nameId}
                  name="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (nameError && e.target.value.trim()) setNameError(null);
                  }}
                  onBlur={() => {
                    if (fullName.length > 0 && !fullName.trim()) {
                      setNameError("Please enter your full name.");
                    }
                  }}
                  autoComplete="name"
                  enterKeyHint="next"
                  aria-invalid={nameError ? "true" : undefined}
                  aria-describedby={nameError ? nameErrorId : undefined}
                  placeholder="Alex Morgan"
                  className={cn(
                    "min-h-12 w-full rounded-[14px] border bg-white px-4 py-2.5 text-base text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
                    nameError ? "border-[#DC2626]" : "border-[#D4D4D4]"
                  )}
                />
                {nameError && (
                  <p
                    id={nameErrorId}
                    role="status"
                    aria-live="polite"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                  >
                    <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
                    {nameError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={emailId}
                  className="mb-1.5 block text-sm font-semibold text-[#141414]"
                >
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailInputRef}
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    const next = e.target.value;
                    setEmail(next);
                    if (emailError && EMAIL_PATTERN.test(next.trim())) {
                      setEmailError(null);
                    }
                  }}
                  onBlur={() => {
                    if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
                      setEmailError(
                        "Please enter a valid email address, such as name@example.com."
                      );
                    }
                  }}
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  aria-invalid={emailError ? "true" : undefined}
                  aria-describedby={emailError ? emailErrorId : undefined}
                  placeholder="alex@example.com"
                  className={cn(
                    "min-h-12 w-full rounded-[14px] border bg-white px-4 py-2.5 text-base placeholder:text-[#767676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
                    emailError ? "border-[#DC2626]" : "border-[#D4D4D4]"
                  )}
                />
                {emailError && (
                  <p
                    id={emailErrorId}
                    role="status"
                    aria-live="polite"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                  >
                    <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
                    {emailError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={portfolioId}
                  className="mb-1.5 block text-sm font-semibold text-[#141414]"
                >
                  Resume / Portfolio URL{" "}
                  <span className="font-normal text-[#666666]">(optional)</span>
                </label>
                <input
                  id={portfolioId}
                  name="portfolioUrl"
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  autoComplete="url"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="done"
                  placeholder="https://linkedin.com/in/your-profile"
                  className="min-h-12 w-full rounded-[14px] border border-[#D4D4D4] bg-white px-4 py-2.5 text-base text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                />
              </div>

              <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#DCDCDC] bg-white px-6 py-2 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#F3F3F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#7349E8] px-7 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(115,73,232,0.28)] transition-colors hover:bg-[#6237DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-75 motion-safe:active:scale-[0.98] cursor-pointer"
                >
                  {submitState === "submitting"
                    ? "Submitting..."
                    : "Submit Application"}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </section>
  );
};

export default FeaturedJobs;

