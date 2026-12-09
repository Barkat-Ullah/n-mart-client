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
import plasticImg from "../../public/category/plastic.png";
import accessoriesImg from "../../public/category/accesories.png";

export type ProductAvailability = "In Stock" | "Pre-Order" | "Upcoming";

export interface ProductSpec {
  readonly label: string;
  readonly value: string;
}

export interface StoreProduct {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly author: string;
  readonly authorVerified?: boolean;
  readonly price: number;
  readonly oldPrice?: number;
  readonly rating: number;
  readonly reviewCount: number;
  readonly description: string;
  readonly category: string;
  readonly productType: string;
  readonly brand: string;
  readonly availability: ProductAvailability;
  readonly color: string;
  readonly colors: readonly string[];
  readonly stock: number;
  readonly sku: string;
  readonly specs: readonly ProductSpec[];
  readonly href: string;
  readonly image: StaticImageData | string;
  readonly imageAlt: string;
  readonly blendWhite?: boolean;
}

export const ALL_CATALOG_PRODUCTS: readonly StoreProduct[] = [
  {
    id: "prod-apple-vision-pro",
    slug: "apple-vision-pro",
    title: "Apple Vision Pro 256GB Storage Spatial Computer VR Headset",
    author: "Apple Official Store",
    authorVerified: true,
    price: 240.0,
    oldPrice: 299.0,
    rating: 5.0,
    reviewCount: 142,
    description:
      "Spatial computing headset with ultra-high-resolution micro-OLED displays, precision eye tracking, and rich spatial audio built for work and immersive entertainment.",
    category: "Electronics",
    productType: "Camera",
    brand: "Apple",
    availability: "In Stock",
    color: "Black",
    colors: ["Black", "Silver", "Midnight"],
    stock: 21,
    sku: "NCM-AVP-256",
    specs: [
      { label: "Storage", value: "256GB NVMe" },
      { label: "Display", value: "Dual Micro-OLED 4K per eye" },
      { label: "Connectivity", value: "Wi-Fi 6E, Bluetooth 5.3" },
      { label: "Battery Life", value: "Up to 2.5 hours" },
      { label: "Warranty", value: "1 Year Official Warranty" },
    ],
    href: "/products/apple-vision-pro",
    image: vrHeadsetImg,
    imageAlt: "Apple Vision Pro spatial computer VR headset",
    blendWhite: true,
  },
  {
    id: "prod-logitech-gaming-headphone",
    slug: "logitech-gaming-headphone",
    title: "Logitech Gaming Headphone",
    author: "Logitech Flagship",
    authorVerified: true,
    price: 150.99,
    oldPrice: 175.99,
    rating: 5.0,
    reviewCount: 98,
    description:
      "Save big this Black Friday with unbeatable deals on pro-grade acoustic drivers, low-latency wireless audio, and memory-foam comfort.",
    category: "Electronics",
    productType: "Soundbar & Speaker",
    brand: "Logitech",
    availability: "In Stock",
    color: "Black",
    colors: ["Black", "Graphite", "White"],
    stock: 34,
    sku: "NCM-LGH-150",
    specs: [
      { label: "Driver Size", value: "50mm PRO-G Graphene" },
      { label: "Connection", value: "LIGHTSPEED 2.4GHz & Bluetooth" },
      { label: "Battery Life", value: "Up to 50 hours" },
      { label: "Microphone", value: "Detachable Blue VO!CE Boom" },
      { label: "Weight", value: "345g" },
    ],
    href: "/products/logitech-gaming-headphone",
    image: vrHeadsetImg,
    imageAlt: "Logitech Gaming Headphone",
    blendWhite: true,
  },
  {
    id: "prod-studio-wireless-headphone",
    slug: "studio-wireless-headphone",
    title: "Studio Wireless Headphone & Mug Bundle",
    author: "N-Com Audio Lab",
    authorVerified: true,
    price: 79.99,
    oldPrice: 99.99,
    rating: 5.0,
    reviewCount: 64,
    description:
      "Crisp studio-grade wireless over-ear headphones paired with a limited-edition ceramic desk mug for focused creative sessions.",
    category: "Accessories",
    productType: "Soundbar & Speaker",
    brand: "Asus",
    availability: "In Stock",
    color: "Orange",
    colors: ["Orange", "Yellow", "Black"],
    stock: 19,
    sku: "NCM-SWH-079",
    specs: [
      { label: "Audio", value: "40mm Dynamic Hi-Res Drivers" },
      { label: "Playtime", value: "36 hours continuous" },
      { label: "Charging", value: "USB-C Fast Charge" },
      { label: "Included", value: "Wireless Headphones + Ceramic Mug" },
    ],
    href: "/products/studio-wireless-headphone",
    image: heroCupImg,
    imageAlt: "Orange studio wireless headphones on a yellow mug",
  },
  {
    id: "prod-ultrabook-pro-14",
    slug: "ultrabook-pro-14",
    title: "UltraBook Pro 14 Aluminum Laptop",
    author: "HP Direct Store",
    authorVerified: true,
    price: 899.99,
    oldPrice: 1049.99,
    rating: 4.9,
    reviewCount: 83,
    description:
      "Lightweight aluminum laptop built for fast multitasking, vivid color-calibrated display output, and all-day mobile battery life.",
    category: "Computer",
    productType: "Laptop & Accessories",
    brand: "HP",
    availability: "In Stock",
    color: "Silver",
    colors: ["Silver", "Space Gray"],
    stock: 14,
    sku: "NCM-UBP-899",
    specs: [
      { label: "Display", value: "14-inch 2.8K OLED 120Hz" },
      { label: "Memory", value: "16GB LPDDR5X" },
      { label: "Storage", value: "512GB PCIe Gen4 SSD" },
      { label: "Weight", value: "1.28 kg" },
    ],
    href: "/products/ultrabook-pro-14",
    image: computerImg,
    imageAlt: "UltraBook Pro 14 sleek laptop",
  },
  {
    id: "prod-smart-watch-series-9",
    slug: "smart-watch-series-9",
    title: "Smart Watch Series 9 GPS",
    author: "Apple Official Store",
    authorVerified: true,
    price: 129.99,
    oldPrice: 159.99,
    rating: 5.0,
    reviewCount: 115,
    description:
      "Always-on retina display smartwatch with continuous heart-rate tracking, precision GPS, and 50m swim-proof water resistance.",
    category: "Watch",
    productType: "Laptop & Accessories",
    brand: "Apple",
    availability: "In Stock",
    color: "White",
    colors: ["White", "Black", "Starlight"],
    stock: 28,
    sku: "NCM-SWS-129",
    specs: [
      { label: "Case Size", value: "45mm Aluminum" },
      { label: "Sensors", value: "ECG, Blood Oxygen, Heart Rate" },
      { label: "Water Resistance", value: "50 meters (WR50)" },
      { label: "Battery", value: "Up to 36 hours Low Power" },
    ],
    href: "/products/smart-watch-series-9",
    image: watchImg,
    imageAlt: "Smart Watch Series 9 with white strap",
  },
  {
    id: "prod-pro-5g-flagship-mobile",
    slug: "pro-5g-flagship-mobile",
    title: "Pro 5G Flagship Smartphone",
    author: "Dell Mobile Partner",
    authorVerified: true,
    price: 349.99,
    oldPrice: 419.99,
    rating: 5.0,
    reviewCount: 77,
    description:
      "Edge-to-edge 120Hz AMOLED flagship smartphone featuring a pro triple-lens camera system and blazing 65W turbo charging.",
    category: "Mobile",
    productType: "Tablets",
    brand: "Dell",
    availability: "In Stock",
    color: "Violet",
    colors: ["Violet", "Obsidian", "Silver"],
    stock: 25,
    sku: "NCM-P5G-349",
    specs: [
      { label: "Display", value: "6.7-inch AMOLED 120Hz" },
      { label: "Camera", value: "108MP Main + Ultra-Wide + Telephoto" },
      { label: "Battery", value: "5000mAh with 65W Charge" },
      { label: "Network", value: "Dual-SIM 5G Unlocked" },
    ],
    href: "/products/pro-5g-flagship-mobile",
    image: mobileImg,
    imageAlt: "Pro 5G Flagship smartphones",
  },
  {
    id: "prod-dual-band-wifi-6-router",
    slug: "dual-band-wifi-6-router",
    title: "Dual-Band Wi-Fi 6 Router AX6000",
    author: "Asus Networking Hub",
    authorVerified: true,
    price: 89.99,
    oldPrice: 115.0,
    rating: 4.9,
    reviewCount: 52,
    description:
      "Ultra-fast Wi-Fi 6 router with high-gain dual antennas, multi-gigabit LAN ports, and seamless low-latency gaming prioritization.",
    category: "Routers",
    productType: "Computer & PC",
    brand: "Asus",
    availability: "In Stock",
    color: "Black",
    colors: ["Black"],
    stock: 41,
    sku: "NCM-W6R-089",
    specs: [
      { label: "Standard", value: "Wi-Fi 6 (802.11ax)" },
      { label: "Speed", value: "Up to 6000 Mbps Dual-Band" },
      { label: "Ports", value: "4× Gigabit LAN + 1× 2.5G WAN" },
      { label: "Coverage", value: "Up to 3,200 sq ft" },
    ],
    href: "/products/dual-band-wifi-6-router",
    image: routersImg,
    imageAlt: "Dual-Band Wi-Fi 6 Router with dual antennas",
  },
  {
    id: "prod-smart-fitness-band-duo",
    slug: "smart-fitness-band-duo",
    title: "Smart Fitness Band Duo Pack",
    author: "Lenovo Smart Wear",
    authorVerified: true,
    price: 49.99,
    oldPrice: 68.0,
    rating: 4.8,
    reviewCount: 44,
    description:
      "Vibrant waterproof smart fitness bands tracking workouts, sleep quality, and notifications with 14-day battery autonomy.",
    category: "Gadgets",
    productType: "Video Recording",
    brand: "Lenovo",
    availability: "In Stock",
    color: "Blue / Orange",
    colors: ["Blue / Orange", "Black"],
    stock: 56,
    sku: "NCM-SFB-049",
    specs: [
      { label: "Pack Contents", value: "2 Smart Bands + Magnetic Chargers" },
      { label: "Waterproof", value: "IP68 / 5ATM" },
      { label: "Battery Life", value: "Up to 14 days" },
    ],
    href: "/products/smart-fitness-band-duo",
    image: gadgetsImg,
    imageAlt: "Colorful smart fitness watches",
  },
  {
    id: "prod-vr-immersion-headset-pro",
    slug: "vr-immersion-headset-pro",
    title: "VR Immersion Headset Pro",
    author: "HP Gaming Division",
    authorVerified: true,
    price: 159.99,
    oldPrice: 199.99,
    rating: 5.0,
    reviewCount: 61,
    description:
      "Next-generation VR optics paired with studio-grade over-ear headphones for crystal-clear visuals and responsive motion tracking.",
    category: "Electronics",
    productType: "Video Recording",
    brand: "HP",
    availability: "Pre-Order",
    color: "Black / Silver",
    colors: ["Black / Silver", "White"],
    stock: 12,
    sku: "NCM-VRP-159",
    specs: [
      { label: "Refresh Rate", value: "120Hz Low-Persistence" },
      { label: "Tracking", value: "6DoF Inside-Out" },
      { label: "Audio", value: "Integrated Over-Ear Surround" },
    ],
    href: "/products/vr-immersion-headset-pro",
    image: electronicsImg,
    imageAlt: "VR Immersion Headset Pro",
  },
  {
    id: "prod-classic-suede-runner-shoe",
    slug: "classic-suede-runner-shoe",
    title: "Classic Suede Runner Shoe",
    author: "Puma Urban Collective",
    authorVerified: true,
    price: 68.99,
    oldPrice: 89.99,
    rating: 4.9,
    reviewCount: 73,
    description:
      "Cushioned everyday suede sneakers engineered with breathable mesh lining and high-traction outsoles for effortless street style.",
    category: "Shoe",
    productType: "Keyboard & Mouse",
    brand: "Dell",
    availability: "In Stock",
    color: "Slate Blue",
    colors: ["Slate Blue", "Charcoal", "Sand"],
    stock: 32,
    sku: "NCM-CSR-068",
    specs: [
      { label: "Upper", value: "Premium Brushed Suede" },
      { label: "Midsole", value: "Dual-Density EVA Cushion" },
      { label: "Sizes", value: "EU 39 – 45" },
    ],
    href: "/products/classic-suede-runner-shoe",
    image: shoeImg,
    imageAlt: "Classic Suede Runner Shoe",
  },
  {
    id: "prod-urban-cotton-polo-set",
    slug: "urban-cotton-polo-set",
    title: "Urban Cotton Polo Lifestyle Set",
    author: "ZARA Studio Direct",
    authorVerified: true,
    price: 42.99,
    oldPrice: 59.99,
    rating: 4.7,
    reviewCount: 39,
    description:
      "Breathable combed-cotton apparel tailored with a clean modern silhouette and vibrant seasonal colors.",
    category: "Lifestyle",
    productType: "Table Lights",
    brand: "Lenovo",
    availability: "In Stock",
    color: "Aqua Blue",
    colors: ["Aqua Blue", "Purple", "White"],
    stock: 45,
    sku: "NCM-UCP-042",
    specs: [
      { label: "Material", value: "100% Organic Combed Cotton" },
      { label: "Fit", value: "Relaxed Contemporary Fit" },
      { label: "Care", value: "Machine Wash Cold" },
    ],
    href: "/products/urban-cotton-polo-set",
    image: lifestyleImg,
    imageAlt: "Urban Cotton Polo Lifestyle Set",
  },
  {
    id: "prod-daily-multivitamin-complex",
    slug: "daily-multivitamin-complex",
    title: "Daily Multivitamin Wellness Complex",
    author: "N-Com Health Pharmacy",
    authorVerified: true,
    price: 24.99,
    oldPrice: 34.99,
    rating: 4.8,
    reviewCount: 91,
    description:
      "Pharmacist-formulated daily essential vitamins, minerals, and antioxidants crafted for energy and immune support.",
    category: "Medicine",
    productType: "Table Lights",
    brand: "HP",
    availability: "In Stock",
    color: "Assorted",
    colors: ["60 Capsules", "120 Capsules"],
    stock: 80,
    sku: "NCM-DMC-024",
    specs: [
      { label: "Serving", value: "1 Capsule Daily" },
      { label: "Count", value: "60 Vegetarian Capsules" },
      { label: "Certification", value: "GMP & Lab Tested" },
    ],
    href: "/products/daily-multivitamin-complex",
    image: medicineImg,
    imageAlt: "Daily Multivitamin Wellness Complex",
  },
  {
    id: "prod-organic-wooden-kitchen-set",
    slug: "organic-wooden-kitchen-set",
    title: "Artisan Wooden Kitchen Prep Set",
    author: "Cara Home Living",
    authorVerified: true,
    price: 34.99,
    oldPrice: 49.99,
    rating: 4.6,
    reviewCount: 28,
    description:
      "Sustainably harvested hardwood cutting board, ceramic pitchers, and ergonomic spoons crafted for warm everyday cooking.",
    category: "Kitchen",
    productType: "Table Lights",
    brand: "Asus",
    availability: "In Stock",
    color: "Natural Oak",
    colors: ["Natural Oak", "Walnut"],
    stock: 27,
    sku: "NCM-OWK-034",
    specs: [
      { label: "Pieces", value: "7-Piece Countertop Set" },
      { label: "Material", value: "Acacia Wood & Matte Ceramic" },
      { label: "Finish", value: "Food-Safe Natural Oil" },
    ],
    href: "/products/organic-wooden-kitchen-set",
    image: kitchenImg,
    imageAlt: "Artisan Wooden Kitchen Prep Set",
  },
  {
    id: "prod-desk-organizer-clips-pack",
    slug: "desk-organizer-clips-pack",
    title: "Smart Plastic Desk Organizer & Tag Pack",
    author: "NECX Office Supply",
    authorVerified: false,
    price: 18.99,
    oldPrice: 25.0,
    rating: 4.1,
    reviewCount: 19,
    description:
      "Color-coded durable plastic key tags, cable ties, and binder clips designed to keep home offices and studios tidy.",
    category: "Plastic",
    productType: "Keyboard & Mouse",
    brand: "Lenovo",
    availability: "In Stock",
    color: "Multicolor",
    colors: ["Multicolor", "Pastel"],
    stock: 110,
    sku: "NCM-DPO-018",
    specs: [
      { label: "Material", value: "Recycled ABS Polymer" },
      { label: "Pack Size", value: "48 Pieces" },
    ],
    href: "/products/desk-organizer-clips-pack",
    image: plasticImg,
    imageAlt: "Smart Plastic Desk Organizer and Tag Pack",
  },
  {
    id: "prod-good-quality-100-men-sun-glass",
    slug: "good-quality-100-men-sun-glass",
    title: "Good Quality 100 Men Sun Glass",
    author: "ZARA Eyewear Lab",
    authorVerified: true,
    price: 100.99,
    oldPrice: 125.99,
    rating: 4.5,
    reviewCount: 46,
    description:
      "UV400 polarized lenses housed in a featherlight matte composite frame for crisp glare-free outdoor clarity.",
    category: "Accessories",
    productType: "Camera",
    brand: "Apple",
    availability: "Pre-Order",
    color: "Matte Black",
    colors: ["Matte Black", "Tortoise"],
    stock: 16,
    sku: "NCM-MSG-100",
    specs: [
      { label: "Lens Protection", value: "UV400 Polarized" },
      { label: "Frame", value: "Ultralight TR-90" },
    ],
    href: "/products/good-quality-100-men-sun-glass",
    image: accessoriesImg,
    imageAlt: "Good Quality 100 Men Sun Glass",
  },
  {
    id: "prod-best-bags-for-the-kids",
    slug: "best-bags-for-the-kids",
    title: "Best Bags For The Kids",
    author: "Barbie Junior Store",
    authorVerified: true,
    price: 50.99,
    oldPrice: 75.99,
    rating: 4.4,
    reviewCount: 33,
    description:
      "Ergonomic water-resistant school and travel backpack with padded shoulder straps and organized lunch compartment.",
    category: "Lifestyle",
    productType: "Tablets",
    brand: "Dell",
    availability: "Upcoming",
    color: "Midnight",
    colors: ["Midnight", "Coral", "Sky"],
    stock: 9,
    sku: "NCM-KBG-050",
    specs: [
      { label: "Capacity", value: "18 Liters" },
      { label: "Fabric", value: "Water-Repellent Recycled Poly" },
    ],
    href: "/products/best-bags-for-the-kids",
    image: vrHeadsetImg,
    imageAlt: "Best Bags For The Kids featured item",
    blendWhite: true,
  },
  {
    id: "prod-creator-laptop-14-pro",
    slug: "creator-laptop-14-pro",
    title: "Creator Laptop 14 Pro Workstation",
    author: "Dell Studio Direct",
    authorVerified: true,
    price: 1129.0,
    oldPrice: 1299.0,
    rating: 5.0,
    reviewCount: 57,
    description:
      "Precision workstation laptop engineered for 4K video editing, 3D rendering, and silent thermal performance.",
    category: "Computer",
    productType: "Laptop & Accessories",
    brand: "Dell",
    availability: "Pre-Order",
    color: "Graphite",
    colors: ["Graphite", "Silver"],
    stock: 8,
    sku: "NCM-CLP-1129",
    specs: [
      { label: "Memory", value: "32GB DDR5" },
      { label: "Storage", value: "1TB NVMe SSD" },
      { label: "Display", value: "14.5-inch 100% DCI-P3" },
    ],
    href: "/products/creator-laptop-14-pro",
    image: computerImg,
    imageAlt: "Creator Laptop 14 Pro Workstation",
  },
  {
    id: "prod-trendy-products-bundle",
    slug: "trendy-products",
    title: "Trendy Products Creator Starter Pack",
    author: "N-Com Curated",
    authorVerified: true,
    price: 129.99,
    oldPrice: 154.99,
    rating: 4.9,
    reviewCount: 68,
    description:
      "Limited Black Friday bundle combining our signature vibrant wireless headphones and matching ceramic desk essential.",
    category: "Accessories",
    productType: "Soundbar & Speaker",
    brand: "Apple",
    availability: "In Stock",
    color: "Orange / Gold",
    colors: ["Orange / Gold", "Black"],
    stock: 22,
    sku: "NCM-TRB-129",
    specs: [
      { label: "Edition", value: "Black Friday Exclusive" },
      { label: "Warranty", value: "1 Year Replacement" },
    ],
    href: "/products/trendy-products",
    image: heroCupImg,
    imageAlt: "Trendy orange headphones resting on a yellow mug",
  },
] as const;

