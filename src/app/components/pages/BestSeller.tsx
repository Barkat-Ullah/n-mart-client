"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  BEST_SELLER_TABS,
  type BestSellerTab,
  type StoreProduct,
} from "@/lib/demo-products";
import StoreProductCard from "../shared/StoreProductCard";

export interface BestSellerProps {
  title?: string;
  tabs?: readonly BestSellerTab[];
  onAddToCart?: (product: StoreProduct) => void;
  onToggleWishlist?: (product: StoreProduct, wishlisted: boolean) => void;
  onBuyNow?: (product: StoreProduct) => void;
  className?: string;
}

const BestSeller = ({
  title = "Best Seller",
  tabs = BEST_SELLER_TABS,
  onAddToCart,
  onToggleWishlist,
  onBuyNow,
  className,
}: BestSellerProps) => {
  const uid = useId();
  const headingId = `${uid}-heading`;

  const [selectedIndex, setSelectedIndex] = useState(0);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);

  const selectTab = useCallback(
    (index: number, shouldFocus = false) => {
      const bounded = ((index % tabs.length) + tabs.length) % tabs.length;
      setSelectedIndex(bounded);

      const tabEl = tabRefs.current[bounded];
      if (tabEl) {
        if (shouldFocus) {
          tabEl.focus();
        }
        tabEl.scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
      }
    },
    [tabs.length]
  );

  // Sync roving tabindex & ARIA roles only when native focusgroup is unsupported
  useEffect(() => {
    const tablist = tablistRef.current;
    if (!tablist) return;

    const hasNativeFocusGroup =
      typeof HTMLElement !== "undefined" &&
      Object.hasOwn(HTMLElement.prototype, "focusGroup");

    if (hasNativeFocusGroup) return;

    tablist.setAttribute("role", "tablist");
    tabRefs.current.forEach((tab, index) => {
      if (!tab) return;
      tab.setAttribute("role", "tab");
      tab.tabIndex = index === selectedIndex ? 0 : -1;
    });
  }, [selectedIndex, tabs.length]);

  // Selection follows focus when native focusgroup moves focus between tabs
  useEffect(() => {
    const tablist = tablistRef.current;
    if (!tablist) return;

    const hasNativeFocusGroup =
      typeof HTMLElement !== "undefined" &&
      Object.hasOwn(HTMLElement.prototype, "focusGroup");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (hasNativeFocusGroup) return;

      const currentIndex = tabRefs.current.findIndex(
        (tab) => tab === document.activeElement
      );
      if (currentIndex < 0) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        selectTab(currentIndex + 1, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        selectTab(currentIndex - 1, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        selectTab(0, true);
      } else if (event.key === "End") {
        event.preventDefault();
        selectTab(tabs.length - 1, true);
      }
    };

    tablist.addEventListener("keydown", handleKeyDown);
    return () => tablist.removeEventListener("keydown", handleKeyDown);
  }, [selectTab, tabs.length]);

  // Activate hidden="until-found" tab panel on browser Find-in-Page (beforematch)
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    panelRefs.current.forEach((panel, index) => {
      if (!panel) return;
      const handleBeforeMatch = () => {
        selectTab(index, false);
      };
      panel.addEventListener("beforematch", handleBeforeMatch);
      cleanups.push(() =>
        panel.removeEventListener("beforematch", handleBeforeMatch)
      );
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [selectTab, tabs.length]);

  // Edge-fade fallback via IntersectionObserver when scroll-driven animations are unsupported
  useEffect(() => {
    const scroller = tablistRef.current;
    if (!scroller || typeof CSS === "undefined") return;
    if (CSS.supports("animation-timeline", "scroll()")) return;

    const first = tabRefs.current[0];
    const last = tabRefs.current[tabs.length - 1];
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          if (target === first) {
            scroller.classList.toggle("more-start", intersectionRatio < 1);
          } else if (target === last) {
            scroller.classList.toggle("more-end", intersectionRatio < 1);
          }
        }
      },
      { root: scroller, threshold: 1, rootMargin: "1px" }
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, [tabs.length]);

  return (
    <section
      aria-labelledby={headingId}
      className={cn("w-full bg-[#F7F7F7] font-sans text-[#141414]", className)}
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 py-10 sm:px-6 md:py-12 lg:px-10 lg:py-14">
        {/* Header + Single-Row Scrollable Tablist */}
        <div className="mb-6 flex flex-col gap-4 md:mb-7 md:flex-row md:items-center md:justify-between lg:mb-8">
          <h2
            id={headingId}
            className="text-[1.375rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#141414] sm:text-[1.625rem] lg:text-[1.75rem]"
          >
            {title}
          </h2>

          <div
            ref={tablistRef}
            aria-label={`${title} categories`}
            {...({ focusgroup: "tablist nomemory" } as Record<string, string>)}
            className="tabs-scroller flex flex-nowrap items-center gap-2 py-1"
          >
            {tabs.map((tab, index) => {
              const isSelected = index === selectedIndex;
              const tabId = `${uid}-tab-${tab.id}`;

              return (
                // eslint-disable-next-line jsx-a11y/role-supports-aria-props -- focusgroup="tablist" infers role="tab" natively; fallback assigns role="tab"
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  id={tabId}
                  aria-selected={isSelected}
                  {...(isSelected
                    ? ({ focusgroupstart: "" } as Record<string, string>)
                    : {})}
                  onClick={() => selectTab(index, false)}
                  onFocus={() => {
                    if (index !== selectedIndex) {
                      selectTab(index, false);
                    }
                  }}
                  className={cn(
                    "relative inline-flex min-h-10 flex-none snap-start items-center justify-center rounded-full border px-5 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:min-h-11 sm:px-6 cursor-pointer",
                    "border-[#E2E2E2] bg-white text-[#1A1A1A] hover:border-[#C4C4C4] hover:bg-[#FAFAFA]",
                    "aria-selected:border-[#141414] aria-selected:bg-[#141414] aria-selected:text-white aria-selected:hover:border-[#141414] aria-selected:hover:bg-[#141414]",
                    "aria-selected:after:pointer-events-none aria-selected:after:absolute aria-selected:after:inset-x-5 aria-selected:after:bottom-1 aria-selected:after:border-b-2 aria-selected:after:border-current aria-selected:after:content-['']"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panels sharing one grid cell (no padding/border on panel for hidden="until-found") */}
        <div className="grid grid-cols-1 grid-rows-1">
          {tabs.map((tab, index) => {
            const isSelected = index === selectedIndex;
            const tabId = `${uid}-tab-${tab.id}`;

            return (
              <div
                key={tab.id}
                ref={(el) => {
                  panelRefs.current[index] = el;
                }}
                role="tabpanel"
                aria-labelledby={tabId}
                {...(!isSelected
                  ? ({ hidden: "until-found" } as Record<string, string>)
                  : {})}
                className="col-start-1 row-start-1"
              >
                <ul
                  role="list"
                  className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5"
                >
                  {tab.products.map((product) => (
                    <li key={product.id} className="min-w-0">
                      <StoreProductCard
                        product={product}
                        variant="horizontal"
                        onAddToCart={onAddToCart}
                        onToggleWishlist={onToggleWishlist}
                        onBuyNow={onBuyNow}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
