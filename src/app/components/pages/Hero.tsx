"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import ProductCard from "../shared/ProductCard";
import heroCupImage from "../../../../public/hero-cup image.png";
import heroVrHeadsetImage from "../../../../public/hero-vr-headset.jpg";

export interface HeroDealCard {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly price: string;
  readonly oldPrice: string;
  readonly href: string;
  readonly image: StaticImageData;
  readonly imageAlt: string;
  readonly blendWhite: boolean;
}

export const HERO_DEAL_CARDS: readonly HeroDealCard[] = [
  {
    id: "trendy-products",
    title: "Trendy Products",
    author: "N-Com Curated",
    price: "$129.99",
    oldPrice: "154.99",
    href: "/products/trendy-products",
    image: heroCupImage,
    imageAlt: "Trendy orange headphones resting on a yellow mug",
    blendWhite: false,
  },
  {
    id: "logitech-gaming-headphone",
    title: "Logitech Gaming Headphone",
    author: "Logitech Flagship",
    price: "$150.99",
    oldPrice: "175.99",
    href: "/products/logitech-gaming-headphone",
    image: heroVrHeadsetImage,
    imageAlt: "Logitech Gaming Headphone VR headset",
    blendWhite: true,
  },
  {
    id: "good-quality-100-men-sun-glass",
    title: "Good Quality 100 Men Sun Glass",
    author: "ZARA Eyewear Lab",
    price: "$100.99",
    oldPrice: "125.99",
    href: "/products/good-quality-100-men-sun-glass",
    image: heroVrHeadsetImage,
    imageAlt: "Good Quality 100 Men Sun Glass featured deal",
    blendWhite: true,
  },
  {
    id: "best-bags-for-the-kids",
    title: "Best Bags For The Kids",
    author: "Barbie Junior Store",
    price: "$50.99",
    oldPrice: "75.99",
    href: "/products/best-bags-for-the-kids",
    image: heroVrHeadsetImage,
    imageAlt: "Best Bags For The Kids featured deal",
    blendWhite: true,
  },
] as const;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function subscribeMobileCarousel(callback: () => void): () => void {
  const mediaQuery = window.matchMedia("(max-width: 767px)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getMobileCarouselSnapshot(): boolean {
  return window.matchMedia("(max-width: 767px)").matches;
}

function getMobileCarouselServerSnapshot(): boolean {
  return false;
}

const Hero = () => {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);

  const isMobileCarousel = useSyncExternalStore(
    subscribeMobileCarousel,
    getMobileCarouselSnapshot,
    getMobileCarouselServerSnapshot
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");

  const settledIndexRef = useRef<number>(0);
  const parkedIndexRef = useRef<number | null>(null);
  const pendingTargetRef = useRef<number | null>(null);
  const ignoreScrollLeftRef = useRef<number | null>(null);
  const queuedDirectionRef = useRef<-1 | 1 | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unlockFrame1Ref = useRef<number | null>(null);
  const unlockFrame2Ref = useRef<number | null>(null);

  const getNearestSlideIndex = useCallback((): number => {
    const track = trackRef.current;
    if (!track) return 0;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let nearestIndex = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(slideCenter - trackCenter);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        nearestIndex = index;
      }
    });

    return nearestIndex;
  }, []);

  const applyParking = useCallback(
    (
      nextParkedIndex: number | null,
      anchorSlideIndex: number,
      skipOverflowLock = false
    ) => {
      const track = trackRef.current;
      const anchorSlide = slideRefs.current[anchorSlideIndex];
      if (!track || !anchorSlide) return;
      if (parkedIndexRef.current === nextParkedIndex) return;

      if (unlockFrame1Ref.current !== null) {
        cancelAnimationFrame(unlockFrame1Ref.current);
        unlockFrame1Ref.current = null;
      }
      if (unlockFrame2Ref.current !== null) {
        cancelAnimationFrame(unlockFrame2Ref.current);
        unlockFrame2Ref.current = null;
      }

      const beforeLeft = anchorSlide.offsetLeft;
      const prevSnapType = track.style.scrollSnapType;

      track.style.scrollSnapType = "none";
      if (!skipOverflowLock) {
        track.style.overflowX = "hidden";
      }

      if (nextParkedIndex === null) {
        track.style.setProperty("--current", "initial");
      } else {
        track.style.setProperty("--current", String(nextParkedIndex));
      }
      parkedIndexRef.current = nextParkedIndex;

      const afterLeft = anchorSlide.offsetLeft;
      const delta = afterLeft - beforeLeft;
      if (delta !== 0) {
        track.scrollBy({ left: delta, behavior: "instant" });
      }

      track.style.scrollSnapType = prevSnapType;

      if (!skipOverflowLock) {
        unlockFrame1Ref.current = requestAnimationFrame(() => {
          unlockFrame2Ref.current = requestAnimationFrame(() => {
            if (trackRef.current) {
              trackRef.current.style.removeProperty("overflow-x");
            }
          });
        });
      }
    },
    []
  );

  const scrollToSlideElement = useCallback((targetSlide: HTMLDivElement) => {
    const track = trackRef.current;
    if (!track) return;

    const targetCenter = targetSlide.offsetLeft + targetSlide.offsetWidth / 2;
    const currentCenter = track.scrollLeft + track.clientWidth / 2;
    const delta = targetCenter - currentCenter;

    if (Math.abs(delta) < 1) return;

    ignoreScrollLeftRef.current = track.scrollLeft;
    track.scrollBy({
      left: delta,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  }, []);

  const navigateStep = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track || !isMobileCarousel) return;

      // If currently unparked during a marker trip, queue this step for settle
      if (parkedIndexRef.current === null && pendingTargetRef.current !== null) {
        queuedDirectionRef.current = direction;
        return;
      }

      const slides = slideRefs.current
        .map((el, index) => (el ? { el, index } : null))
        .filter((item): item is { el: HTMLDivElement; index: number } =>
          Boolean(item)
        );
      if (slides.length < 2) return;

      const visualSlides = [...slides].sort(
        (a, b) => a.el.offsetLeft - b.el.offsetLeft
      );
      const baseIndex =
        pendingTargetRef.current !== null
          ? pendingTargetRef.current
          : getNearestSlideIndex();

      const visualPos = visualSlides.findIndex((s) => s.index === baseIndex);
      if (visualPos < 0) return;

      const nextVisualPos =
        (visualPos + direction + visualSlides.length) % visualSlides.length;
      const target = visualSlides[nextVisualPos];

      pendingTargetRef.current = target.index;
      setActiveIndex(target.index);
      scrollToSlideElement(target.el);
    },
    [getNearestSlideIndex, isMobileCarousel, scrollToSlideElement]
  );

  const navigateToMarker = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      const targetSlide = slideRefs.current[targetIndex];
      if (!track || !targetSlide || !isMobileCarousel) return;

      const currentIndex = getNearestSlideIndex();
      if (targetIndex === currentIndex && pendingTargetRef.current === null) {
        return;
      }

      // Return slides to DOM order so markers always travel in sequence order
      applyParking(null, currentIndex, true);
      pendingTargetRef.current = targetIndex;
      setActiveIndex(targetIndex);
      scrollToSlideElement(targetSlide);
    },
    [applyParking, getNearestSlideIndex, isMobileCarousel, scrollToSlideElement]
  );

  // Clean up carousel inline styles when switching back to tablet/desktop grid
  useEffect(() => {
    const track = trackRef.current;
    if (!track || isMobileCarousel) return;

    track.style.removeProperty("--current");
    track.style.removeProperty("--children-count");
    track.style.removeProperty("overflow-x");
    track.style.removeProperty("scroll-snap-type");
    track.scrollLeft = 0;
    parkedIndexRef.current = null;
    pendingTargetRef.current = null;
    queuedDirectionRef.current = null;
  }, [isMobileCarousel]);

  // Wire mobile carousel parking, live marker sync, and settled-scroll status
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isMobileCarousel) return;

    if (
      typeof CSS === "undefined" ||
      typeof CSS.supports !== "function" ||
      !CSS.supports("order", "sibling-count()")
    ) {
      track.style.setProperty(
        "--children-count",
        String(HERO_DEAL_CARDS.length)
      );
    }

    // Initial parking sync on load without announcing to the polite status region
    const initialIndex = getNearestSlideIndex();
    settledIndexRef.current = initialIndex;
    applyParking(initialIndex, initialIndex, false);

    const handleSettled = () => {
      if (
        ignoreScrollLeftRef.current !== null &&
        Math.abs(track.scrollLeft - ignoreScrollLeftRef.current) < 1
      ) {
        ignoreScrollLeftRef.current = null;
        return;
      }
      ignoreScrollLeftRef.current = null;

      const settledIndex = getNearestSlideIndex();

      // If a newer target scroll is still in flight away from settledIndex, ignore stale settle
      if (
        pendingTargetRef.current !== null &&
        pendingTargetRef.current !== settledIndex
      ) {
        const targetSlide = slideRefs.current[pendingTargetRef.current];
        if (targetSlide) {
          const targetCenter =
            targetSlide.offsetLeft + targetSlide.offsetWidth / 2;
          const currentCenter = track.scrollLeft + track.clientWidth / 2;
          if (Math.abs(targetCenter - currentCenter) > 4) {
            return;
          }
        }
      }

      pendingTargetRef.current = null;
      setActiveIndex(settledIndex);

      const queuedDir = queuedDirectionRef.current;
      applyParking(settledIndex, settledIndex, queuedDir !== null);

      if (settledIndex !== settledIndexRef.current) {
        settledIndexRef.current = settledIndex;
        setStatusMessage(
          `Slide ${settledIndex + 1} of ${HERO_DEAL_CARDS.length}: ${HERO_DEAL_CARDS[settledIndex].title}`
        );
      }

      if (queuedDir !== null) {
        queuedDirectionRef.current = null;
        navigateStep(queuedDir);
      }
    };

    const supportsScrollEnd = "onscrollend" in window;

    const handleScroll = () => {
      if (pendingTargetRef.current === null) {
        if (scrollRafRef.current === null) {
          scrollRafRef.current = requestAnimationFrame(() => {
            scrollRafRef.current = null;
            const nearest = getNearestSlideIndex();
            setActiveIndex((prev) => (prev === nearest ? prev : nearest));
          });
        }
      }

      if (!supportsScrollEnd) {
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(handleSettled, 140);
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettled);
    }

    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettled);
      }
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
      if (settleTimerRef.current) {
        clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      if (unlockFrame1Ref.current !== null) {
        cancelAnimationFrame(unlockFrame1Ref.current);
        unlockFrame1Ref.current = null;
      }
      if (unlockFrame2Ref.current !== null) {
        cancelAnimationFrame(unlockFrame2Ref.current);
        unlockFrame2Ref.current = null;
      }
    };
  }, [applyParking, getNearestSlideIndex, isMobileCarousel, navigateStep]);

  return (
    <section
      aria-label="Black Friday hero deals"
      className="w-full bg-[#ECECEC] font-sans text-[#141414]"
    >
      <div className="mx-auto w-full max-w-340 px-4 pt-0 pb-10 sm:px-6 md:pt-5 lg:px-10 lg:pt-6 lg:pb-14">
        {/* Top Hero Banner */}
        <div className="relative overflow-hidden rounded-[22px] shadow-[0_2px_14px_rgba(0,0,0,0.03)] md:rounded-[28px]">
          <Image
            src="/hero-bg.png"
            alt=""
            fill
            sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1360px) calc(100vw - 5rem), 1280px"
            loading="eager"
            fetchPriority="high"
            className="pointer-events-none object-cover object-[76%_18%] select-none md:object-center"
          />

          <div className="relative z-10 flex flex-col items-center px-5 pt-6 pb-6 text-center sm:px-8 sm:pt-8 sm:pb-8 md:grid md:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] md:items-center md:gap-6 md:px-10 md:py-10 md:text-left lg:px-14 lg:py-12 xl:px-16 xl:py-14">
            {/* Hero Copy & CTA Buttons */}
            <div className="order-2 mt-4 w-full md:order-1 md:mt-0">
              <h1 className="text-[24px] leading-[1.18] font-bold tracking-[-0.02em] text-[#0E0E0E] sm:text-[30px] md:text-[34px] lg:text-[44px] xl:text-[50px]">
                Don&apos;t Miss Out on
                <br />
                These Unbeatable Black
                <br />
                Friday Deals!
              </h1>

              <p className="mx-auto mt-3 max-w-75 text-[13px] leading-[1.6] text-[#4A4A4A] sm:text-sm md:mx-0 md:mt-4 md:max-w-111.25 lg:text-[15px]">
                Save big this Black Friday with unbeatable deals on tech, home
                essentials, fashion, and more! Limited stock.
              </p>

              <div className="mx-auto mt-5 flex w-full max-w-85 flex-col gap-2.5 md:mx-0 md:mt-7 md:w-auto md:max-w-none md:flex-row md:items-center md:gap-3.5">
                <Link
                  href="/products?deal=black-friday"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#7349E8] px-7 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(115,73,232,0.28)] transition-all hover:bg-[#6237DB] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] md:h-12 md:w-auto md:px-8"
                >
                  Buy Now
                </Link>
                <Link
                  href="/products"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#DCDCDC] bg-white/75 px-7 text-sm font-semibold text-[#1A1A1A] backdrop-blur-xs transition-colors hover:border-[#C4C4C4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] md:h-12 md:w-auto md:px-8"
                >
                  All Products
                </Link>
              </div>
            </div>

            {/* Hero Featured Product Image */}
            <div className="order-1 flex w-full items-center justify-center md:order-2 md:justify-end lg:pr-4">
              <Image
                src={heroCupImage}
                alt="Orange wireless headphones resting on a yellow ceramic mug"
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 767px) 220px, (max-width: 1024px) 310px, 400px"
                className="h-auto w-48.75 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.08)] sm:w-57.5 md:w-72.5 lg:w-88.75 xl:w-98.75"
              />
            </div>
          </div>
        </div>

        {/* Bottom 4 Featured Cards: Grid on Tablet/Desktop, Looping Carousel on Mobile */}
        <div
          role="region"
          aria-roledescription={isMobileCarousel ? "carousel" : undefined}
          aria-label="Featured deals"
          className="relative mt-4 md:mt-5 lg:mt-6"
        >
          {/* Mobile Previous / Next Controls (before track in DOM order) */}
          <div className="pointer-events-none absolute inset-x-2.5 top-23 z-20 flex -translate-y-1/2 items-center justify-between md:hidden">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => navigateStep(-1)}
              className="pointer-events-auto flex size-9 items-center justify-center rounded-full border border-[#E5E5E5] bg-white/90 text-[#1A1A1A] shadow-sm backdrop-blur-xs transition-colors hover:bg-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] touch-manipulation cursor-pointer"
            >
              <ChevronLeft
                aria-hidden="true"
                className="size-4"
                strokeWidth={2}
              />
            </button>

            <button
              type="button"
              aria-label="Next slide"
              onClick={() => navigateStep(1)}
              className="pointer-events-auto flex size-9 items-center justify-center rounded-full border border-[#E5E5E5] bg-white/90 text-[#1A1A1A] shadow-sm backdrop-blur-xs transition-colors hover:bg-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] touch-manipulation cursor-pointer"
            >
              <ChevronRight
                aria-hidden="true"
                className="size-4"
                strokeWidth={2}
              />
            </button>
          </div>

          {/* Scroll-Snap Track on Mobile / 2-Col Tablet & 4-Col Desktop Grid */}
          <div
            ref={trackRef}
            tabIndex={isMobileCarousel ? 0 : undefined}
            role={isMobileCarousel ? "group" : undefined}
            aria-label={isMobileCarousel ? "Featured deal slides" : undefined}
            className="hero-carousel-track relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-4 lg:gap-5"
          >
            {HERO_DEAL_CARDS.map((card, index) => (
              <div
                key={card.id}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                role={isMobileCarousel ? "group" : undefined}
                aria-roledescription={isMobileCarousel ? "slide" : undefined}
                aria-label={
                  isMobileCarousel
                    ? `${index + 1} of ${HERO_DEAL_CARDS.length}`
                    : undefined
                }
                className="min-w-0"
              >
                <ProductCard
                  image={card.image}
                  imageAlt={card.imageAlt}
                  title={card.title}
                  author={card.author}
                  price={card.price}
                  oldPrice={card.oldPrice}
                  blendWhite={card.blendWhite}
                  eagerImage={index === 0}
                  onBuyNow={() => router.push(card.href)}
                />
              </div>
            ))}
          </div>

          {/* Polite Live Status Region for Screen Readers */}
          <p className="sr-only" role="status" aria-live="polite">
            {statusMessage}
          </p>

          {/* Mobile Pagination Dot Markers */}
          <nav
            aria-label="Choose a slide"
            className="mt-3 flex items-center justify-center gap-1 md:hidden"
          >
            {HERO_DEAL_CARDS.map((card, index) => {
              const isCurrent = activeIndex === index;
              return (
                <button
                  key={card.id}
                  type="button"
                  aria-label={`Go to slide ${index + 1}: ${card.title}`}
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() => navigateToMarker(index)}
                  className="flex min-h-6 min-w-6 items-center justify-center rounded-full p-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111] touch-manipulation cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-2 rounded-full transition-all duration-200",
                      isCurrent
                        ? "w-5 bg-[#262626]"
                        : "w-2 bg-[#B5B5B5] hover:bg-[#8A8A8A]"
                    )}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default Hero;
