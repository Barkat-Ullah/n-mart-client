"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ToggleEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  Cpu,
  Footprints,
  Headphones,
  Heart,
  Home,
  Laptop,
  Package,
  Pill,
  Router,
  Search,
  Shirt,
  ShoppingCart,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
  Watch,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavCategory {
  readonly name: string;
  readonly slug: string;
  readonly icon: LucideIcon;
}

export const NAV_CATEGORIES = [
  { name: "Routers", slug: "routers", icon: Router },
  { name: "Electronics", slug: "electronics", icon: Cpu },
  { name: "Mobile", slug: "mobile", icon: Smartphone },
  { name: "Accessories", slug: "accessories", icon: Headphones },
  { name: "Computer", slug: "computer", icon: Laptop },
  { name: "Lifestyle", slug: "lifestyle", icon: Shirt },
  { name: "Medicine", slug: "medicine", icon: Pill },
  { name: "Plastic", slug: "plastic", icon: Package },
  { name: "Kitchen", slug: "kitchen", icon: UtensilsCrossed },
  { name: "Watch", slug: "watch", icon: Watch },
  { name: "Shoe", slug: "shoe", icon: Footprints },
  { name: "Gadgets", slug: "gadgets", icon: Sparkles },
] as const satisfies readonly NavCategory[];

export type CategoryName = (typeof NAV_CATEGORIES)[number]["name"];

export interface NavbarProps {
  initialCategory?: CategoryName | null;
  initialQuery?: string;
  wishlistCount?: number;
  cartCount?: number;
  onCategoryChange?: (category: CategoryName | null) => void;
  onSearch?: (payload: { query: string; category: CategoryName | null }) => void;
}

type PopoverAlign = "start" | "center" | "end";

function supportsNativePopover(): boolean {
  return (
    typeof HTMLElement !== "undefined" &&
    Object.hasOwn(HTMLElement.prototype, "popover")
  );
}

function supportsPositionArea(): boolean {
  return (
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("position-area", "block-end")
  );
}

function positionPopoverFallback(
  trigger: HTMLElement | null,
  popover: HTMLElement | null,
  align: PopoverAlign,
  gap = 8
) {
  if (!trigger || !popover || typeof window === "undefined") return;
  if (supportsPositionArea()) return;

  const triggerRect = trigger.getBoundingClientRect();
  const popRect = popover.getBoundingClientRect();
  const viewportPadding = 8;

  let top = triggerRect.bottom + gap;
  if (top + popRect.height > window.innerHeight - viewportPadding) {
    top = Math.max(viewportPadding, triggerRect.top - popRect.height - gap);
  }

  let left = triggerRect.left;
  if (align === "center") {
    left = triggerRect.left + (triggerRect.width - popRect.width) / 2;
  } else if (align === "end") {
    left = triggerRect.right - popRect.width;
  }

  const maxLeft = Math.max(
    viewportPadding,
    window.innerWidth - popRect.width - viewportPadding
  );
  left = Math.min(Math.max(viewportPadding, left), maxLeft);

  popover.style.top = `${top}px`;
  popover.style.left = `${left}px`;
}

function anchorStyle(name: string): CSSProperties {
  return { anchorName: name } as CSSProperties;
}

function positionedAnchorStyle(name: string): CSSProperties {
  return { positionAnchor: name } as CSSProperties;
}

