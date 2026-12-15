"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { getProductBySlug, formatPrice, plansForTier, planPrice, Tier } from "@/lib/products";

export default function ProductPurchase({
  slug,
  tier = "public",
}: {
  slug: string;
  tier?: Tier;
}) {
  const product = getProductBySlug(slug);
  const plans = product ? plansForTier(product, tier) : [];
  const router = useRouter();
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const backHref = tier === "reseller" ? "/reseller" : "/";

  if (!product || plans.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-4">
        <div>
          <p className="text-6xl mb-4">😕</p>
          <h1 className="text-xl font-bold text-white mb-2">Produk tidak ditemukan</h1>
          <Link href={backHref} className="text-purple-400 hover:underline">
            ← Kembali ke toko
          </Link>
        </div>
      </div>
    );
  }

  const selectedPlan = plans[selectedPlanIndex];
  const selectedPrice = planPrice(selectedPlan, tier) as number;
  const isReseller = tier === "reseller";

  const handleBuy = async () => {
    setLoading(true);
    setError("");
    try {
      const planLabel = isReseller ? `${selectedPlan.label} (Reseller)` : selectedPlan.label;
      const res = await fetch("/api/payment/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: selectedPrice,
          productName: product.name,
          planLabel,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal generate pembayaran");

      const query = new URLSearchParams({
        qrImage: data.qrImage,
        qrContent: data.qrContent,
        amount: String(data.amount),
        productName: data.productName,
        planLabel: data.planLabel,
        referenceNo: data.referenceNo || "",
        partnerReferenceNo: data.partnerReferenceNo,
      });

      router.push(`/payment?${query.toString()}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0f] px-4 py-8">
      <div className="max-w-lg mx-auto">
        {/* Back */}
        <Link
          href={backHref}
          className="text-gray-500 hover:text-gray-300 text-sm flex items-center gap-2 mb-8 transition-colors"
        >
          ← Kembali ke toko
        </Link>

        {/* Product Header */}
        <div className="text-center mb-8">
          <div className="mb-3 flex justify-center">
            <BrandLogo product={product} size="lg" />
          </div>
          <h1 className="text-2xl font-bold text-white">{product.name}</h1>
          {isReseller && (
            <span className="inline-block mt-2 text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40 px-3 py-1 rounded-full">
              HARGA RESELLER
            </span>
          )}
          {product.badge && (
            <span className="inline-block mt-2 ml-2 text-xs font-bold bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-3 py-1 rounded-full">
              {product.badge}
            </span>
          )}
        </div>

        {/* Plan Selector */}
        <div className="mb-6">
          <h2 className="text-gray-400 text-sm font-medium mb-3">Pilih Paket:</h2>
          <div className="space-y-2">
            {plans.map((plan, index) => (
              <button
                key={index}
                onClick={() => setSelectedPlanIndex(index)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedPlanIndex === index
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">{plan.label}</p>
                    {plan.note && (
                      <p className="text-gray-500 text-xs mt-0.5">{plan.note}</p>
                    )}
                  </div>
                  <div className="text-right">
                    {isReseller && (
                      <p className="text-gray-600 text-xs line-through">
                        {formatPrice(plan.price)}
                      </p>
                    )}
                    <p className="text-purple-400 font-bold">
                      {formatPrice(planPrice(plan, tier) as number)}
                    </p>
                    {selectedPlanIndex === index && (
                      <span className="text-xs text-purple-300">✓ Dipilih</span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Produk</span>
            <span className="text-white">{product.name}</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-gray-400">Paket</span>
            <span className="text-white">{selectedPlan.label}</span>
          </div>
          <div className="flex justify-between font-bold mt-3 pt-3 border-t border-white/10">
            <span className="text-white">Total</span>
            <span className="text-purple-400 text-lg">
              {formatPrice(selectedPrice)}
            </span>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-4 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Buy Button */}
        <button
          onClick={handleBuy}
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl transition-all text-lg"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Membuat QRIS...
            </span>
          ) : (
            `💳 Bayar ${formatPrice(selectedPrice)}`
          )}
        </button>

        <p className="text-xs text-gray-600 text-center mt-4">
          Pembayaran aman via QRIS DANA · Konfirmasi manual via WhatsApp
        </p>
      </div>
    </main>
  );
}
