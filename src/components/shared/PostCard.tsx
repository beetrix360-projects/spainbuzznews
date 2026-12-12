import Link from "next/link";
import type { Article } from "@/data/articles";
import { CategoryBadge } from "./CategoryBadge";
import { PostMeta } from "./PostMeta";

export function PostCard({
  article,
  variant = "archive",
}: {
  article: Article;
  variant?: "archive" | "overlay" | "feature" | "mini";
}) {
  if (variant === "overlay" || variant === "mini") {
    return (
      <article className={variant === "mini" ? "mini-card short" : "mini-card tall"}>
        <Link href={`/${article.slug}`}>
          <img src={article.image} alt={article.title} loading="lazy" />
        </Link>
        <div className="overlay-content">
          <CategoryBadge slug={article.category} name={article.categoryName} color={article.categoryColor} />
          <h3>
            <Link href={`/${article.slug}`}>{article.title}</Link>
          </h3>
          <PostMeta author={article.author} date={article.date} compact />
        </div>
      </article>
    );
  }

  if (variant === "feature") {
    return (
      <article className="feature-card">
        <Link href={`/${article.slug}`}>
          <img src={article.image} alt={article.title} loading="lazy" />
        </Link>
        <div className="feature-body">
          <CategoryBadge slug={article.category} name={article.categoryName} color={article.categoryColor} />
          <h3>
            <Link href={`/${article.slug}`}>{article.title}</Link>
          </h3>
          <PostMeta author={article.author} date={article.date} compact />
        </div>
      </article>
    );
  }

  return (
    <article className="archive-card">
      <Link href={`/${article.slug}`}>
        <img src={article.image} alt={article.title} loading="lazy" />
      </Link>
      <div className="body">
        <CategoryBadge slug={article.category} name={article.categoryName} color={article.categoryColor} />
        <h3>
          <Link href={`/${article.slug}`}>{article.title}</Link>
        </h3>
        <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 8 }}>{article.excerpt}</p>
        <div style={{ marginTop: 12 }}>
          <PostMeta author={article.author} date={article.date} compact />
        </div>
      </div>
    </article>
  );
}