const Navbar = ({
  initialCategory = null,
  initialQuery = "",
  wishlistCount = 0,
  cartCount = 0,
  onCategoryChange,
  onSearch,
}: NavbarProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const rawUid = useId();
  const safeUid = rawUid.replace(/[^a-zA-Z0-9_-]/g, "");

  const desktopCategoryPopoverId = `desktop-category-popover-${safeUid}`;
  const mobileCategoryPopoverId = `mobile-category-popover-${safeUid}`;
  const mobileMenuPopoverId = `mobile-menu-popover-${safeUid}`;
  const desktopSearchInputId = `desktop-search-input-${safeUid}`;
  const mobileSearchInputId = `mobile-search-input-${safeUid}`;

  const desktopCategoryAnchor = `--ncom-cat-desktop-${safeUid}`;
  const mobileCategoryAnchor = `--ncom-cat-mobile-${safeUid}`;
  const mobileMenuAnchor = `--ncom-menu-mobile-${safeUid}`;

  const desktopCategoryTriggerRef = useRef<HTMLButtonElement>(null);
  const desktopCategoryPopoverRef = useRef<HTMLDivElement>(null);
  const mobileCategoryTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileCategoryPopoverRef = useRef<HTMLDivElement>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuPopoverRef = useRef<HTMLDivElement>(null);

  const [selectedCategory, setSelectedCategory] = useState<CategoryName | null>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [isComposing, setIsComposing] = useState(false);

  const [isDesktopCategoryOpen, setIsDesktopCategoryOpen] = useState(false);
  const [isMobileCategoryOpen, setIsMobileCategoryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const hidePopoverElement = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    if (supportsNativePopover()) {
      if (el.matches(":popover-open")) {
        el.hidePopover();
      }
    } else {
      el.classList.remove(":popover-open");
    }
  }, []);

  const closeAllPopovers = useCallback(() => {
    hidePopoverElement(desktopCategoryPopoverRef.current);
    hidePopoverElement(mobileCategoryPopoverRef.current);
    hidePopoverElement(mobileMenuPopoverRef.current);
    setIsDesktopCategoryOpen(false);
    setIsMobileCategoryOpen(false);
    setIsMobileMenuOpen(false);
  }, [hidePopoverElement]);

  // Close open popovers when resizing across the desktop/mobile breakpoint
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = () => closeAllPopovers();
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, [closeAllPopovers]);

  // Legacy pre-Popover-API fallback: handle Escape & outside clicks only when needed
  useEffect(() => {
    if (supportsNativePopover()) return;
    if (!isDesktopCategoryOpen && !isMobileCategoryOpen && !isMobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAllPopovers();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      const interactiveNodes = [
        desktopCategoryTriggerRef.current,
        desktopCategoryPopoverRef.current,
        mobileCategoryTriggerRef.current,
        mobileCategoryPopoverRef.current,
        mobileMenuTriggerRef.current,
        mobileMenuPopoverRef.current,
      ];
      const insideAny = interactiveNodes.some((node) => node?.contains(target));
      if (!insideAny) {
        closeAllPopovers();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [
    closeAllPopovers,
    isDesktopCategoryOpen,
    isMobileCategoryOpen,
    isMobileMenuOpen,
  ]);

  const handleLegacyTriggerClick = (
    trigger: HTMLElement | null,
    popover: HTMLElement | null,
    align: PopoverAlign,
    gap: number,
    isCurrentlyOpen: boolean,
    setOpen: (open: boolean) => void
  ) => {
    if (supportsNativePopover() || !popover) return;
    const nextOpen = !isCurrentlyOpen;
    closeAllPopovers();
    if (nextOpen) {
      popover.classList.add(":popover-open");
      positionPopoverFallback(trigger, popover, align, gap);
      setOpen(true);
    }
  };

  const handlePopoverToggle = (
    event: ToggleEvent<HTMLDivElement>,
    trigger: HTMLElement | null,
    popover: HTMLElement | null,
    align: PopoverAlign,
    gap: number,
    setOpen: (open: boolean) => void
  ) => {
    const isOpen = event.nativeEvent.newState === "open";
    setOpen(isOpen);
    if (isOpen) {
      positionPopoverFallback(trigger, popover, align, gap);
    }
  };

  const handleSelectCategory = (
    category: CategoryName | null,
    popoverToClose: HTMLElement | null,
    setOpen: (open: boolean) => void
  ) => {
    const nextCategory =
      category !== null && selectedCategory === category ? null : category;
    setSelectedCategory(nextCategory);
    onCategoryChange?.(nextCategory);
    hidePopoverElement(popoverToClose);
    setOpen(false);
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isComposing) return;

    const trimmedQuery = searchQuery.trim();
    if (onSearch) {
      onSearch({ query: trimmedQuery, category: selectedCategory });
      return;
    }

    const params = new URLSearchParams();
    if (selectedCategory) {
      const matched = NAV_CATEGORIES.find((c) => c.name === selectedCategory);
      params.set("category", matched ? matched.slug : selectedCategory.toLowerCase());
    }
    if (trimmedQuery) {
      params.set("q", trimmedQuery);
    }
    const queryString = params.toString();
    router.push(queryString ? `/products?${queryString}` : "/products");
  };

  const renderCategoryPanelContent = (
    popoverRef: React.RefObject<HTMLDivElement | null>,
    setOpen: (open: boolean) => void
  ) => (
    <div className="w-full">
      <div className="flex items-center justify-between border-b border-[#EFEFEF] px-3.5 py-2.5">
        <span className="text-xs font-semibold tracking-wide text-[#555555] uppercase">
          Categories
        </span>
        {selectedCategory && (
          <button
            type="button"
            onClick={() =>
              handleSelectCategory(null, popoverRef.current, setOpen)
            }
            className="rounded-full px-2.5 py-0.5 text-xs font-medium text-[#555555] transition-colors hover:bg-[#F3F3F3] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      <ul role="list" className="grid grid-cols-2 gap-1 p-2">
        {NAV_CATEGORIES.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.name;
          return (
            <li key={category.slug}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  handleSelectCategory(
                    category.name,
                    popoverRef.current,
                    setOpen
                  )
                }
                className={cn(
                  "flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111] cursor-pointer",
                  isSelected
                    ? "bg-[#111111] text-white"
                    : "text-[#1A1A1A] hover:bg-[#F3F3F3]"
                )}
              >
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0",
                    isSelected ? "text-white" : "text-[#555555]"
                  )}
                  strokeWidth={1.75}
                />
                <span className="min-w-0 flex-1 truncate">{category.name}</span>
                {isSelected && (
                  <Check
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-white"
                    strokeWidth={2.5}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-[#ECECEC] font-sans text-[#1A1A1A]">
      {/* Desktop & Tablet Layout (>= 768px) */}
      <div className="hidden border-b border-[#DFDFDF] md:block">
        <div className="mx-auto flex h-[82px] w-full max-w-[1360px] items-center justify-between gap-4 px-6 lg:gap-8 lg:px-10">
          {/* Logo */}
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="inline-flex shrink-0 items-center rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#111111]"
          >
            <Image
              src="/logo.png"
              alt="N-Com home"
              width={523}
              height={120}
              loading="eager"
              fetchPriority="high"
              className="h-7 w-auto object-contain lg:h-[32px]"
            />
          </Link>

          {/* Center Combined Category + Search Bar */}
          <form
            role="search"
            aria-label="Product search"
            onSubmit={handleSearchSubmit}
            className="flex h-[50px] w-full max-w-[540px] flex-1 items-center rounded-full border border-[#E5E5E5]/90 bg-white p-[5px] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-shadow focus-within:ring-2 focus-within:ring-black/20 lg:h-[52px] lg:max-w-[580px]"
          >
            {/* Category Trigger & Immediately Adjacent Popover */}
            <div className="flex h-full shrink-0 items-center">
              <button
                ref={desktopCategoryTriggerRef}
                type="button"
                popoverTarget={desktopCategoryPopoverId}
                popoverTargetAction="toggle"
                aria-controls={desktopCategoryPopoverId}
                aria-expanded={isDesktopCategoryOpen}
                style={anchorStyle(desktopCategoryAnchor)}
                onClick={() =>
                  handleLegacyTriggerClick(
                    desktopCategoryTriggerRef.current,
                    desktopCategoryPopoverRef.current,
                    "start",
                    10,
                    isDesktopCategoryOpen,
                    setIsDesktopCategoryOpen
                  )
                }
                className={cn(
                  "inline-flex h-full min-h-9 shrink-0 items-center gap-2 rounded-full bg-[#F2F2F2] px-4 text-sm font-medium whitespace-nowrap text-[#1A1A1A] transition-colors hover:bg-[#E7E7E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] lg:px-5 cursor-pointer",
                  isDesktopCategoryOpen && "bg-[#E7E7E7]"
                )}
              >
                <span className="max-w-[116px] truncate lg:max-w-[136px]">
                  {selectedCategory ?? "Category"}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 text-[#333333] transition-transform duration-200",
                    isDesktopCategoryOpen && "rotate-180"
                  )}
                  strokeWidth={1.75}
                />
              </button>

              <div
                ref={desktopCategoryPopoverRef}
                id={desktopCategoryPopoverId}
                popover="auto"
                style={positionedAnchorStyle(desktopCategoryAnchor)}
                onToggle={(e) =>
                  handlePopoverToggle(
                    e,
                    desktopCategoryTriggerRef.current,
                    desktopCategoryPopoverRef.current,
                    "start",
                    10,
                    setIsDesktopCategoryOpen
                  )
                }
                className="navbar-popover navbar-popover--start w-[348px] rounded-2xl shadow-[0_14px_36px_rgba(0,0,0,0.10)]"
              >
                {renderCategoryPanelContent(
                  desktopCategoryPopoverRef,
                  setIsDesktopCategoryOpen
                )}
              </div>
            </div>

            {/* Search Input */}
            <label htmlFor={desktopSearchInputId} className="sr-only">
              Search products
            </label>
            <input
              id={desktopSearchInputId}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onCompositionStart={() => setIsComposing(true)}
              onCompositionEnd={() => setIsComposing(false)}
              placeholder="Search here anything"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm text-[#1A1A1A] placeholder:text-[#767676] focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
            />

            {/* Clear Search Input Button (shown only when query is non-empty) */}
            {searchQuery.length > 0 && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="mr-1.5 flex size-7 shrink-0 items-center justify-center rounded-full text-[#666666] transition-colors hover:bg-[#F2F2F2] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111] cursor-pointer"
              >
                <X aria-hidden="true" className="size-3.5" strokeWidth={2} />
              </button>
            )}

            {/* Black Circle Search Submit Button */}
            <button
              type="submit"
              aria-label="Search"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-white transition-all hover:bg-[#262626] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] lg:size-[42px] cursor-pointer"
            >
              <Search aria-hidden="true" className="size-[17px]" strokeWidth={2} />
            </button>
          </form>

          {/* Right Action Controls */}
          <nav
            aria-label="Primary"
            className="flex shrink-0 items-center gap-2 lg:gap-2.5"
          >
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              aria-current={pathname === "/wishlist" ? "page" : undefined}
              className="relative flex size-[42px] items-center justify-center rounded-full border border-[#DCDCDC] bg-[#F3F3F3]/40 text-[#222222] transition-colors hover:border-[#C4C4C4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] lg:size-[46px]"
            >
              <Heart aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#0A0A0A] px-1 text-[10px] font-semibold text-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              aria-label="Shopping cart"
              aria-current={pathname === "/cart" ? "page" : undefined}
              className="relative flex size-[42px] items-center justify-center rounded-full border border-[#DCDCDC] bg-[#F3F3F3]/40 text-[#222222] transition-colors hover:border-[#C4C4C4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] lg:size-[46px]"
            >
              <ShoppingCart
                aria-hidden="true"
                className="size-[18px]"
                strokeWidth={1.75}
              />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#0A0A0A] px-1 text-[10px] font-semibold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/sign-in"
              aria-current={pathname === "/sign-in" ? "page" : undefined}
              className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#DCDCDC] bg-[#F3F3F3]/40 px-5 text-sm font-semibold whitespace-nowrap text-[#1A1A1A] transition-colors hover:border-[#C4C4C4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] lg:h-[46px] lg:px-7"
            >
              Sign In
            </Link>
          </nav>
        </div>
      </div>

      {/* Mobile Layout (< 768px) */}
      <div className="md:hidden">
        {/* Top Mobile Row: Logo + Wishlist + Cart + Hamburger */}
        <div className="flex h-[60px] items-center justify-between gap-3 border-b border-[#DFDFDF] px-4">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="inline-flex shrink-0 items-center rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <Image
              src="/logo.png"
              alt="N-Com home"
              width={523}
              height={120}
              loading="eager"
              fetchPriority="high"
              className="h-[24px] w-auto object-contain sm:h-[26px]"
            />
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              aria-current={pathname === "/wishlist" ? "page" : undefined}
              className="relative flex size-[38px] items-center justify-center rounded-full border border-[#DCDCDC] bg-[#F3F3F3]/40 text-[#222222] transition-colors hover:border-[#C4C4C4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <Heart aria-hidden="true" className="size-[17px]" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex min-h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#0A0A0A] px-1 text-[10px] font-semibold text-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              aria-label="Shopping cart"
              aria-current={pathname === "/cart" ? "page" : undefined}
              className="relative flex size-[38px] items-center justify-center rounded-full border border-[#DCDCDC] bg-[#F3F3F3]/40 text-[#222222] transition-colors hover:border-[#C4C4C4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <ShoppingCart
                aria-hidden="true"
                className="size-[17px]"
                strokeWidth={1.75}
              />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex min-h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#0A0A0A] px-1 text-[10px] font-semibold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Trigger & Immediately Adjacent Popover */}
            <nav aria-label="Mobile menu" className="flex items-center">
              <button
                ref={mobileMenuTriggerRef}
                type="button"
                popoverTarget={mobileMenuPopoverId}
                popoverTargetAction="toggle"
                aria-controls={mobileMenuPopoverId}
                aria-expanded={isMobileMenuOpen}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                style={anchorStyle(mobileMenuAnchor)}
                onClick={() =>
                  handleLegacyTriggerClick(
                    mobileMenuTriggerRef.current,
                    mobileMenuPopoverRef.current,
                    "end",
                    8,
                    isMobileMenuOpen,
                    setIsMobileMenuOpen
                  )
                }
                className="flex size-[38px] items-center justify-center rounded-lg text-[#1A1A1A] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
              >
                {isMobileMenuOpen ? (
                  <X aria-hidden="true" className="size-5" strokeWidth={2} />
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="size-[21px]"
                  >
                    <line x1="4" y1="6.5" x2="20" y2="6.5" />
                    <line x1="7" y1="12" x2="20" y2="12" />
                    <line x1="10" y1="17.5" x2="20" y2="17.5" />
                  </svg>
                )}
              </button>

              <div
                ref={mobileMenuPopoverRef}
                id={mobileMenuPopoverId}
                popover="auto"
                style={positionedAnchorStyle(mobileMenuAnchor)}
                onToggle={(e) =>
                  handlePopoverToggle(
                    e,
                    mobileMenuTriggerRef.current,
                    mobileMenuPopoverRef.current,
                    "end",
                    8,
                    setIsMobileMenuOpen
                  )
                }
                className="navbar-popover navbar-popover--end w-[min(calc(100dvw-2rem),272px)] rounded-2xl p-3 shadow-[0_14px_36px_rgba(0,0,0,0.12)]"
              >
                <div className="space-y-3">
                  <Link
                    href="/sign-in"
                    onClick={closeAllPopovers}
                    aria-current={pathname === "/sign-in" ? "page" : undefined}
                    className="flex h-11 w-full items-center justify-center rounded-full bg-[#0A0A0A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    Sign In
                  </Link>

                  <ul
                    role="list"
                    className="space-y-1 border-t border-[#EFEFEF] pt-2.5"
                  >
                    <li>
                      <Link
                        href="/"
                        onClick={closeAllPopovers}
                        aria-current={pathname === "/" ? "page" : undefined}
                        className={cn(
                          "flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#1A1A1A] transition-colors hover:bg-[#F3F3F3] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111]",
                          pathname === "/" && "bg-[#F3F3F3] font-semibold"
                        )}
                      >
                        <Home
                          aria-hidden="true"
                          className="size-4 text-[#555555]"
                          strokeWidth={1.75}
                        />
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/wishlist"
                        onClick={closeAllPopovers}
                        aria-current={
                          pathname === "/wishlist" ? "page" : undefined
                        }
                        className={cn(
                          "flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#1A1A1A] transition-colors hover:bg-[#F3F3F3] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111]",
                          pathname === "/wishlist" && "bg-[#F3F3F3] font-semibold"
                        )}
                      >
                        <Heart
                          aria-hidden="true"
                          className="size-4 text-[#555555]"
                          strokeWidth={1.75}
                        />
                        Wishlist
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/cart"
                        onClick={closeAllPopovers}
                        aria-current={pathname === "/cart" ? "page" : undefined}
                        className={cn(
                          "flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#1A1A1A] transition-colors hover:bg-[#F3F3F3] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111]",
                          pathname === "/cart" && "bg-[#F3F3F3] font-semibold"
                        )}
                      >
                        <ShoppingCart
                          aria-hidden="true"
                          className="size-4 text-[#555555]"
                          strokeWidth={1.75}
                        />
                        Shopping cart
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          </div>
        </div>

        {/* Bottom Mobile Stacked Controls: Full-Width Category + Full-Width Search */}
        <div className="space-y-3 bg-[#ECECEC] px-4 pt-3.5 pb-4">
          {/* Full-Width Category Button & Immediately Adjacent Popover */}
          <div>
            <button
              ref={mobileCategoryTriggerRef}
              type="button"
              popoverTarget={mobileCategoryPopoverId}
              popoverTargetAction="toggle"
              aria-controls={mobileCategoryPopoverId}
              aria-expanded={isMobileCategoryOpen}
              style={anchorStyle(mobileCategoryAnchor)}
              onClick={() =>
                handleLegacyTriggerClick(
                  mobileCategoryTriggerRef.current,
                  mobileCategoryPopoverRef.current,
                  "center",
                  8,
                  isMobileCategoryOpen,
                  setIsMobileCategoryOpen
                )
              }
              className={cn(
                "flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#E1E1E1] px-5 text-sm font-medium text-[#1A1A1A] transition-colors hover:bg-[#D7D7D7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer",
                isMobileCategoryOpen && "bg-[#D7D7D7]"
              )}
            >
              <span className="truncate">{selectedCategory ?? "Category"}</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4 shrink-0 text-[#333333] transition-transform duration-200",
                  isMobileCategoryOpen && "rotate-180"
                )}
                strokeWidth={1.75}
              />
            </button>

            <div
              ref={mobileCategoryPopoverRef}
              id={mobileCategoryPopoverId}
              popover="auto"
              style={positionedAnchorStyle(mobileCategoryAnchor)}
              onToggle={(e) =>
                handlePopoverToggle(
                  e,
                  mobileCategoryTriggerRef.current,
                  mobileCategoryPopoverRef.current,
                  "center",
                  8,
                  setIsMobileCategoryOpen
                )
              }
              className="navbar-popover navbar-popover--center w-[calc(100dvw-2rem)] max-w-[440px] rounded-2xl shadow-[0_14px_36px_rgba(0,0,0,0.12)]"
            >
              {renderCategoryPanelContent(
                mobileCategoryPopoverRef,
                setIsMobileCategoryOpen
              )}
            </div>
          </div>

          {/* Full-Width Search Pill */}
          <form
            role="search"
            aria-label="Product search"
            onSubmit={handleSearchSubmit}
            className="flex h-[46px] w-full items-center rounded-full border border-[#E5E5E5]/90 bg-white p-[4px] pl-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-shadow focus-within:ring-2 focus-within:ring-black/20"
          >
            <label htmlFor={mobileSearchInputId} className="sr-only">
              Search products
            </label>
            <input
              id={mobileSearchInputId}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onCompositionStart={() => setIsComposing(true)}
              onCompositionEnd={() => setIsComposing(false)}
              placeholder="Search here anything"
              className="min-w-0 flex-1 bg-transparent pr-2 text-sm text-[#1A1A1A] placeholder:text-[#767676] focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
            />

            {searchQuery.length > 0 && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="mr-1.5 flex size-7 shrink-0 items-center justify-center rounded-full text-[#666666] transition-colors hover:bg-[#F2F2F2] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111] cursor-pointer"
              >
                <X aria-hidden="true" className="size-3.5" strokeWidth={2} />
              </button>
            )}

            <button
              type="submit"
              aria-label="Search"
              className="flex size-[38px] shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-white transition-all hover:bg-[#262626] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
            >
              <Search aria-hidden="true" className="size-4" strokeWidth={2} />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
