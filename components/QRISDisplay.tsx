"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface QRISDisplayProps {
  qrImage: string;
  qrContent: string;
  amount: number;
  productName: string;
  planLabel: string;
  referenceNo: string;
  partnerReferenceNo: string;
}

const SELLER_WA = "62895378394020";
const EXPIRE_MINUTES = 15;

export default function QRISDisplay({
  qrImage,
  qrContent,
  amount,
  productName,
  planLabel,
  referenceNo,
  partnerReferenceNo,
}: QRISDisplayProps) {
  const [secondsLeft, setSecondsLeft] = useState(EXPIRE_MINUTES * 60);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const isExpired = secondsLeft <= 0;

  const waTemplate = encodeURIComponent(
    `Halo kak Kinasih! 👋\n\nSaya ingin konfirmasi pembayaran:\n\n📦 Produk: ${productName}\n📋 Paket: ${planLabel}\n💰 Total: Rp ${amount.toLocaleString("id-ID")}\n🔖 Ref: ${partnerReferenceNo}\n\nBukti bayar saya lampirkan ya kak 🙏`
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(qrContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const imageSrc = qrImage.startsWith("data:")
    ? qrImage
    : `data:image/png;base64,${qrImage}`;

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Amount */}
      <div className="text-center">
        <p className="text-gray-400 text-sm">Total Pembayaran</p>
        <p className="text-3xl font-bold text-white">
          Rp {amount.toLocaleString("id-ID")}
        </p>
        <p className="text-purple-300 text-sm mt-1">
          {productName} — {planLabel}
        </p>
      </div>

      {/* QR Code */}
      <div className="relative">
        <div
          className={`bg-white rounded-2xl p-4 shadow-2xl ${isExpired ? "opacity-30" : ""}`}
        >
          <Image
            src={imageSrc}
            alt="QRIS DANA"
            width={240}
            height={240}
            className="rounded-xl"
            unoptimized
          />
        </div>
        {isExpired && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-red-600 text-white text-sm font-bold px-4 py-2 rounded-full">
              QR Kadaluarsa
            </span>
          </div>
        )}
      </div>

      {/* Timer */}
      {!isExpired ? (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-400">Berlaku selama</span>
          <span
            className={`font-mono font-bold text-lg ${secondsLeft < 60 ? "text-red-400" : "text-green-400"}`}
          >
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </span>
        </div>
      ) : (
        <p className="text-red-400 text-sm">
          QR kadaluarsa.{" "}
          <a href="javascript:history.back()" className="underline">
            Kembali dan coba lagi
          </a>
        </p>
      )}

      {/* Instructions */}
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl px-5 py-4 text-sm text-center max-w-xs">
        <p className="text-blue-300 font-medium mb-1">Cara Bayar dengan DANA:</p>
        <ol className="text-gray-400 text-left space-y-1 list-decimal list-inside">
          <li>Buka aplikasi DANA</li>
          <li>Tap tombol <strong className="text-white">Scan</strong></li>
          <li>Arahkan ke QR code di atas</li>
          <li>Konfirmasi pembayaran di DANA</li>
        </ol>
      </div>

      {/* Copy QR Content */}
      <button
        onClick={handleCopy}
        className="text-xs text-gray-500 hover:text-gray-300 underline transition-colors"
      >
        {copied ? "✓ Disalin!" : "Salin kode QRIS manual"}
      </button>

      {/* WA Confirmation Button */}
      <a
        href={`https://wa.me/${SELLER_WA}?text=${waTemplate}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full max-w-xs"
      >
        <button className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-6 rounded-2xl transition-colors flex items-center justify-center gap-3 text-base">
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Sudah Bayar? Konfirmasi ke WhatsApp
        </button>
      </a>

      <p className="text-xs text-gray-600 text-center max-w-xs">
        Setelah scan dan bayar, tekan tombol di atas untuk kirim bukti pembayaran ke penjual via WhatsApp.
      </p>
    </div>
  );
}
