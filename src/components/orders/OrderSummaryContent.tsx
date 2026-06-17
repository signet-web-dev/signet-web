"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

type Order = {
  id: string;
  amount: number;
  status: string;
  guest_name: string;
  guest_email: string;
  shipping_address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
};

export default function OrderSummaryPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("order_id");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    if (!orderId) {
      router.push("/");
      return;
    }

    fetch(`/api/orders/summary?order_id=${orderId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.order) setOrder(data.order);
      })
      .finally(() => setLoading(false));
  }, [orderId]);

  const handleSaveToHistory = async () => {
    if (!order) return;
    setSigningIn(true);
    document.cookie = `pending_order_id=${orderId}; path=/; max-age=600`;
    document.cookie = `pending_guest_email=${encodeURIComponent(order.guest_email)}; path=/; max-age=600`;

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/orders`,
      },
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <span className="material-symbols-outlined text-4xl animate-spin text-primary">
          progress_activity
        </span>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <p className="font-black uppercase text-on-surface-variant">
          Order not found.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-surface text-on-surface font-sans min-h-screen">
      <main className="max-w-2xl mx-auto px-8 py-20">
        {/* Header */}
        <div className="mb-12 border-b-2 border-on-surface/10 pb-8">
          <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase block mb-4">
            Payment Confirmed
          </span>
          <h1 className="text-6xl font-black uppercase tracking-tighter leading-none mb-2">
            ORDER PLACED
          </h1>
          <p className="text-[11px] font-bold tracking-widest text-on-surface-variant uppercase">
            #{order.id.slice(0, 8).toUpperCase()}
          </p>
        </div>

        {/* Order details */}
        <div className="space-y-6 mb-12">
          <div className="bg-surface-container-low p-6 space-y-4">
            <h2 className="text-xs font-black tracking-[0.2em] uppercase text-on-surface-variant">
              Delivery To
            </h2>
            <p className="font-black uppercase">{order.guest_name}</p>
            <p className="text-sm text-on-surface-variant">
              {order.shipping_address.line1}
              {order.shipping_address.line2 &&
                `, ${order.shipping_address.line2}`}
              <br />
              {order.shipping_address.city}, {order.shipping_address.state} —{" "}
              {order.shipping_address.pincode}
            </p>
            <p className="text-sm text-on-surface-variant">
              {order.guest_email}
            </p>
          </div>

          <div className="bg-surface-container-low p-6 flex justify-between items-center">
            <div>
              <p className="text-xs font-black tracking-widest uppercase text-on-surface-variant mb-1">
                Amount Paid
              </p>
              <p className="text-3xl font-black">
                ₹{(order.amount / 100).toLocaleString("en-IN")}
              </p>
            </div>
            <span className="bg-tertiary-container text-inverse-on-surface px-4 py-2 text-[10px] font-black tracking-widest uppercase">
              {order.status.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Save to history CTA */}
        <div className="bg-on-surface text-surface p-8 space-y-6">
          <div>
            <h2 className="text-xl font-black uppercase tracking-tighter mb-2">
              Save Order History
            </h2>
            <p className="text-sm text-surface/60">
              Sign in with the Google account linked to{" "}
              <span className="font-black text-surface/80">
                {order.guest_email}
              </span>{" "}
              to track this order and view it in your account.
            </p>
          </div>

          <button
            onClick={handleSaveToHistory}
            disabled={signingIn}
            className="w-full bg-primary-container text-on-primary py-4 font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
          >
            {signingIn ? (
              <>
                <span className="material-symbols-outlined animate-spin">
                  progress_activity
                </span>{" "}
                REDIRECTING...
              </>
            ) : (
              <>
                {" "}
                SIGN IN WITH GOOGLE{" "}
                <span className="material-symbols-outlined">login</span>
              </>
            )}
          </button>

          <Link
            href="/products"
            className="block text-center text-[11px] font-bold tracking-widest uppercase text-surface/40 hover:text-surface/60 transition-colors"
          >
            No thanks, continue shopping
          </Link>
        </div>
      </main>
    </div>
  );
}
