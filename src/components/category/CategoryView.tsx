import Link from "next/link";
import { Fragment } from "react";
import type { Article } from "@/data/articles";
import type { Category } from "@/data/categories";
import { ArticleSidebar } from "@/components/article/ArticleSidebar";
import { CategoryBadge } from "@/components/shared/CategoryBadge";
import { HomeNewsletterSection } from "@/components/home/HomeNewsletterSection";
import { CategoryCarousel } from "./CategoryCarousel";
import { LiveAdSlot } from "@/components/shared/LiveAdSlot";

export function CategoryView({ category, articles }: { category: Category; articles: Article[] }) {
  const slides = articles;
  const posts = articles;

  return (
    <>
      <section className="category-hero" style={{ borderBottomColor: category.color }}>
        <div className="site-container">
          <h1 className="category-hero-title">{category.name}</h1>
          <nav className="category-breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{category.name}</span>
          </nav>
        </div>
      </section>

      <section className="site-container category-template">
        <div className="category-layout">
          <div className="category-main">
            <CategoryCarousel articles={slides} />

            {posts.length > 0 ? (
              <div className="category-post-list">
                {posts.map((article, index) => (
                  <Fragment key={article.slug}>
                    <article className="category-post-card">
                      <Link href={`/${article.slug}`} className="category-post-image">
                        <img src={article.image} alt={article.title} loading="lazy" />
                      </Link>
                      <div className="category-post-body">
                        <CategoryBadge
                          slug={article.category}
                          name={article.categoryName}
                          color={article.categoryColor}
                        />
                        <h2>
                          <Link href={`/${article.slug}`}>{article.title}</Link>
                        </h2>
                        <div className="category-post-meta">
                          <span>
                            <i className="fa fa-user-o" aria-hidden="true" />
                            {article.author}
                          </span>
                          <span>
                            <i className="fa fa-calendar-days" aria-hidden="true" />
                            {article.date}
                          </span>
                        </div>
                        <p className="category-post-excerpt">{article.excerpt}</p>
                        <Link href={`/${article.slug}`} className="category-readmore">
                          Continuar leyendo
                          <i className="fa fa-arrow-right" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                    {index === 1 && (
                      <LiveAdSlot
                        pageType="category"
                        position="in-feed-1"
                        className="my-4 flex flex-col items-center"
                      />
                    )}
                  </Fragment>
                ))}
              </div>
            ) : (
              <p className="category-empty">No hay noticias publicadas en esta categoría todavía.</p>
            )}
          </div>

          <aside className="article-sidebar category-sidebar" aria-label="Barra lateral">
            <ArticleSidebar pageType="category" />
          </aside>
        </div>
      </section>

      <LiveAdSlot
        pageType="category"
        position="bottom-leaderboard"
        className="site-container mx-auto flex flex-col items-center !py-8"
      />

      <HomeNewsletterSection />
    </>
  );
}
