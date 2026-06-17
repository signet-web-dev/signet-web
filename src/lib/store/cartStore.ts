import { create } from "zustand";
import { CartItem } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";

type GuestCartItem = {
  id: string;
  product_id: string;
  quantity: number;
  config: CartItem["config"];
  product?: CartItem["product"];
};

type CartStore = {
  items: CartItem[];
  loading: boolean;
  isGuest: boolean;
  fetchCart: () => Promise<void>;
  addItem: (
    productId: string,
    quantity: number,
    config?: CartItem["config"],
  ) => Promise<void>;
  updateQuantity: (cartItemId: string, quantity: number) => Promise<void>;
  removeItem: (cartItemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  clearLocalCart: () => void;
  totalAmount: () => number;
  totalItems: () => number;
};

const supabase = createClient();

const GUEST_CART_KEY = "signet_guest_cart";

function getGuestCart(): GuestCartItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(GUEST_CART_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveGuestCart(items: GuestCartItem[]) {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  loading: false,
  isGuest: false,

  fetchCart: async () => {
    set({ loading: true });
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      // Merge guest cart into DB on login
      const guestItems = getGuestCart();
      if (guestItems.length > 0) {
        for (const item of guestItems) {
          await supabase.from("cart_items").insert({
            product_id: item.product_id,
            quantity: item.quantity,
            config: item.config,
            user_id: user.id,
          });
        }
        localStorage.removeItem(GUEST_CART_KEY);
      }

      const { data, error } = await supabase
        .from("cart_items")
        .select("*, product:products(*)")
        .order("created_at", { ascending: true });

      if (!error && data) set({ items: data as CartItem[], isGuest: false });
      if (error) console.error("Failed to fetch cart:", error);
    } else {
      // Guest: load from localStorage
      const guestItems = getGuestCart();
      // Fetch product details for guest items
      if (guestItems.length > 0) {
        const productIds = [...new Set(guestItems.map((i) => i.product_id))];
        const { data: products } = await supabase
          .from("products")
          .select("*")
          .in("id", productIds);

        const enriched = guestItems.map((item) => ({
          ...item,
          product: products?.find((p) => p.id === item.product_id) ?? null,
        }));
        set({ items: enriched as CartItem[], isGuest: true });
      } else {
        set({ items: [], isGuest: true });
      }
    }

    set({ loading: false });
  },

  addItem: async (productId, quantity, config = null) => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const existing = get().items.find(
        (i) =>
          i.product_id === productId &&
          JSON.stringify(i.config) === JSON.stringify(config),
      );
      if (existing) {
        await get().updateQuantity(existing.id, existing.quantity + quantity);
        return;
      }
      const { data, error } = await supabase
        .from("cart_items")
        .insert({ product_id: productId, quantity, config, user_id: user.id })
        .select("*, product:products(*)")
        .single();
      if (!error && data)
        set((state) => ({ items: [...state.items, data as CartItem] }));
    } else {
      // Guest: save to localStorage
      const guestItems = getGuestCart();
      const existing = guestItems.find(
        (i) =>
          i.product_id === productId &&
          JSON.stringify(i.config) === JSON.stringify(config),
      );
      if (existing) {
        existing.quantity += quantity;
      } else {
        guestItems.push({
          id: crypto.randomUUID(),
          product_id: productId,
          quantity,
          config,
        });
      }
      saveGuestCart(guestItems);
      await get().fetchCart(); // re-enrich with product data
    }
  },

  updateQuantity: async (cartItemId, quantity) => {
    if (quantity <= 0) {
      await get().removeItem(cartItemId);
      return;
    }
    const { isGuest } = get();

    if (isGuest) {
      const guestItems = getGuestCart().map((i) =>
        i.id === cartItemId ? { ...i, quantity } : i,
      );
      saveGuestCart(guestItems);
      set((state) => ({
        items: state.items.map((i) =>
          i.id === cartItemId ? { ...i, quantity } : i,
        ),
      }));
    } else {
      const { error } = await supabase
        .from("cart_items")
        .update({ quantity })
        .eq("id", cartItemId);
      if (!error)
        set((state) => ({
          items: state.items.map((i) =>
            i.id === cartItemId ? { ...i, quantity } : i,
          ),
        }));
    }
  },

  removeItem: async (cartItemId) => {
    const { isGuest } = get();

    if (isGuest) {
      const guestItems = getGuestCart().filter((i) => i.id !== cartItemId);
      saveGuestCart(guestItems);
      set((state) => ({
        items: state.items.filter((i) => i.id !== cartItemId),
      }));
    } else {
      const { error } = await supabase
        .from("cart_items")
        .delete()
        .eq("id", cartItemId);
      if (!error)
        set((state) => ({
          items: state.items.filter((i) => i.id !== cartItemId),
        }));
    }
  },

  clearCart: async () => {
    const { isGuest } = get();
    if (isGuest) {
      localStorage.removeItem(GUEST_CART_KEY);
    } else {
      await supabase
        .from("cart_items")
        .delete()
        .neq("id", "00000000-0000-0000-0000-000000000000");
    }
    set({ items: [] });
  },

  clearLocalCart: () => {
    localStorage.removeItem(GUEST_CART_KEY);
    set({ items: [] });
  },

  totalAmount: () =>
    get().items.reduce(
      (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
      0,
    ),
  totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
}));
