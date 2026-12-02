import type { StaticImageData } from "next/image";

import vrHeadsetImg from "../../public/hero-vr-headset.jpg";
import heroCupImg from "../../public/hero-cup image.png";
import computerImg from "../../public/category/computer.png";
import watchImg from "../../public/category/watch.png";
import mobileImg from "../../public/category/mobile.png";
import routersImg from "../../public/category/routers.png";
import gadgetsImg from "../../public/category/gadgets.png";
import electronicsImg from "../../public/category/electroniics.png";
import medicineImg from "../../public/category/medicine.png";
import lifestyleImg from "../../public/category/lifestyle.png";
import shoeImg from "../../public/category/shoe.png";
import kitchenImg from "../../public/category/kitchen.png";

export interface StoreProduct {
  readonly id: string;
  readonly title: string;
  readonly price: number;
  readonly rating: number;
  readonly description: string;
  readonly href: string;
  readonly image: StaticImageData | string;
  readonly imageAlt: string;
  readonly blendWhite?: boolean;
}

export const FEATURED_PRODUCTS: readonly StoreProduct[] = [
  {
    id: "featured-apple-vision-pro",
    title: "Apple Vision Pro",
    price: 55.99,
    rating: 5.0,
    description:
      "Spatial computing headset with ultra-high-resolution micro-OLED displays and seamless spatial audio.",
    href: "/products/apple-vision-pro",
    image: vrHeadsetImg,
    imageAlt: "Apple Vision Pro headset",
    blendWhite: true,
  },
  {
    id: "featured-studio-headphone-bundle",
    title: "Studio Wireless Headphone",
    price: 79.99,
    rating: 5.0,
    description:
      "Crisp studio-grade wireless headphones paired with a limited-edition ceramic desk mug.",
    href: "/products/studio-wireless-headphone",
    image: heroCupImg,
    imageAlt: "Orange studio wireless headphones on a yellow mug",
  },
  {
    id: "featured-ultrabook-pro-14",
    title: "UltraBook Pro 14",
    price: 899.99,
    rating: 4.9,
    description:
      "Lightweight aluminum laptop built for fast multitasking, vivid color accuracy, and all-day battery.",
    href: "/products/ultrabook-pro-14",
    image: computerImg,
    imageAlt: "UltraBook Pro 14 sleek laptop",
  },
  {
    id: "featured-smart-watch-series",
    title: "Smart Watch Series 9",
    price: 129.99,
    rating: 5.0,
    description:
      "Always-on retina display smartwatch with heart-rate tracking, GPS, and water resistance.",
    href: "/products/smart-watch-series-9",
    image: watchImg,
    imageAlt: "Smart Watch Series 9 with white strap",
  },
] as const;

export const FLASH_DEAL_PRODUCTS: readonly StoreProduct[] = [
  {
    id: "flash-logitech-gaming-headphone",
    title: "Logitech Gaming Headphone",
    price: 55.99,
    rating: 5.0,
    description:
      "Save big this Black Friday with unbeatable deals on tech, home essentials, fashion, and more.",
    href: "/products/logitech-gaming-headphone",
    image: vrHeadsetImg,
    imageAlt: "Logitech Gaming Headphone headset",
    blendWhite: true,
  },
  {
    id: "flash-pro-smartphone-5g",
    title: "Pro 5G Flagship Mobile",
    price: 349.99,
    rating: 5.0,
    description:
      "Save big this Black Friday with unbeatable deals on tech, home essentials, fashion, and more.",
    href: "/products/pro-5g-flagship-mobile",
    image: mobileImg,
    imageAlt: "Pro 5G Flagship smartphones",
  },
  {
    id: "flash-dual-band-router",
    title: "Dual-Band Wi-Fi 6 Router",
    price: 89.99,
    rating: 4.9,
    description:
      "Save big this Black Friday with unbeatable deals on tech, home essentials, fashion, and more.",
    href: "/products/dual-band-wifi-6-router",
    image: routersImg,
    imageAlt: "Dual-Band Wi-Fi 6 Router with dual antennas",
  },
] as const;

export type BestSellerTabId = "top-20" | "gadget" | "medical" | "fashion";

export interface BestSellerTab {
  readonly id: BestSellerTabId;
  readonly label: string;
  readonly products: readonly StoreProduct[];
}

