import type { StaticImageData } from "next/image";

import amazonLogo from "../../public/brand/amazon.png";
import lufthansaLogo from "../../public/brand/lufthansa.png";
import zaraLogo from "../../public/brand/zara.png";
import pumaLogo from "../../public/brand/fuma.png";
import husqvarnaLogo from "../../public/brand/husqvarma.png";
import necxLogo from "../../public/brand/necx.png";

export type WorkMode = "Remote" | "Hybrid" | "On-site";
export type EmploymentType = "Full-Time" | "Part-Time" | "Contract";

export interface JobPosting {
  readonly id: string;
  readonly title: string;
  readonly company: string;
  readonly companyLogo?: StaticImageData | string;
  readonly verified?: boolean;
  readonly location: string;
  readonly workMode: WorkMode;
  readonly employmentType: EmploymentType;
  readonly experience: string;
  readonly salaryRange: string;
  readonly salaryPeriod: string;
  readonly summary: string;
  readonly skills: readonly string[];
  readonly postedAt: string;
  readonly applicantsCount: number;
  readonly href: string;
}

export const FEATURED_JOBS: readonly JobPosting[] = [
  {
    id: "job-senior-frontend-amazon",
    title: "Senior Frontend Engineer",
    company: "Amazon",
    companyLogo: amazonLogo,
    verified: true,
    location: "Remote · Global",
    workMode: "Remote",
    employmentType: "Full-Time",
    experience: "4+ yrs",
    salaryRange: "$115k – $145k",
    salaryPeriod: "/yr",
    summary:
      "Lead storefront performance, accessible design systems, and next-gen shopping flows for millions of shoppers.",
    skills: ["Next.js", "TypeScript"],
    postedAt: "2 days ago",
    applicantsCount: 24,
    href: "/jobs/senior-frontend-engineer",
  },
  {
    id: "job-product-designer-zara",
    title: "Lead Product Designer (UI/UX)",
    company: "ZARA",
    companyLogo: zaraLogo,
    verified: true,
    location: "London · Hybrid",
    workMode: "Hybrid",
    employmentType: "Full-Time",
    experience: "3–5 yrs",
    salaryRange: "$90k – $115k",
    salaryPeriod: "/yr",
    summary:
      "Craft mobile-first fashion discovery, interactive lookbooks, and high-converting checkout experiences.",
    skills: ["Figma", "Design Systems"],
    postedAt: "1 day ago",
    applicantsCount: 18,
    href: "/jobs/lead-product-designer",
  },
  {
    id: "job-supply-chain-lufthansa",
    title: "Logistics & Supply Chain Lead",
    company: "Lufthansa",
    companyLogo: lufthansaLogo,
    verified: true,
    location: "Frankfurt · On-site",
    workMode: "On-site",
    employmentType: "Full-Time",
    experience: "5+ yrs",
    salaryRange: "$98k – $122k",
    salaryPeriod: "/yr",
    summary:
      "Optimize cross-border fulfillment routes, seller inventory SLAs, and real-time shipment visibility.",
    skills: ["Operations", "Analytics"],
    postedAt: "3 days ago",
    applicantsCount: 12,
    href: "/jobs/logistics-supply-chain-lead",
  },
  {
    id: "job-growth-marketing-puma",
    title: "E-Commerce Growth Manager",
    company: "Puma",
    companyLogo: pumaLogo,
    verified: true,
    location: "Remote · EMEA",
    workMode: "Remote",
    employmentType: "Full-Time",
    experience: "3+ yrs",
    salaryRange: "$82k – $104k",
    salaryPeriod: "/yr",
    summary:
      "Drive seasonal flash campaigns, lifecycle retention, and marketplace conversion experiments.",
    skills: ["Performance", "CRO"],
    postedAt: "5 hours ago",
    applicantsCount: 31,
    href: "/jobs/ecommerce-growth-manager",
  },
  {
    id: "job-mobile-engineer-husqvarna",
    title: "Mobile App Engineer (React Native)",
    company: "Husqvarna",
    companyLogo: husqvarnaLogo,
    verified: true,
    location: "Stockholm · Hybrid",
    workMode: "Hybrid",
    employmentType: "Contract",
    experience: "3–6 yrs",
    salaryRange: "$75 – $95",
    salaryPeriod: "/hr",
    summary:
      "Build connected smart-device companion features, offline-first sync, and smooth gesture interactions.",
    skills: ["React Native", "BLE"],
    postedAt: "4 days ago",
    applicantsCount: 9,
    href: "/jobs/mobile-app-engineer",
  },
  {
    id: "job-data-analyst-necx",
    title: "Marketplace Data & Pricing Analyst",
    company: "NECX",
    companyLogo: necxLogo,
    verified: true,
    location: "Remote · Global",
    workMode: "Remote",
    employmentType: "Full-Time",
    experience: "2–4 yrs",
    salaryRange: "$78k – $96k",
    salaryPeriod: "/yr",
    summary:
      "Turn seller behavior, demand forecasting, and promotional elasticity into actionable pricing insights.",
    skills: ["SQL", "Python"],
    postedAt: "Today",
    applicantsCount: 15,
    href: "/jobs/marketplace-data-pricing-analyst",
  },
] as const;

