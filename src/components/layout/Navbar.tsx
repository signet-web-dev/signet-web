"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useCartStore } from "@/lib/store/cartStore";
import type { User } from "@supabase/supabase-js";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const { fetchCart, totalItems, clearLocalCart } = useCartStore();
  const supabase = createClient();
  const router = useRouter();
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      // INITIAL_SESSION fires on mount — handles both logged-in and logged-out
      console.log("Auth event:", event);
      if (event === "INITIAL_SESSION" || event === "SIGNED_IN") {
        if (session?.user) fetchCart();
      }
      if (event === "SIGNED_OUT") {
        clearLocalCart(); // Clear cart on sign out
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const cartCount = totalItems();

  return (
    <nav className="bg-surface top-0 sticky z-50 w-full border-b border-on-surface/5">
      <div className="flex justify-between items-center w-full px-gutter-desktop py-6 max-w-[1920px] mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary text-3xl">
            factory
          </span>
          <span className="font-black uppercase tracking-tighter text-3xl text-on-surface">
            SIGNET TAPES
          </span>
        </Link>

        {/* Nav links — desktop */}
        <div className="hidden md:flex items-center gap-10">
          <Link
            className="font-black uppercase tracking-tighter text-sm text-on-surface/60 hover:text-on-surface transition-colors"
            href="/products/custom-printed-bopp-tape"
          >
            CUSTOMIZE
          </Link>
          <Link
            className="font-black uppercase tracking-tighter text-sm text-on-surface/60 hover:text-on-surface transition-colors"
            href="/products"
          >
            PRODUCTS
          </Link>
          <Link
            className="font-black uppercase tracking-tighter text-sm text-on-surface/60 hover:text-on-surface transition-colors"
            href="/about"
          >
            ABOUT
          </Link>
          <Link
            href="/contact"
            className="bg-secondary-container text-on-secondary-fixed font-black uppercase px-6 py-3 tracking-tighter active:scale-95 transition-transform"
          >
            GET QUOTE
          </Link>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <Link
            href="/cart"
            className="relative w-11 h-11 flex items-center justify-center hover:bg-surface-container transition-colors"
            aria-label="Cart"
          >
            <span className="material-symbols-outlined text-on-surface">
              shopping_cart
            </span>
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-secondary-container text-primary text-[9px] flex items-center justify-center leading-none">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Orders — only when logged in */}
          {user && (
            <Link
              href="/orders"
              className="w-11 h-11 flex items-center justify-center hover:bg-surface-container transition-colors"
              aria-label="Order history"
              title="Order history"
            >
              <span className="material-symbols-outlined text-on-surface">
                receipt_long
              </span>
            </Link>
          )}

          {/* Login / Logout */}
          {user ? (
            <button
              onClick={handleLogout}
              className="w-11 h-11 flex items-center justify-center hover:bg-surface-container transition-colors"
              aria-label="Sign out"
              title="Sign out"
            >
              <span className="material-symbols-outlined text-on-surface">
                logout
              </span>
            </button>
          ) : (
            <Link
              href="/login"
              className="w-11 h-11 flex items-center justify-center hover:bg-surface-container transition-colors"
              aria-label="Sign in"
              title="Sign in"
            >
              <span className="material-symbols-outlined text-on-surface">
                account_circle
              </span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