export const FEATURED_PRODUCTS: readonly StoreProduct[] = [
  ALL_CATALOG_PRODUCTS[0], // Apple Vision Pro
  ALL_CATALOG_PRODUCTS[2], // Studio Wireless Headphone
  ALL_CATALOG_PRODUCTS[3], // UltraBook Pro 14
  ALL_CATALOG_PRODUCTS[4], // Smart Watch Series 9
];

export const FLASH_DEAL_PRODUCTS: readonly StoreProduct[] = [
  ALL_CATALOG_PRODUCTS[1], // Logitech Gaming Headphone
  ALL_CATALOG_PRODUCTS[5], // Pro 5G Flagship Mobile
  ALL_CATALOG_PRODUCTS[6], // Dual-Band Wi-Fi 6 Router
];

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
      ALL_CATALOG_PRODUCTS[1],
      ALL_CATALOG_PRODUCTS[2],
      ALL_CATALOG_PRODUCTS[3],
      ALL_CATALOG_PRODUCTS[7],
      ALL_CATALOG_PRODUCTS[5],
      ALL_CATALOG_PRODUCTS[6],
    ],
  },
  {
    id: "gadget",
    label: "Gadget",
    products: [
      ALL_CATALOG_PRODUCTS[8],
      ALL_CATALOG_PRODUCTS[7],
      ALL_CATALOG_PRODUCTS[6],
      ALL_CATALOG_PRODUCTS[5],
      ALL_CATALOG_PRODUCTS[4],
      ALL_CATALOG_PRODUCTS[16],
    ],
  },
  {
    id: "medical",
    label: "Medical",
    products: [
      ALL_CATALOG_PRODUCTS[11],
      ALL_CATALOG_PRODUCTS[4],
      ALL_CATALOG_PRODUCTS[7],
      ALL_CATALOG_PRODUCTS[12],
      ALL_CATALOG_PRODUCTS[13],
      ALL_CATALOG_PRODUCTS[11],
    ].map((item, idx) => ({ ...item, id: `best-med-${idx}-${item.id}` })),
  },
  {
    id: "fashion",
    label: "Fashion",
    products: [
      ALL_CATALOG_PRODUCTS[10],
      ALL_CATALOG_PRODUCTS[9],
      ALL_CATALOG_PRODUCTS[4],
      ALL_CATALOG_PRODUCTS[2],
      ALL_CATALOG_PRODUCTS[14],
      ALL_CATALOG_PRODUCTS[15],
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
      ALL_CATALOG_PRODUCTS[1],
      ALL_CATALOG_PRODUCTS[2],
      ALL_CATALOG_PRODUCTS[6],
    ],
  },
  {
    id: "top-rated-products",
    title: "Top Rated Products",
    products: [
      ALL_CATALOG_PRODUCTS[8],
      ALL_CATALOG_PRODUCTS[4],
      ALL_CATALOG_PRODUCTS[3],
    ],
  },
  {
    id: "best-sell-products",
    title: "Best Sell Products",
    products: [
      ALL_CATALOG_PRODUCTS[5],
      ALL_CATALOG_PRODUCTS[9],
      ALL_CATALOG_PRODUCTS[7],
    ],
  },
] as const;

export const SIDEBAR_PRODUCT_TYPES = [
  "Laptop & Accessories",
  "Computer & PC",
  "Soundbar & Speaker",
  "Keyboard & Mouse",
  "Camera",
  "Video Recording",
  "Tablets",
  "Table Lights",
] as const;

export const SIDEBAR_BRANDS = [
  "HP",
  "Apple",
  "Dell",
  "Asus",
  "Lenovo",
  "Logitech",
] as const;

export const SIDEBAR_AVAILABILITIES: readonly ProductAvailability[] = [
  "In Stock",
  "Pre-Order",
  "Upcoming",
] as const;

export const VALID_COUPONS: Readonly<
  Record<string, { readonly label: string; readonly discountAmount: number }>
> = {
  SAVE60: { label: "SAVE60 ($60 off)", discountAmount: 60 },
  BLACKFRIDAY: { label: "BLACKFRIDAY ($60 off)", discountAmount: 60 },
  NCOM10: { label: "NCOM10 ($25 off)", discountAmount: 25 },
};
