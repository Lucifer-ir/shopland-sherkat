import { CategoryArchive } from "@/components/category/category-archive";

const categorySlugs = ["digital", "audio-visual", "mobile", "laptops", "gaming", "fashion", "home", "beauty", "sports", "supermarket"];

export function generateStaticParams() {
  return categorySlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CategoryArchive slug={slug} />;
}
