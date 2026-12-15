import ProductPurchase from "@/components/ProductPurchase";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await params;
  return <ProductPurchase slug={productSlug} />;
}
