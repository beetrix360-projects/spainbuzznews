import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticlesFromDB,
} from "@/lib/queries";
import { ArticleView } from "@/components/article/ArticleView";

export const instant = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  return {
    title: article ? `${article.title} | SpainBuzzToday` : "Noticia no encontrada | SpainBuzzToday",
    description: article?.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const [allArticles, relatedArticles] = await Promise.all([
    getAllArticles(),
    getRelatedArticlesFromDB(article, 3),
  ]);

  const position = allArticles.findIndex((item) => item.slug === article.slug);
  const previousArticle =
    allArticles.length > 0
      ? position > 0
        ? allArticles[position - 1]
        : allArticles[allArticles.length - 1]
      : undefined;
  const nextArticle =
    allArticles.length > 0
      ? position >= 0 && position < allArticles.length - 1
        ? allArticles[position + 1]
        : allArticles[0]
      : undefined;

  return (
    <ArticleView
      article={article}
      relatedArticles={relatedArticles}
      previousArticle={previousArticle}
      nextArticle={nextArticle}
    />
  );
}
