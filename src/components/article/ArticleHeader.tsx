import Link from "next/link";
import type { Article } from "@/data/articles";
import { CategoryBadge } from "@/components/shared/CategoryBadge";
import { LivePostMeta } from "./LivePostMeta";
import { ShareBar } from "./ShareBar";

export function ArticleBreadcrumbs({ article }: { article: Article }) {
  return (
    <section
      className="category-hero"
      style={{ borderBottomColor: article.categoryColor }}
    >
      <div className="site-container">
        <p className="category-hero-title">{article.categoryName}</p>
        <nav className="category-breadcrumb" aria-label="Ruta de navegación">
          <Link href="/">Inicio</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${article.category}`}>{article.categoryName}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{article.title}</span>
        </nav>
      </div>
    </section>
  );
}

export function ArticleHeader({ article }: { article: Article }) {
  return (
    <header className="article-header">
      <CategoryBadge slug={article.category} name={article.categoryName} color={article.categoryColor} />
      <h1>{article.title}</h1>
      <LivePostMeta
        slug={article.slug}
        author={article.author}
        date={article.date}
        initialViews={article.views}
      />
      <ShareBar title={article.title} slug={article.slug} />
      <img className="article-hero" src={article.image} alt={article.title} />
    </header>
  );
}