export const BEST_SELLER_TABS: readonly BestSellerTab[] = [
  {
    id: "top-20",
    label: "Top 20",
    products: [
      {
        id: "best-top-logitech-gaming-headphone",
        title: "Logitech Gaming Headphone",
        price: 55.99,
        rating: 5.0,
        description:
          "Save big this Black Friday with unbeatable deals on tech.",
        href: "/products/logitech-gaming-headphone",
        image: vrHeadsetImg,
        imageAlt: "Logitech Gaming Headphone headset",
        blendWhite: true,
      },
      {
        id: "best-top-wireless-studio-headset",
        title: "Wireless Studio Headset",
        price: 69.99,
        rating: 5.0,
        description:
          "Save big this Black Friday with unbeatable deals on tech.",
        href: "/products/wireless-studio-headset",
        image: heroCupImg,
        imageAlt: "Orange wireless studio headset",
      },
      {
        id: "best-top-ultrabook-slim-15",
        title: "UltraBook Slim 15",
        price: 749.99,
        rating: 4.9,
        description:
          "Save big this Black Friday with unbeatable deals on tech.",
        href: "/products/ultrabook-slim-15",
        image: computerImg,
        imageAlt: "UltraBook Slim 15 laptop",
      },
      {
        id: "best-top-smart-band-duo",
        title: "Smart Fitness Band Duo",
        price: 49.99,
        rating: 5.0,
        description:
          "Save big this Black Friday with unbeatable deals on tech.",
        href: "/products/smart-fitness-band-duo",
        image: gadgetsImg,
        imageAlt: "Colorful smart fitness watches",
      },
      {
        id: "best-top-pro-5g-phone",
        title: "Pro 5G Smartphone",
        price: 399.99,
        rating: 4.9,
        description:
          "Save big this Black Friday with unbeatable deals on tech.",
        href: "/products/pro-5g-smartphone",
        image: mobileImg,
        imageAlt: "Pro 5G smartphones",
      },
      {
        id: "best-top-ax6000-router",
        title: "Dual-Band Wi-Fi 6 Router",
        price: 89.99,
        rating: 5.0,
        description:
          "Save big this Black Friday with unbeatable deals on tech.",
        href: "/products/dual-band-wifi-6-router",
        image: routersImg,
        imageAlt: "Dual-Band Wi-Fi 6 Router",
      },
    ],
  },
  {
    id: "gadget",
    label: "Gadget",
    products: [
      {
        id: "best-gadget-vr-pro",
        title: "VR Immersion Headset Pro",
        price: 159.99,
        rating: 5.0,
        description:
          "Next-gen VR optics and low-latency spatial sound for gaming.",
        href: "/products/vr-immersion-headset-pro",
        image: electronicsImg,
        imageAlt: "VR Immersion Headset Pro",
      },
      {
        id: "best-gadget-smart-band",
        title: "Smart Sport Watch Pack",
        price: 64.99,
        rating: 4.9,
        description:
          "Waterproof GPS fitness trackers with bright AMOLED displays.",
        href: "/products/smart-sport-watch-pack",
        image: gadgetsImg,
        imageAlt: "Smart Sport Watch Pack",
      },
      {
        id: "best-gadget-router-ax",
        title: "Gigabit Mesh Wi-Fi Router",
        price: 94.99,
        rating: 5.0,
        description:
          "High-speed dual-antenna coverage across every room.",
        href: "/products/gigabit-mesh-wifi-router",
        image: routersImg,
        imageAlt: "Gigabit Mesh Wi-Fi Router",
      },
      {
        id: "best-gadget-mobile-ultra",
        title: "Ultra OLED 5G Phone",
        price: 429.99,
        rating: 4.9,
        description:
          "120Hz display, triple camera array, and fast charging.",
        href: "/products/ultra-oled-5g-phone",
        image: mobileImg,
        imageAlt: "Ultra OLED 5G Phone",
      },
      {
        id: "best-gadget-watch-s9",
        title: "Smart Watch Series 9",
        price: 129.99,
        rating: 5.0,
        description:
          "Precision health sensors and customizable straps.",
        href: "/products/smart-watch-series-9",
        image: watchImg,
        imageAlt: "Smart Watch Series 9",
      },
      {
        id: "best-gadget-laptop-air",
        title: "Creator Laptop 14 Pro",
        price: 899.99,
        rating: 5.0,
        description:
          "Featherweight chassis engineered for everyday speed.",
        href: "/products/creator-laptop-14-pro",
        image: computerImg,
        imageAlt: "Creator Laptop 14 Pro",
      },
    ],
  },
  {
    id: "medical",
    label: "Medical",
    products: [
      {
        id: "best-med-daily-vitamins",
        title: "Daily Multivitamin Complex",
        price: 24.99,
        rating: 5.0,
        description:
          "Essential daily vitamins and minerals for immune support.",
        href: "/products/daily-multivitamin-complex",
        image: medicineImg,
        imageAlt: "Daily Multivitamin Complex capsules",
      },
      {
        id: "best-med-pulse-watch",
        title: "Health & ECG Smart Watch",
        price: 139.99,
        rating: 4.9,
        description:
          "Continuous heart-rate, SpO2, and sleep tracking on your wrist.",
        href: "/products/health-ecg-smart-watch",
        image: watchImg,
        imageAlt: "Health & ECG Smart Watch",
      },
      {
        id: "best-med-wellness-pack",
        title: "Immunity Care Capsules",
        price: 19.99,
        rating: 5.0,
        description:
          "Doctor-formulated zinc, vitamin C, and herbal extract blend.",
        href: "/products/immunity-care-capsules",
        image: medicineImg,
        imageAlt: "Immunity Care Capsules",
      },
      {
        id: "best-med-activity-monitor",
        title: "Pulse Fitness Tracker",
        price: 49.99,
        rating: 4.8,
        description:
          "Lightweight wellness tracker for steps, pulse, and recovery.",
        href: "/products/pulse-fitness-tracker",
        image: gadgetsImg,
        imageAlt: "Pulse Fitness Tracker",
      },
      {
        id: "best-med-herbal-kitchen",
        title: "Organic Herbal Prep Kit",
        price: 34.99,
        rating: 4.9,
        description:
          "Natural wooden prep tools for healthy home nutrition.",
        href: "/products/organic-herbal-prep-kit",
        image: kitchenImg,
        imageAlt: "Organic Herbal Prep Kit",
      },
      {
        id: "best-med-omega-relief",
        title: "Omega-3 Wellness Softgels",
        price: 29.99,
        rating: 5.0,
        description:
          "Triple-strength omega-3 softgels for heart and joint care.",
        href: "/products/omega-3-wellness-softgels",
        image: medicineImg,
        imageAlt: "Omega-3 Wellness Softgels",
      },
    ],
  },
  {
    id: "fashion",
    label: "Fashion",
    products: [
      {
        id: "best-fashion-urban-tee",
        title: "Urban Cotton Polo Set",
        price: 42.99,
        rating: 5.0,
        description:
          "Breathable soft cotton essentials tailored for everyday comfort.",
        href: "/products/urban-cotton-polo-set",
        image: lifestyleImg,
        imageAlt: "Urban Cotton Polo Set",
      },
      {
        id: "best-fashion-runner-sneaker",
        title: "Classic Suede Runner Shoe",
        price: 68.99,
        rating: 5.0,
        description:
          "Cushioned everyday sneakers with breathable mesh lining.",
        href: "/products/classic-suede-runner-shoe",
        image: shoeImg,
        imageAlt: "Classic Suede Runner Shoe",
      },
      {
        id: "best-fashion-minimal-watch",
        title: "Minimalist White Strap Watch",
        price: 119.99,
        rating: 4.9,
        description:
          "Clean monochrome dial paired with a smooth silicone band.",
        href: "/products/minimalist-white-strap-watch",
        image: watchImg,
        imageAlt: "Minimalist White Strap Watch",
      },
      {
        id: "best-fashion-street-audio",
        title: "Vibrant Street Headphones",
        price: 59.99,
        rating: 5.0,
        description:
          "Statement orange wireless headphones for bold everyday style.",
        href: "/products/vibrant-street-headphones",
        image: heroCupImg,
        imageAlt: "Vibrant Street Headphones",
      },
      {
        id: "best-fashion-lowtop-sneaker",
        title: "Everyday Low-Top Sneaker",
        price: 62.99,
        rating: 4.9,
        description:
          "Durable gum-sole sneakers built for effortless street style.",
        href: "/products/everyday-low-top-sneaker",
        image: shoeImg,
        imageAlt: "Everyday Low-Top Sneaker",
      },
      {
        id: "best-fashion-casual-bundle",
        title: "Seasonal Streetwear Look",
        price: 74.99,
        rating: 5.0,
        description:
          "Curated seasonal apparel with relaxed fit and vibrant hues.",
        href: "/products/seasonal-streetwear-look",
        image: lifestyleImg,
        imageAlt: "Seasonal Streetwear Look",
      },
    ],
  },
] as const;

