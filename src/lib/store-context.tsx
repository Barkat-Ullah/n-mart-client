"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ALL_CATALOG_PRODUCTS, type StoreProduct } from "./demo-products";
import {
  EMPTY_CHECKOUT_ADDRESS,
  getShippingMethodById,
  type CartLineItem,
  type CheckoutAddress,
  type ShippingMethodId,
} from "./product-utils";

export interface StoreContextValue {
  cartItems: readonly CartLineItem[];
  wishlistIds: ReadonlySet<string>;
  cartCount: number;
  wishlistCount: number;
  appliedCoupon: string | null;
  shippingMethodId: ShippingMethodId;
  shippingCost: number;
  shippingAddress: CheckoutAddress;
  shippingComment: string;
  termsAccepted: boolean;
  addToCart: (
    product: StoreProduct,
    quantity?: number,
    selectedColor?: string
  ) => void;
  updateCartQuantity: (
    productId: string,
    selectedColor: string,
    delta: number
  ) => void;
  removeFromCart: (productId: string, selectedColor: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => boolean;
  isWishlisted: (productId: string) => boolean;
  setAppliedCoupon: (code: string | null) => void;
  setShippingMethodId: (id: ShippingMethodId) => void;
  setShippingAddress: (address: CheckoutAddress) => void;
  setShippingComment: (comment: string) => void;
  setTermsAccepted: (accepted: boolean) => void;
  resetCheckout: () => void;
}

const INITIAL_DEMO_CART: readonly CartLineItem[] = [
  {
    product: ALL_CATALOG_PRODUCTS[0],
    quantity: 2,
    selectedColor: ALL_CATALOG_PRODUCTS[0].color,
  },
  {
    product: ALL_CATALOG_PRODUCTS[1],
    quantity: 1,
    selectedColor: ALL_CATALOG_PRODUCTS[1].color,
  },
  {
    product: ALL_CATALOG_PRODUCTS[4],
    quantity: 2,
    selectedColor: ALL_CATALOG_PRODUCTS[4].color,
  },
];

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<readonly CartLineItem[]>(
    () => INITIAL_DEMO_CART
  );
  const [wishlistIds, setWishlistIds] = useState<ReadonlySet<string>>(
    () => new Set()
  );
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [shippingMethodId, setShippingMethodId] =
    useState<ShippingMethodId>("free");
  const [shippingAddress, setShippingAddress] = useState<CheckoutAddress>(
    () => EMPTY_CHECKOUT_ADDRESS
  );
  const [shippingComment, setShippingComment] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const addToCart = useCallback(
    (product: StoreProduct, quantity = 1, selectedColor?: string) => {
      const color = selectedColor ?? product.color;
      const safeQty = Math.max(1, Math.floor(quantity));

      setCartItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.product.id === product.id && item.selectedColor === color
        );

        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? {
                  ...item,
                  quantity: Math.min(product.stock, item.quantity + safeQty),
                }
              : item
          );
        }

        return [
          {
            product,
            quantity: Math.min(product.stock, safeQty),
            selectedColor: color,
          },
          ...prev,
        ];
      });
    },
    []
  );

  const updateCartQuantity = useCallback(
    (productId: string, selectedColor: string, delta: number) => {
      setCartItems((prev) =>
        prev.map((item) => {
          if (
            item.product.id !== productId ||
            item.selectedColor !== selectedColor
          ) {
            return item;
          }
          const nextQty = Math.min(
            item.product.stock,
            Math.max(1, item.quantity + delta)
          );
          return { ...item, quantity: nextQty };
        })
      );
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, selectedColor: string) => {
      setCartItems((prev) =>
        prev.filter(
          (item) =>
            !(
              item.product.id === productId &&
              item.selectedColor === selectedColor
            )
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
    setAppliedCoupon(null);
  }, []);

  const resetCheckout = useCallback(() => {
    setCartItems([]);
    setAppliedCoupon(null);
    setShippingMethodId("free");
    setShippingComment("");
    setTermsAccepted(false);
  }, []);

  const toggleWishlist = useCallback((productId: string): boolean => {
    let nextState = false;
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
        nextState = false;
      } else {
        next.add(productId);
        nextState = true;
      }
      return next;
    });
    return nextState;
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.has(productId),
    [wishlistIds]
  );

  const value = useMemo<StoreContextValue>(() => {
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const shippingCost = getShippingMethodById(shippingMethodId).cost;

    return {
      cartItems,
      wishlistIds,
      cartCount,
      wishlistCount: wishlistIds.size,
      appliedCoupon,
      shippingMethodId,
      shippingCost,
      shippingAddress,
      shippingComment,
      termsAccepted,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      setAppliedCoupon,
      setShippingMethodId,
      setShippingAddress,
      setShippingComment,
      setTermsAccepted,
      resetCheckout,
    };
  }, [
    addToCart,
    appliedCoupon,
    cartItems,
    clearCart,
    isWishlisted,
    removeFromCart,
    resetCheckout,
    shippingAddress,
    shippingComment,
    shippingMethodId,
    termsAccepted,
    toggleWishlist,
    updateCartQuantity,
    wishlistIds,
  ]);

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}

export function useOptionalStore(): StoreContextValue | null {
  return useContext(StoreContext);
}
