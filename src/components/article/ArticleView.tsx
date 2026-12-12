import Link from "next/link";
import type { Article } from "@/data/articles";
import { articles, getRelatedArticles } from "@/data/articles";
import { ArticleBreadcrumbs, ArticleHeader } from "./ArticleHeader";
import { ArticleBody } from "./ArticleBody";
import { AuthorBox } from "./AuthorBox";
import { RelatedPosts } from "./RelatedPosts";
import { CommentsSection } from "./CommentsSection";
import { ArticleSidebar } from "./ArticleSidebar";
import { HomeNewsletterSection } from "@/components/home/HomeNewsletterSection";

export function ArticleView({
  article,
  relatedArticles,
  previousArticle,
  nextArticle,
}: {
  article: Article;
  relatedArticles?: Article[];
  previousArticle?: Article;
  nextArticle?: Article;
}) {
  const position = articles.findIndex((item) => item.slug === article.slug);
  const previous =
    previousArticle ?? (position > 0 ? articles[position - 1] : articles[articles.length - 1]);
  const next =
    nextArticle ?? (position < articles.length - 1 ? articles[position + 1] : articles[0]);
  const related = relatedArticles ?? getRelatedArticles(article);

  return (
    <article className="single">
      <ArticleBreadcrumbs article={article} />
      <div className="site-container article-layout article-page-layout">
        <aside className="article-sidebar" aria-label="Barra lateral">
          <ArticleSidebar />
        </aside>
        <div className="article-main">
          <ArticleHeader article={article} />
          <ArticleBody blocks={article.body} />
          <hr className="article-divider" />
          <div className="post-nav">
            <Link href={`/${previous.slug}`} className="post-nav-link post-nav-prev">
              <span className="post-nav-label">
                <i className="fa fa-chevron-left" aria-hidden="true" /> Anterior
              </span>
              <span className="post-nav-title">{previous.title}</span>
            </Link>
            <Link href={`/${next.slug}`} className="post-nav-link post-nav-next">
              <span className="post-nav-label">
                Siguiente <i className="fa fa-chevron-right" aria-hidden="true" />
              </span>
              <span className="post-nav-title">{next.title}</span>
            </Link>
          </div>
          <AuthorBox article={article} />
          <RelatedPosts articles={related} />
          <CommentsSection title={article.title} initialCount={article.comments} />
        </div>
      </div>
      <HomeNewsletterSection />
    </article>
  );
}
