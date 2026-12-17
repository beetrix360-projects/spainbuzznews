import Link from "next/link";
import { getAllArticles, getPopularArticlesFromDB } from "@/lib/queries";
import { PostCard } from "@/components/shared/PostCard";
import { PopularWidget, CategoriesWidget } from "@/components/home/SidebarWidgets";
import { Pagination } from "@/components/shared/Pagination";

export const instant = false;

export const metadata = {
  title: "Blog | SpainBuzzToday",
  description: "Todas las noticias y reportajes publicados en SpainBuzzToday.",
};

export default async function BlogPage() {
  const [articles, popular] = await Promise.all([
    getAllArticles(),
    getPopularArticlesFromDB(6),
  ]);

  return (
    <>
      <div className="breadcrumbs">
        <div className="site-container">
          <Link href="/">Inicio</Link> / Blog
        </div>
      </div>
      <section className="site-container section-space">
        <div className="section-heading">
          <h2>
            <span className="accent-bar" />
            Todas las noticias
          </h2>
        </div>
        <div className="article-layout">
          <div>
            <div className="archive-grid">
              {articles.slice(0, 24).map((article) => (
                <PostCard key={article.slug} article={article} />
              ))}
            </div>
            <Pagination basePath="/blog" total={4} />
          </div>
          <aside>
            <PopularWidget articles={popular} />
            <CategoriesWidget />
          </aside>
        </div>
      </section>
    </>
  );
}
