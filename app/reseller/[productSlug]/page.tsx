import type { Metadata } from "next";
import ProductPurchase from "@/components/ProductPurchase";

export const metadata: Metadata = {
  title: "Harga Reseller — Kinasih Media Store",
  robots: { index: false, follow: false },
};

export default async function ResellerProductPage({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await params;
  return <ProductPurchase slug={productSlug} tier="reseller" />;
}
