"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import QRISDisplay from "@/components/QRISDisplay";

function PaymentContent() {
  const sp = useSearchParams();

  const qrImage = sp.get("qrImage") || "";
  const qrContent = sp.get("qrContent") || "";
  const amount = Number(sp.get("amount") || "0");
  const productName = sp.get("productName") || "";
  const planLabel = sp.get("planLabel") || "";
  const referenceNo = sp.get("referenceNo") || "";
  const partnerReferenceNo = sp.get("partnerReferenceNo") || "";

  if (!qrImage || !amount) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-4">
        <div>
          <p className="text-6xl mb-4">⚠️</p>
          <h1 className="text-xl font-bold text-white mb-2">Halaman tidak valid</h1>
          <p className="text-gray-400 mb-4">Data pembayaran tidak ditemukan.</p>
          <Link href="/" className="text-purple-400 hover:underline">
            ← Kembali ke toko
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] px-4 py-8">
      <div className="max-w-md mx-auto">
        <Link
          href="/"
          className="text-gray-500 hover:text-gray-300 text-sm flex items-center gap-2 mb-8 transition-colors"
        >
          ← Kembali ke toko
        </Link>

        <h1 className="text-xl font-bold text-white text-center mb-8">
          Scan QRIS untuk Membayar
        </h1>

        <QRISDisplay
          qrImage={qrImage}
          qrContent={qrContent}
          amount={amount}
          productName={productName}
          planLabel={planLabel}
          referenceNo={referenceNo}
          partnerReferenceNo={partnerReferenceNo}
        />
      </div>
    </main>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-gray-400">Memuat...</div>
        </div>
      }
    >
      <PaymentContent />
    </Suspense>
  );
}
