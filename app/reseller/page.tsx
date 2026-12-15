import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { productsForTier } from "@/lib/products";

export const metadata: Metadata = {
  title: "Harga Reseller — Kinasih Media Store",
  robots: { index: false, follow: false },
};

export default function ResellerPage() {
  const items = productsForTier("reseller");

  return (
    <main className="min-h-screen bg-[#0a0a0f] px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="text-gray-500 hover:text-gray-300 text-sm flex items-center gap-2 mb-8 transition-colors"
        >
          ← Kembali ke toko
        </Link>
        <div className="text-center mb-8">
          <span className="inline-block text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40 px-3 py-1 rounded-full mb-3">
            HARGA RESELLER
          </span>
          <h1 className="text-white font-bold text-2xl">Daftar Harga Reseller</h1>
          <p className="text-gray-500 text-sm mt-2">
            Khusus partner reseller Kinasih Media Store
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} tier="reseller" />
          ))}
        </div>
      </div>
    </main>
  );
}
