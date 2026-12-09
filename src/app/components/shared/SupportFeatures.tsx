import { cn } from "@/lib/utils";

export interface SupportFeatureItem {
  readonly id: "queries" | "call" | "locate";
  readonly title: string;
  readonly description: string;
}

export const DEFAULT_SUPPORT_FEATURES: readonly SupportFeatureItem[] = [
  {
    id: "queries",
    title: "Having Queries?",
    description:
      "Save big this Black Friday with unbeatable deals on tech, home essentials.",
  },
  {
    id: "call",
    title: "Call Us Today",
    description:
      "Save big this Black Friday with unbeatable deals on tech, home essentials.",
  },
  {
    id: "locate",
    title: "Locate Us",
    description:
      "Save big this Black Friday with unbeatable deals on tech, home essentials.",
  },
] as const;

export interface SupportFeaturesProps {
  items?: readonly SupportFeatureItem[];
  className?: string;
}

function renderFeatureIcon(id: SupportFeatureItem["id"]) {
  if (id === "queries") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="size-10 shrink-0"
        fill="none"
      >
        <rect x="4" y="6" width="21" height="17" rx="4.5" fill="#F59E0B" />
        <path d="M9 23L6 28V23H9Z" fill="#F59E0B" />
        <rect x="15" y="13" width="21" height="17" rx="4.5" fill="#2563EB" />
        <path d="M31 30L34 35V30H31Z" fill="#2563EB" />
        <text
          x="14.5"
          y="18.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="800"
        >
          ?
        </text>
        <text
          x="25.5"
          y="25.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="800"
        >
          ?
        </text>
      </svg>
    );
  }

  if (id === "call") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="size-10 shrink-0"
        fill="none"
      >
        <path
          d="M11.6 7.5c.9-.7 2.2-.6 3 .3l3.1 3.7c.7.8.7 2 .1 2.9l-2 2.6a14.5 14.5 0 0 0 7.2 7.2l2.6-2c.9-.6 2.1-.6 2.9.1l3.7 3.1c.9.8 1 2.1.3 3l-1.9 2.4c-1.1 1.4-3 2-4.8 1.4C15.9 29 11 24.1 7.8 14.2c-.6-1.8 0-3.7 1.4-4.8l2.4-1.9Z"
          fill="#22C55E"
        />
        <path
          d="M23 9.5a8.5 8.5 0 0 1 7.5 7.5"
          stroke="#0EA5E9"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M23.5 14a4.5 4.5 0 0 1 2.5 2.5"
          stroke="#0EA5E9"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className="size-10 shrink-0"
      fill="none"
    >
      <path
        d="M20 4C12.8 4 7 9.7 7 16.8c0 9.1 11.4 18.2 12.1 18.8.5.4 1.3.4 1.8 0 .7-.6 12.1-9.7 12.1-18.8C33 9.7 27.2 4 20 4Z"
        fill="#EF4444"
      />
      <circle cx="20" cy="16.5" r="5.5" fill="#FDE047" />
    </svg>
  );
}

const SupportFeatures = ({
  items = DEFAULT_SUPPORT_FEATURES,
  className,
}: SupportFeaturesProps) => {
  return (
    <section
      aria-label="Customer support options"
      className={cn("w-full", className)}
    >
      <ul
        role="list"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6"
      >
        {items.map((item) => (
          <li key={item.id} className="min-w-0">
            <article className="flex h-full flex-col items-start gap-3 rounded-[20px] border border-[#EFEFEF] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
              {renderFeatureIcon(item.id)}
              <h2 className="text-base leading-[1.35] font-bold text-[#141414] sm:text-[1.0625rem]">
                {item.title}
              </h2>
              <p className="text-[0.8125rem] leading-[1.6] text-pretty text-[#666666]">
                {item.description}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SupportFeatures;
