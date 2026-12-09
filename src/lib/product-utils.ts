import {
  ALL_CATALOG_PRODUCTS,
  VALID_COUPONS,
  type ProductAvailability,
  type StoreProduct,
} from "./demo-products";

export type ProductSortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "title-asc";

export interface ProductFilterCriteria {
  query?: string;
  category?: string | null;
  brandFilter?: string | null;
  minPrice?: number;
  maxPrice?: number;
  productTypes?: readonly string[];
  brands?: readonly string[];
  minRating?: number | null;
  availabilities?: readonly ProductAvailability[];
  sortBy?: ProductSortOption;
}

export interface PaginatedResult<T> {
  readonly items: readonly T[];
  readonly currentPage: number;
  readonly totalPages: number;
  readonly totalItems: number;
}

export interface CartLineItem {
  readonly product: StoreProduct;
  readonly quantity: number;
  readonly selectedColor: string;
}

export interface CartSummary {
  readonly totalItems: number;
  readonly subtotal: number;
  readonly discount: number;
  readonly shipping: number;
  readonly grandTotal: number;
  readonly appliedCouponLabel: string | null;
}

export type ShippingMethodId = "free" | "regular" | "express";

export interface ShippingMethodOption {
  readonly id: ShippingMethodId;
  readonly label: string;
  readonly description: string;
  readonly cost: number;
}

export const SHIPPING_METHODS: readonly ShippingMethodOption[] = [
  {
    id: "free",
    label: "Free Shipping",
    description: "7-30 business days",
    cost: 0,
  },
  {
    id: "regular",
    label: "Regular Shipping",
    description: "7-14 business days",
    cost: 7.5,
  },
  {
    id: "express",
    label: "Express Shipping",
    description: "1-3 business days",
    cost: 12.5,
  },
] as const;

export function getShippingMethodById(
  id: ShippingMethodId
): ShippingMethodOption {
  return (
    SHIPPING_METHODS.find((method) => method.id === id) ?? SHIPPING_METHODS[0]
  );
}

export interface CheckoutAddress {
  readonly firstName: string;
  readonly lastName: string;
  readonly phone: string;
  readonly email: string;
  readonly street: string;
  readonly city: string;
  readonly region: string;
  readonly postalCode: string;
}

export type CheckoutAddressErrors = Partial<
  Record<keyof CheckoutAddress, string>
>;

export const EMPTY_CHECKOUT_ADDRESS: CheckoutAddress = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  street: "",
  city: "",
  region: "",
  postalCode: "",
};

export const CHECKOUT_CITIES = [
  "Dhaka",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "New York",
  "San Francisco",
  "London",
  "Toronto",
] as const;

export const CHECKOUT_REGIONS = [
  "Dhaka Division",
  "Chattogram Division",
  "Sylhet Division",
  "Rajshahi Division",
  "Khulna Division",
  "New York",
  "California",
  "Greater London",
  "Ontario",
] as const;

export function validateCheckoutAddress(
  address: CheckoutAddress
): CheckoutAddressErrors {
  const errors: CheckoutAddressErrors = {};

  if (!address.firstName.trim()) {
    errors.firstName = "Please enter your first name.";
  }

  if (!address.lastName.trim()) {
    errors.lastName = "Please enter your last name.";
  }

  const digitsOnly = address.phone.replace(/\D/g, "");
  if (!address.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (digitsOnly.length < 7) {
    errors.phone = "Enter a valid phone number with at least 7 digits.";
  }

  const trimmedEmail = address.email.trim();
  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Enter an email address in the format you@example.com.";
  }

  if (!address.street.trim()) {
    errors.street = "Please enter your street name and house number.";
  }

  if (!address.city.trim()) {
    errors.city = "Please select your city.";
  }

  if (!address.region.trim()) {
    errors.region = "Please select your region.";
  }

  if (!address.postalCode.trim()) {
    errors.postalCode = "Please enter your postal code.";
  }

  return errors;
}

