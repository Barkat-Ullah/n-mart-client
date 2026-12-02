"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Check,
  Clock,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { JobPosting } from "@/lib/demo-jobs";

export interface JobCardProps {
  job: JobPosting;
  isApplied?: boolean;
  onApply: (job: JobPosting) => void;
  onToggleSave?: (job: JobPosting, saved: boolean) => void;
  className?: string;
}

const JobCard = ({
  job,
  isApplied = false,
  onApply,
  onToggleSave,
  className,
}: JobCardProps) => {
  const [isSaved, setIsSaved] = useState(false);

  const handleToggleSave = () => {
    const next = !isSaved;
    setIsSaved(next);
    onToggleSave?.(job, next);
  };

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col gap-4 overflow-hidden rounded-[22px] border border-[#E8E8E8] bg-[#FAFAFA] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-[background-color,border-color,box-shadow] duration-200 hover:border-[#C9B8FA] hover:bg-white hover:shadow-[0_14px_32px_rgba(115,73,232,0.08)] sm:p-6",
        "before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-[3px] before:rounded-b-full before:bg-[#7349E8] before:opacity-0 before:content-[''] group-hover:before:opacity-100 motion-safe:before:transition-opacity motion-safe:before:duration-200",
        className
      )}
    >
      {/* Top Row: Company Brand Badge + Location + Bookmark */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] border border-[#EAEAEA] bg-white p-2 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
            {job.companyLogo ? (
              <Image
                src={job.companyLogo}
                alt={`${job.company} logo`}
                width={typeof job.companyLogo === "string" ? 40 : undefined}
                height={typeof job.companyLogo === "string" ? 40 : undefined}
                loading="lazy"
                sizes="40px"
                className="block h-auto max-h-7 w-auto max-w-full object-contain"
              />
            ) : (
              <span
                aria-hidden="true"
                className="text-base font-bold text-[#7349E8]"
              >
                {job.company.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="truncate text-sm font-semibold text-[#141414]">
                {job.company}
              </span>
              {job.verified && (
                <BadgeCheck
                  aria-label="Verified company"
                  className="size-4 shrink-0 text-[#7349E8]"
                  strokeWidth={2}
                />
              )}
            </div>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-[#666666]">
              <MapPin
                aria-hidden="true"
                className="size-3.5 shrink-0 text-[#767676]"
                strokeWidth={1.75}
              />
              <span className="truncate">{job.location}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleSave}
          aria-pressed={isSaved}
          aria-label={
            isSaved
              ? `Remove ${job.title} at ${job.company} from saved jobs`
              : `Save ${job.title} at ${job.company}`
          }
          className={cn(
            "flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
            isSaved
              ? "border-[#D8C9FF] bg-[#F3EEFF] text-[#7349E8]"
              : "border-[#E5E5E5] bg-white text-[#525252] hover:border-[#C4C4C4] hover:text-[#141414]"
          )}
        >
          <Bookmark
            aria-hidden="true"
            className={cn("size-4", isSaved && "fill-current")}
            strokeWidth={1.75}
          />
        </button>
      </div>

      {/* Role Title & Concise Summary */}
      <div className="flex flex-col gap-1.5">
        <h3 className="text-[1.0625rem] leading-[1.3] font-bold tracking-[-0.01em] text-[#141414] sm:text-[1.125rem]">
          <Link
            href={job.href}
            className="rounded-xs transition-colors hover:text-[#7349E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {job.title}
          </Link>
        </h3>

        <p className="line-clamp-2 text-[0.8125rem] leading-[1.55] text-pretty text-[#5C5C5C]">
          {job.summary}
        </p>
      </div>

      {/* Job Attribute & Skill Chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex min-h-7 items-center rounded-full bg-[#F3EEFF] px-3 py-1 text-xs font-semibold text-[#5B21B6]">
          {job.employmentType}
        </span>
        <span className="inline-flex min-h-7 items-center rounded-full bg-[#EFEFEF] px-3 py-1 text-xs font-medium text-[#3F3F3F]">
          {job.experience}
        </span>
        {job.skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex min-h-7 items-center rounded-full border border-[#E5E5E5] bg-white px-2.5 py-1 text-xs font-medium text-[#4A4A4A]"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Dashed Ticket Footer: Salary + Posted Meta + Apply Button */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#E2E2E2] pt-4">
        <div className="min-w-0">
          <p className="text-[0.9375rem] leading-tight font-bold text-[#141414] tabular-nums sm:text-base">
            {job.salaryRange}
            <span className="text-xs font-medium text-[#666666]">
              {job.salaryPeriod}
            </span>
          </p>
          <p className="mt-1 flex items-center gap-1 text-[0.75rem] text-[#666666]">
            <Clock
              aria-hidden="true"
              className="size-3 shrink-0"
              strokeWidth={1.75}
            />
            <span>
              {job.postedAt} · {job.applicantsCount} applicants
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onApply(job)}
          disabled={isApplied}
          className={cn(
            "inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
            isApplied
              ? "border border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D] cursor-default"
              : "bg-[#141414] text-white group-hover:bg-[#7349E8] group-hover:shadow-[0_6px_18px_rgba(115,73,232,0.28)] hover:bg-[#6237DB] motion-safe:active:scale-[0.98] cursor-pointer"
          )}
        >
          {isApplied ? (
            <>
              <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
              Applied
            </>
          ) : (
            <>
              Apply Now
              <ArrowRight
                aria-hidden="true"
                className="size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </>
          )}
          <span className="sr-only">
            {" "}
            — {job.title} at {job.company}
          </span>
        </button>
      </div>
    </article>
  );
};

export default JobCard;

