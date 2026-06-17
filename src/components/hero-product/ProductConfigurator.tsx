"use client";

import { Product } from "@/lib/types";
import { useState } from "react";
import { useCartStore } from "@/lib/store/cartStore";
import Link from "next/link";

const WIDTHS = ["38MM", "48MM", "72MM"];
const LENGTHS = ["65 METERS", "100 METERS"];

export default function ProductConfigurator({ product }: { product: Product }) {
  const [selectedWidth, setSelectedWidth] = useState("38MM");
  const [selectedLength, setSelectedLength] = useState("65 METERS");
  const [quantity, setQuantity] = useState(1);
  const config = { width: selectedWidth, length: selectedLength };
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="lg:col-span-5 flex flex-col gap-12 sticky top-32">
      {/* Product Title */}
      <div>
        <span className="bg-primary-container text-on-primary px-3 py-1 text-[10px] font-black tracking-widest uppercase mb-4 inline-block">
          SKU: {product.sku}
        </span>
        <h1 className="text-5xl font-black uppercase tracking-tighter leading-none mb-4">
          {product.name}
        </h1>
        <p className="text-on-surface-variant font-medium">
          Bespoke branding. Maximum security. Industrial grade.
        </p>
      </div>

      <div className="space-y-10">
        <div className="space-y-6">
          {/* Width */}
          <div>
            <label className="block text-[10px] font-black tracking-[0.1em] text-on-surface uppercase mb-4">
              Roll Width (mm)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {WIDTHS.map((w) => (
                <button
                  key={w}
                  onClick={() => setSelectedWidth(w)}
                  className={`border-2 py-4 font-bold text-sm transition-colors ${
                    selectedWidth === w
                      ? "border-primary-container bg-primary-container text-on-primary"
                      : "border-outline hover:border-on-surface"
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Length */}
          <div>
            <label className="block text-[10px] font-black tracking-[0.1em] text-on-surface uppercase mb-4">
              Roll Length (m)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {LENGTHS.map((l) => (
                <button
                  key={l}
                  onClick={() => setSelectedLength(l)}
                  className={`border-2 py-4 font-bold text-sm transition-colors ${
                    selectedLength === l
                      ? "border-primary-container bg-primary-container text-on-primary"
                      : "border-outline hover:border-on-surface"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-[10px] font-black tracking-[0.1em] text-on-surface uppercase mb-4">
              Quantity (Boxes)
            </label>
            <div className="flex items-center gap-4 bg-surface-container-low p-2 w-fit">
              <button
                className="w-10 h-10 flex items-center justify-center hover:bg-surface-container"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <span className="material-symbols-outlined">remove</span>
              </button>
              <input
                type="number"
                value={quantity}
                min={1}
                onChange={(e) =>
                  setQuantity(Math.max(1, Number(e.target.value)))
                }
                className="bg-transparent border-none w-12 text-center font-black text-xl focus:ring-0 focus:outline-none"
              />
              <button
                className="w-10 h-10 flex items-center justify-center hover:bg-surface-container"
                onClick={() => setQuantity((q) => q + 1)}
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Panel */}
        <div className="bg-on-surface text-surface p-8 space-y-6 shadow-2xl">
          <div className="flex justify-between items-end">
            <div>
              <span className="block text-[10px] font-black tracking-widest text-surface/60 uppercase mb-1">
                ESTIMATED TOTAL
              </span>
              <span className="text-4xl font-black tracking-tighter">
                ₹{((product.price * quantity) / 100).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[10px] font-black tracking-widest text-surface/60 uppercase mb-1">
                DELIVERY
              </span>
              <span className="text-sm font-bold text-secondary-container">
                7-10 BUSINESS DAYS
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => addItem(product.id, quantity, config)}
              className="w-full bg-primary-container text-on-primary py-5 font-black uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all"
            >
              ADD TO CART
            </button>
            <button className="w-full border-2 border-surface/20 text-surface py-5 font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-surface/10 transition-colors">
              <Link href="/contact" className="flex items-center gap-2">
                <span className="material-symbols-outlined">request_quote</span>
                GET BULK QUOTE
              </Link>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[10px] font-bold tracking-widest opacity-60">
            <span className="material-symbols-outlined text-sm">
              verified_user
            </span>
            TAX INVOICE INCLUDED
          </div>
        </div>
      </div>
    </div>
  );
}
