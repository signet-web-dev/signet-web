"use client";

import React, { useEffect, useState } from "react";
import { Product } from "../../lib/types";
import Link from "next/link";
export default function DealsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        if (Array.isArray(data)) setProducts(data as Product[]);
      })
      .catch(() => {
        if (!mounted) return;
        setProducts([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="bg-surface-container-low py-20">
      <div className="max-w-container-max mx-auto px-gutter-desktop">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-display-lg text-primary mb-3">
              Deals of the Day
            </h2>

            <p className="font-body text-body-lg text-on-surface">
              Get additional 20% discount with SALE20 on checkout!
            </p>
          </div>

          <Link
            href="/products"
            className="
              inline-flex
              items-center
              justify-center
              px-10
              py-4
              rounded-full
              bg-primary
              text-on-primary
              font-label-bold
              transition-opacity
              duration-250
              hover:opacity-90
            "
          >
            Buy More
          </Link>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading && <div className="col-span-full">Loading products...</div>}

          {!loading && products.length === 0 && (
            <div className="col-span-full">No deals available.</div>
          )}

          {!loading &&
            products.slice(0, 4).map((product) => (
              <Link key={product.id} href={`/products/${product.slug}`}>
                <div className="group">
                  {/* IMAGE */}
                  <div className="relative overflow-hidden bg-surface-variant">
                    {product.badge && (
                      <span
                        className="
                        absolute
                        top-4
                        left-4
                        z-10
                        px-4
                        py-2
                        rounded-full
                        bg-primary-fixed
                        text-primary
                        text-sm
                        font-semibold
                      "
                      >
                        {product.badge}
                      </span>
                    )}

                    {product.image_url && (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="
                      w-full
                      aspect-square
                      object-contain
                      transition-transform
                      duration-400
                      group-hover:scale-105
                    "
                      />
                    )}
                  </div>

                  {/* CONTENT */}
                  <div className="pt-4">
                    <h3
                      className="
                      text-headline-md
                      text-on-surface
                      leading-snug
                    "
                    >
                      {product.name}
                    </h3>

                    <div className="flex items-center gap-3 mt-3">
                      <span className="font-semibold text-body-lg text-primary">
                        {product.price}
                      </span>

                      {product.price && (
                        <span className="line-through text-outline">
                          {product.price + 5000}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