// 11 days, 23 hours, 32 minutes, 59 seconds
export const DEFAULT_FLASH_DEAL_SECONDS =
  11 * 86400 + 23 * 3600 + 32 * 60 + 59;

export interface ProductShowcaseColumn {
  readonly id: string;
  readonly title: string;
  readonly products: readonly StoreProduct[];
}

export const TOP_BRAND_SHOWCASE_COLUMNS: readonly ProductShowcaseColumn[] = [
  {
    id: "onsale-products",
    title: "Onsale Products",
    products: [
      {
        id: "onsale-logitech-headphone",
        title: "Logitech Gaming Headphone",
        price: 55.99,
        rating: 5.0,
        description: "Immersive gaming audio with spatial surround sound.",
        href: "/products/logitech-gaming-headphone",
        image: vrHeadsetImg,
        imageAlt: "Logitech Gaming Headphone",
        blendWhite: true,
      },
      {
        id: "onsale-studio-headset",
        title: "Wireless Studio Headphone",
        price: 64.99,
        rating: 5.0,
        description: "Vibrant studio headphones with plush ear cushions.",
        href: "/products/wireless-studio-headphone",
        image: heroCupImg,
        imageAlt: "Wireless Studio Headphone",
      },
      {
        id: "onsale-wifi-router",
        title: "Dual-Band Wi-Fi 6 Router",
        price: 79.99,
        rating: 4.9,
        description: "Fast whole-home wireless networking.",
        href: "/products/dual-band-wifi-6-router",
        image: routersImg,
        imageAlt: "Dual-Band Wi-Fi 6 Router",
      },
    ],
  },
  {
    id: "top-rated-products",
    title: "Top Rated Products",
    products: [
      {
        id: "toprated-logitech-headphone",
        title: "Logitech Gaming Headphone",
        price: 55.99,
        rating: 5.0,
        description: "Top-rated headset for gaming and entertainment.",
        href: "/products/logitech-gaming-headphone",
        image: electronicsImg,
        imageAlt: "Logitech Gaming Headphone VR bundle",
      },
      {
        id: "toprated-smart-watch",
        title: "Smart Watch Series 9",
        price: 119.99,
        rating: 5.0,
        description: "Sleek smartwatch with health and fitness tracking.",
        href: "/products/smart-watch-series-9",
        image: watchImg,
        imageAlt: "Smart Watch Series 9",
      },
      {
        id: "toprated-ultrabook",
        title: "UltraBook Pro 14",
        price: 849.99,
        rating: 5.0,
        description: "Featherweight laptop built for everyday productivity.",
        href: "/products/ultrabook-pro-14",
        image: computerImg,
        imageAlt: "UltraBook Pro 14 laptop",
      },
    ],
  },
  {
    id: "best-sell-products",
    title: "Best Sell Products",
    products: [
      {
        id: "bestsell-logitech-headphone",
        title: "Logitech Gaming Headphone",
        price: 55.99,
        rating: 5.0,
        description: "Customer-favorite audio headset at an unbeatable price.",
        href: "/products/logitech-gaming-headphone",
        image: mobileImg,
        imageAlt: "Pro 5G Smartphone",
      },
      {
        id: "bestsell-runner-shoe",
        title: "Classic Suede Runner Shoe",
        price: 68.99,
        rating: 5.0,
        description: "Cushioned everyday sneakers for all-day comfort.",
        href: "/products/classic-suede-runner-shoe",
        image: shoeImg,
        imageAlt: "Classic Suede Runner Shoe",
      },
      {
        id: "bestsell-smart-gadgets",
        title: "Smart Fitness Band Duo",
        price: 49.99,
        rating: 5.0,
        description: "Colorful waterproof fitness bands for active lifestyles.",
        href: "/products/smart-fitness-band-duo",
        image: gadgetsImg,
        imageAlt: "Smart Fitness Band Duo",
      },
    ],
  },
] as const;
