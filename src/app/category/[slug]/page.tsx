import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { categories } from "@/data/categories";
import { getArticlesForCategory, getCategoryBySlug } from "@/lib/queries";
import { CategoryView } from "@/components/category/CategoryView";

export const instant = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  return {
    title: category ? `${category.name} | SpainBuzzToday` : "Categoría | SpainBuzzToday",
    description: category?.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "music") redirect("/category/showbiz");

  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const items = await getArticlesForCategory(slug);
  return <CategoryView category={category} articles={items} />;
}
