import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  readonly label: string;
  readonly href: string;
}

export interface PageBannerProps {
  title: string;
  breadcrumbs: readonly BreadcrumbItem[];
  className?: string;
}

const PageBanner = ({ title, breadcrumbs, className }: PageBannerProps) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[22px] border border-white/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] md:rounded-[26px]",
        className
      )}
    >
      {/* Soft gradient banner artwork using shared hero backdrop positioned away from the ribbon */}
      <Image
        src="/hero-bg.png"
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1360px) calc(100vw - 5rem), 1280px"
        className="pointer-events-none object-cover object-left select-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/10 via-white/30 to-white/45"
      />

      <div className="relative z-10 flex min-h-[144px] flex-col items-center justify-center px-6 py-8 text-center sm:min-h-[164px] md:min-h-[180px] md:py-10">
        <h1 className="text-[1.5rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#0E0E0E] sm:text-[1.875rem] lg:text-[2.125rem]">
          {title}
        </h1>

        <nav
          aria-label="Breadcrumbs"
          className="ncom-breadcrumb mt-2.5"
        >
          <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-[0.8125rem]">
            {breadcrumbs.map((crumb, index) => {
              const isCurrent = index === breadcrumbs.length - 1;
              return (
                <li
                  key={`${crumb.href}-${crumb.label}`}
                  className="inline-flex items-center"
                >
                  <Link
                    href={crumb.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={cn(
                      "relative rounded-xs transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
                      isCurrent
                        ? "font-semibold text-[#141414]"
                        : "font-medium text-[#4A4A4A] hover:text-[#141414] hover:underline"
                    )}
                  >
                    {crumb.label}
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default PageBanner;
