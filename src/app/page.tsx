import { HomePage } from "@/components/home/HomePage";
import { getAllArticles, getAllCategories } from "@/lib/queries";

export const instant = false;

export default async function Page() {
  const [articles, categories] = await Promise.all([
    getAllArticles(),
    getAllCategories(),
  ]);

  return <HomePage initialArticles={articles} initialCategories={categories} />;
}
