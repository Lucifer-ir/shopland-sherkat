import { ProductDetail } from "@/components/product/product-detail";

const productSlugs = [
  "daewoo-smart-tv",
  "apple-adapter",
  "playstation-5-pro",
  "lenovo-ideapad-gaming",
];

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetail slug={slug} />;
}
