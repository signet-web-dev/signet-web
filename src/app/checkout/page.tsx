"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/store/cartStore";
import { useRouter } from "next/navigation";
import Script from "next/script";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { RazorpayOptions, RazorpayResponse } from "@/lib/types";

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open: () => void };
  }
}

type ShippingInfo = {
  name: string;
  email: string;
  phone: string;
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  pincode: string;
  gst: string;
};

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu & Kashmir",
  "Ladakh",
  "Puducherry",
];

export default function CheckoutPage() {
  const { items, fetchCart, totalAmount, clearLocalCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<null | { id: string; email: string }>(null);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    name: "",
    email: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    pincode: "",
    gst: "",
  });
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    fetchCart();
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUser({ id: data.user.id, email: data.user.email ?? "" });
        setShippingInfo((prev) => ({ ...prev, email: data.user.email ?? "" }));
      }
    });
  }, []);

  const field = (key: keyof ShippingInfo) => ({
    value: shippingInfo[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setShippingInfo((prev) => ({ ...prev, [key]: e.target.value })),
  });

  const isFormValid = () => {
    const { name, email, phone, address_line1, city, state, pincode } =
      shippingInfo;
    return name && email && phone && address_line1 && city && state && pincode;
  };

  const handlePayment = async () => {
    if (!isFormValid()) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shippingInfo,
          isGuest: !user,
          guestItems: !user
            ? items.map(({ id, product_id, quantity, config }) => ({
                id,
                product_id,
                quantity,
                config,
              }))
            : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to create order");

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "SIGNET TAPES",
        description: "Industrial Adhesive Tape Order",
        order_id: data.razorpayOrderId,
        prefill: {
          name: shippingInfo.name,
          email: shippingInfo.email,
          contact: shippingInfo.phone,
        },
        handler: async (response: RazorpayResponse) => {
          const verifyRes = await fetch("/api/orders/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              order_id: data.orderId,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            if (!user) {
              clearLocalCart();
              router.push(`/orders/summary?order_id=${data.orderId}`);
            } else {
              router.push(`/orders?success=true`);
            }
          }
        },
        theme: { color: "#FFD400" },
        modal: { ondismiss: () => setLoading(false) },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred",
      );
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-surface-container-low border-0 px-4 py-3 font-bold text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:ring-1 focus:ring-primary focus:outline-none";

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <div className="bg-surface text-on-surface font-sans min-h-screen">
        <main className="max-w-[1920px] mx-auto px-8 py-20">
          <div className="mb-16 border-b-2 border-on-surface/10 pb-8">
            <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase block mb-4">
              Final Step
            </span>
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              CHECKOUT
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left: Address + Items */}
            <div className="lg:col-span-7 space-y-12">
              {/* Shipping Address */}
              <div>
                <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-outline mb-6">
                  Shipping Details
                </h2>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      placeholder="Full Name *"
                      {...field("name")}
                      className={inputClass}
                    />
                    <input
                      placeholder="Phone *"
                      {...field("phone")}
                      className={inputClass}
                      type="tel"
                    />
                  </div>
                  <input
                    placeholder="Email *"
                    {...field("email")}
                    className={inputClass}
                    type="email"
                  />
                  <input
                    placeholder="Address Line 1 *"
                    {...field("address_line1")}
                    className={inputClass}
                  />
                  <input
                    placeholder="Address Line 2 (optional)"
                    {...field("address_line2")}
                    className={inputClass}
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      placeholder="City *"
                      {...field("city")}
                      className={inputClass}
                    />
                    <select {...field("state")} className={inputClass}>
                      <option value="">State *</option>
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <input
                      placeholder="Pincode *"
                      {...field("pincode")}
                      className={inputClass}
                      maxLength={6}
                    />
                  </div>
                  <input
                    placeholder="GST Number (optional)"
                    {...field("gst")}
                    className={inputClass}
                  />
                </div>

                {/* Login nudge for guests */}
                {!user && (
                  <p className="mt-4 text-[11px] text-on-surface-variant uppercase tracking-widest">
                    <Link
                      href="/login?next=/checkout"
                      className="text-primary font-black hover:underline"
                    >
                      Sign in
                    </Link>{" "}
                    to save your order history
                  </p>
                )}
              </div>

              {/* Order items */}
              <div>
                <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-outline mb-6">
                  Confirming Items
                </h2>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between bg-surface-container-low px-6 py-4 gap-4"
                    >
                      <div>
                        <p className="font-black uppercase tracking-tight">
                          {item.product?.name}
                        </p>
                        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                          QTY: {item.quantity}
                          {item.config &&
                            " • " +
                              Object.entries(item.config)
                                .map(([k, v]) => `${k}: ${v}`)
                                .join(" • ")}
                        </p>
                      </div>
                      <p className="font-black shrink-0">
                        ₹
                        {(
                          ((item.product?.price ?? 0) * item.quantity) /
                          100
                        ).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Payment panel */}
            <div className="lg:col-span-5">
              <div className="bg-on-surface text-surface p-10 sticky top-32">
                <h2 className="text-2xl font-black uppercase tracking-tighter mb-8">
                  Payment
                </h2>

                <div className="flex justify-between items-end mb-10 border-b border-surface/10 pb-8">
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-surface/60 uppercase mb-1">
                      Total Amount
                    </p>
                    <p className="text-4xl font-black">
                      ₹{(totalAmount() / 100).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <p className="text-[10px] font-bold text-surface/40 uppercase tracking-widest">
                    Incl. GST
                  </p>
                </div>

                {error && (
                  <div className="bg-error/20 border-l-4 border-error px-4 py-3 mb-6">
                    <p className="text-[11px] font-bold uppercase text-error">
                      {error}
                    </p>
                  </div>
                )}

                <button
                  onClick={handlePayment}
                  disabled={loading || items.length === 0}
                  className="w-full bg-primary-container text-on-primary-fixed py-5 font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">
                        progress_activity
                      </span>{" "}
                      PROCESSING...
                    </>
                  ) : (
                    <>
                      PAY WITH RAZORPAY{" "}
                      <span className="material-symbols-outlined">lock</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 mt-6 text-[10px] font-bold tracking-widest opacity-40 uppercase">
                  <span className="material-symbols-outlined text-sm">
                    verified_user
                  </span>
                  Secured by Razorpay
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
