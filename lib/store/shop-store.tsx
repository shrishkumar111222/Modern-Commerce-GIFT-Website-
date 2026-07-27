"use client";

import * as React from "react";

interface CartLine {
  productId: string;
  quantity: number;
}

interface ShopState {
  cart: CartLine[];
  wishlist: string[];
  compare: string[];
  recentlyViewed: string[];
}

type ShopAction =
  | { type: "HYDRATE"; payload: ShopState }
  | { type: "ADD_TO_CART"; productId: string; quantity?: number }
  | { type: "REMOVE_FROM_CART"; productId: string }
  | { type: "SET_QUANTITY"; productId: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_WISHLIST"; productId: string }
  | { type: "TOGGLE_COMPARE"; productId: string }
  | { type: "TRACK_VIEWED"; productId: string };

const STORAGE_KEY = "lw-shop-state-v1";
const MAX_COMPARE = 4;
const MAX_RECENT = 8;

const initialState: ShopState = { cart: [], wishlist: [], compare: [], recentlyViewed: [] };

function reducer(state: ShopState, action: ShopAction): ShopState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "ADD_TO_CART": {
      const existing = state.cart.find((l) => l.productId === action.productId);
      const qty = action.quantity ?? 1;
      const cart = existing
        ? state.cart.map((l) =>
            l.productId === action.productId ? { ...l, quantity: l.quantity + qty } : l,
          )
        : [...state.cart, { productId: action.productId, quantity: qty }];
      return { ...state, cart };
    }
    case "REMOVE_FROM_CART":
      return { ...state, cart: state.cart.filter((l) => l.productId !== action.productId) };
    case "SET_QUANTITY":
      return {
        ...state,
        cart:
          action.quantity <= 0
            ? state.cart.filter((l) => l.productId !== action.productId)
            : state.cart.map((l) =>
                l.productId === action.productId ? { ...l, quantity: action.quantity } : l,
              ),
      };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    case "TOGGLE_WISHLIST": {
      const has = state.wishlist.includes(action.productId);
      return {
        ...state,
        wishlist: has
          ? state.wishlist.filter((id) => id !== action.productId)
          : [action.productId, ...state.wishlist],
      };
    }
    case "TOGGLE_COMPARE": {
      const has = state.compare.includes(action.productId);
      if (has) return { ...state, compare: state.compare.filter((id) => id !== action.productId) };
      if (state.compare.length >= MAX_COMPARE) return state;
      return { ...state, compare: [...state.compare, action.productId] };
    }
    case "TRACK_VIEWED": {
      const withoutCurrent = state.recentlyViewed.filter((id) => id !== action.productId);
      return {
        ...state,
        recentlyViewed: [action.productId, ...withoutCurrent].slice(0, MAX_RECENT),
      };
    }
    default:
      return state;
  }
}

interface ShopContextValue extends ShopState {
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggleCompare: (productId: string) => void;
  isComparing: (productId: string) => boolean;
  trackViewed: (productId: string) => void;
  cartCount: number;
}

const ShopContext = React.createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, initialState);
  const hydrated = React.useRef(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "HYDRATE", payload: JSON.parse(raw) });
    } catch {
      // ignore corrupt local storage
    } finally {
      hydrated.current = true;
    }
  }, []);

  React.useEffect(() => {
    if (!hydrated.current) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = React.useMemo<ShopContextValue>(
    () => ({
      ...state,
      addToCart: (productId, quantity) => dispatch({ type: "ADD_TO_CART", productId, quantity }),
      removeFromCart: (productId) => dispatch({ type: "REMOVE_FROM_CART", productId }),
      setQuantity: (productId, quantity) => dispatch({ type: "SET_QUANTITY", productId, quantity }),
      clearCart: () => dispatch({ type: "CLEAR_CART" }),
      toggleWishlist: (productId) => dispatch({ type: "TOGGLE_WISHLIST", productId }),
      isWishlisted: (productId) => state.wishlist.includes(productId),
      toggleCompare: (productId) => dispatch({ type: "TOGGLE_COMPARE", productId }),
      isComparing: (productId) => state.compare.includes(productId),
      trackViewed: (productId) => dispatch({ type: "TRACK_VIEWED", productId }),
      cartCount: state.cart.reduce((sum, l) => sum + l.quantity, 0),
    }),
    [state],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = React.useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