export function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

export function formatCardExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function formatPrice(amount: number): string {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getAllProductSlugs(): string[] {
  return ALL_CATALOG_PRODUCTS.map((product) => product.slug);
}

export function getProductBySlug(slug: string): StoreProduct | undefined {
  const normalized = slug.trim().toLowerCase();
  return ALL_CATALOG_PRODUCTS.find(
    (product) => product.slug.toLowerCase() === normalized
  );
}

export function getRelatedProducts(
  product: StoreProduct,
  limit = 4
): StoreProduct[] {
  const sameCategory = ALL_CATALOG_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  );
  const sameBrandOrAuthor = ALL_CATALOG_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      item.category !== product.category &&
      (item.brand === product.brand || item.author === product.author)
  );
  const others = ALL_CATALOG_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      !sameCategory.includes(item) &&
      !sameBrandOrAuthor.includes(item)
  );

  return [...sameCategory, ...sameBrandOrAuthor, ...others].slice(0, limit);
}

export function filterAndSortProducts(
  products: readonly StoreProduct[],
  criteria: ProductFilterCriteria
): StoreProduct[] {
  const normalizedQuery = criteria.query?.trim().toLowerCase() ?? "";
  const normalizedCategory = criteria.category?.trim().toLowerCase() ?? "";
  const normalizedBrandFilter =
    criteria.brandFilter?.trim().toLowerCase() ?? "";

  const filtered = products.filter((product) => {
    if (normalizedQuery) {
      const searchable = [
        product.title,
        product.author,
        product.brand,
        product.category,
        product.productType,
        product.description,
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) return false;
    }

    if (
      normalizedCategory &&
      product.category.toLowerCase() !== normalizedCategory
    ) {
      return false;
    }

    if (
      normalizedBrandFilter &&
      product.brand.toLowerCase() !== normalizedBrandFilter
    ) {
      return false;
    }

    if (
      typeof criteria.minPrice === "number" &&
      product.price < criteria.minPrice
    ) {
      return false;
    }

    if (
      typeof criteria.maxPrice === "number" &&
      product.price > criteria.maxPrice
    ) {
      return false;
    }

    if (
      criteria.productTypes &&
      criteria.productTypes.length > 0 &&
      !criteria.productTypes.includes(product.productType)
    ) {
      return false;
    }

    if (
      criteria.brands &&
      criteria.brands.length > 0 &&
      !criteria.brands.includes(product.brand)
    ) {
      return false;
    }

    if (
      typeof criteria.minRating === "number" &&
      Math.floor(product.rating) < criteria.minRating
    ) {
      return false;
    }

    if (
      criteria.availabilities &&
      criteria.availabilities.length > 0 &&
      !criteria.availabilities.includes(product.availability)
    ) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (criteria.sortBy) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case "title-asc":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "featured":
    default:
      break;
  }

  return sorted;
}

export function paginateItems<T>(
  items: readonly T[],
  page: number,
  pageSize: number
): PaginatedResult<T> {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    currentPage,
    totalPages,
    totalItems,
  };
}

export function calculateCartSummary(
  items: readonly CartLineItem[],
  couponCode: string | null,
  shippingCost = 22.5
): CartSummary {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const normalizedCoupon = couponCode?.trim().toUpperCase() ?? "";
  const matchedCoupon = normalizedCoupon
    ? VALID_COUPONS[normalizedCoupon]
    : undefined;

  const discount =
    subtotal > 0 && matchedCoupon
      ? Math.min(matchedCoupon.discountAmount, subtotal)
      : 0;
  const shipping = subtotal > 0 ? Math.max(0, shippingCost) : 0;
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  return {
    totalItems,
    subtotal,
    discount,
    shipping,
    grandTotal,
    appliedCouponLabel: matchedCoupon ? matchedCoupon.label : null,
  };
}
