import { ShopStorefront } from "@/components/shops/shop-storefront";

const shopSlugs = ["1", "2", "3", "4", "5"];

export function generateStaticParams() {
  return shopSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ShopStorefront slug={slug} />;
}
