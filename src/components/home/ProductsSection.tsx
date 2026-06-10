"use client";

import { useState } from "react";
import ProductCard from "@/components/products/ProductCard";
import { placeholderProducts } from "@/data/placeholderProducts";
import { site } from "@/data/site";
import type { Product } from "@/types";

export default function ProductsSection() {
  const [showMobileAll, setShowMobileAll] = useState(false);
  const [showAllHidden, setShowAllHidden] = useState(false);

  const featuredProducts = placeholderProducts.filter((p) => p.featured);
  const hiddenProducts = placeholderProducts.filter((p) => !p.featured);

  const handleOrder = (product: Product) => {
    window.open(
      `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
        `أهلاً، أرغب بالاستفسار عن ${product.name}`
      )}`,
      "_blank"
    );
  };

  return (
    <section
      id="products"
      className="relative py-24 bg-gradient-to-b from-brand-dark via-brand-coffee to-brand-dark overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-5" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-cream mb-4">
            منتجاتنا
          </h2>
          <p className="text-brand-cream/60 max-w-2xl mx-auto leading-relaxed">
            تشكيلة واسعة من أجود أنواع القهوة المحضرة بعناية لتناسب جميع الأذواق
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className={
                index >= 3
                  ? `md:block ${showMobileAll ? "" : "hidden"}`
                  : ""
              }
            >
              <ProductCard
                product={product}
                onOrder={handleOrder}
              />
            </div>
          ))}
        </div>

        {featuredProducts.length > 3 && (
          <div className="text-center mt-6 md:hidden">
            <button
              onClick={() => setShowMobileAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-brand-gold/30 text-brand-gold hover:bg-brand-gold/10 transition-all duration-300 font-semibold text-sm"
            >
              {showMobileAll ? "عرض أقل" : "عرض المزيد"}
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${
                  showMobileAll ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        )}

        {hiddenProducts.length > 0 && (
          <>
            <div
              className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500 ease-in-out overflow-hidden ${
                showAllHidden
                  ? "opacity-100 translate-y-0 mt-6"
                  : "opacity-0 translate-y-4 max-h-0 mt-0 pointer-events-none"
              }`}
            >
              {hiddenProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOrder={handleOrder}
                />
              ))}
            </div>

            <div className="text-center mt-10">
              <button
                onClick={() => setShowAllHidden((prev) => !prev)}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-brand-gold/30 text-brand-gold hover:bg-brand-gold/10 transition-all duration-300 font-semibold text-sm"
              >
                {showAllHidden ? "عرض أقل" : "عرض المزيد من المنتجات"}
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${
                    showAllHidden ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
