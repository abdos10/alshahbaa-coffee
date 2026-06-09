import Image from "next/image";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
}

export default function ProductCard({ product, onOrder }: ProductCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-brand-cream/10 to-transparent backdrop-blur-sm border border-brand-gold/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-gold/5 hover:border-brand-gold/30">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-coffee to-brand-dark">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 33vw"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg text-brand-cream mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-brand-cream/60 leading-relaxed mb-4">
          {product.shortDescription}
        </p>
        <button
          onClick={() => onOrder(product)}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-light text-brand-dark font-semibold text-sm transition-all duration-300 hover:from-brand-gold-light hover:to-brand-gold active:scale-[0.98]"
        >
          اطلب الآن
        </button>
      </div>
    </div>
  );
}
