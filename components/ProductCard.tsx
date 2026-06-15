import Link from "next/link";
import { Product, formatPrice } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const lowestPrice = Math.min(...product.plans.map((p) => p.price));

  return (
    <Link href={`/${product.slug}`}>
      <div className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 rounded-2xl p-5 transition-all duration-200 cursor-pointer group">
        <div className="flex items-start justify-between mb-3">
          <span className="text-3xl">{product.emoji}</span>
          {product.badge && (
            <span className="text-xs font-bold bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-2 py-0.5 rounded-full">
              {product.badge}
            </span>
          )}
        </div>
        <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-purple-300 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-400 text-sm">
          Mulai dari{" "}
          <span className="text-purple-400 font-medium">
            {formatPrice(lowestPrice)}
          </span>
        </p>
        <div className="mt-3 text-xs text-gray-500">
          {product.plans.length} paket tersedia
        </div>
      </div>
    </Link>
  );
}
