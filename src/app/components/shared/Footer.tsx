"use client";

import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export interface FooterLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface FooterSocialItem {
  readonly id: "facebook" | "instagram" | "x";
  readonly label: string;
  readonly href: string;
}

export const FOOTER_LINKS: readonly FooterLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "All Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Testimonial", href: "/testimonials" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const FOOTER_SOCIALS: readonly FooterSocialItem[] = [
  {
    id: "facebook",
    label: "Follow N-Com on Facebook",
    href: "https://facebook.com",
  },
  {
    id: "instagram",
    label: "Follow N-Com on Instagram",
    href: "https://instagram.com",
  },
  {
    id: "x",
    label: "Follow N-Com on X",
    href: "https://x.com",
  },
] as const;

export interface FooterProps {
  description?: string;
  links?: readonly FooterLinkItem[];
  socials?: readonly FooterSocialItem[];
  className?: string;
}

const Footer = ({
  description = "Save big this Black Friday with unbeatable deals on tech, home essentials, fashion, and more! Limited stock.",
  links = FOOTER_LINKS,
  socials = FOOTER_SOCIALS,
  className,
}: FooterProps) => {
  const pathname = usePathname();
  const uid = useId();
  const igGradientId = `footer-ig-grad-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const renderSocialIcon = (id: FooterSocialItem["id"]) => {
    if (id === "facebook") {
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6 shrink-0"
          fill="none"
        >
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path
            d="M15.12 15.32l.49-3.17h-3.04v-2.06c0-.87.42-1.71 1.79-1.71h1.38V5.68s-1.26-.21-2.46-.21c-2.51 0-4.15 1.52-4.15 4.28v2.4H6.35v3.17h2.78V23c.56.09 1.13.13 1.72.13.59 0 1.17-.04 1.72-.13v-7.68h2.55Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    }

    if (id === "instagram") {
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6 shrink-0"
          fill="none"
        >
          <defs>
            <linearGradient
              id={igGradientId}
              x1="3"
              y1="21"
              x2="21"
              y2="3"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FCAF45" />
              <stop offset="35%" stopColor="#F77737" />
              <stop offset="68%" stopColor="#E1306C" />
              <stop offset="100%" stopColor="#833AB4" />
            </linearGradient>
          </defs>
          <rect
            x="2.25"
            y="2.25"
            width="19.5"
            height="19.5"
            rx="5.5"
            stroke={`url(#${igGradientId})`}
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="12"
            r="4.25"
            stroke={`url(#${igGradientId})`}
            strokeWidth="2"
          />
          <circle cx="17.4" cy="6.6" r="1.2" fill={`url(#${igGradientId})`} />
        </svg>
      );
    }

    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[22px] shrink-0 text-[#141414]"
        fill="currentColor"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
      </svg>
    );
  };

  return (
    <footer
      className={cn(
        "w-full border-t border-[#EAEAEA] bg-[#F7F7F7] font-sans text-[#141414]",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center px-4 py-12 sm:px-6 md:py-16 lg:px-10 lg:py-20">
        {/* Centered Brand Logo & Description */}
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="inline-flex items-center rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#111111]"
        >
          <Image
            src="/logo.png"
            alt="N-Com home"
            width={523}
            height={120}
            loading="lazy"
            className="block h-7 w-auto object-contain sm:h-8"
          />
        </Link>

        <p className="mt-4 max-w-[460px] text-center text-sm leading-[1.6] text-pretty text-[#525252] sm:text-[0.9375rem]">
          {description}
        </p>

        {/* Subtle Horizontal Divider */}
        <hr className="my-7 w-full max-w-[960px] border-0 border-t border-[#E6E6E6] sm:my-8" />

        {/* Footer Navigation Links */}
        <nav aria-label="Footer" className="w-full max-w-[960px]">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8 md:gap-x-10">
            {links.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-9 items-center rounded-md px-1.5 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
                      isCurrent
                        ? "font-bold text-[#141414] after:pointer-events-none after:absolute after:inset-x-1.5 after:bottom-0.5 after:border-b-2 after:border-[#141414] after:content-['']"
                        : "font-medium text-[#525252] hover:text-[#141414]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Social Media Icons */}
        <ul
          role="list"
          className="mt-5 flex items-center justify-center gap-2 sm:mt-6 sm:gap-3"
        >
          {socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex min-h-10 min-w-10 items-center justify-center rounded-full transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-110"
              >
                {renderSocialIcon(social.id)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
