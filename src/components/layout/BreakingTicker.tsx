import Link from "next/link";
import type { Article } from "@/data/articles";

export function BreakingTicker({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <div className="breaking-top">
      <div className="full-breaking breaking-news">
        <div className="news-title">
          <div className="brack-news" style={{ padding: "12px 0", color: "#ffffff" }}>Últimas noticias:</div>
        </div>
        <div id="breakingnews" className="breakingnews-carousel" aria-live="polite">
          {articles.map((article) => (
            <div className="ticker-item" key={article.slug}>
              <Link href={`/${article.slug}`} style={{ color: "#ffffff" }}>{article.title}</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
