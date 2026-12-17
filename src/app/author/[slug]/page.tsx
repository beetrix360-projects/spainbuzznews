import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { authors, getAuthor } from "@/data/authors";
import { getArticlesForAuthor, getPopularArticlesFromDB } from "@/lib/queries";
import { PostCard } from "@/components/shared/PostCard";
import { PopularWidget, CategoriesWidget } from "@/components/home/SidebarWidgets";

export const instant = false;

export function generateStaticParams() {
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${getAuthor(slug).name} | SpainBuzzToday`, description: getAuthor(slug).bio };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const author = authors.find((item) => item.slug === slug);
  if (!author) notFound();
  const [items, popular] = await Promise.all([
    getArticlesForAuthor(slug),
    getPopularArticlesFromDB(6),
  ]);

  return (
    <>
      <div className="breadcrumbs">
        <div className="site-container">
          <Link href="/">Inicio</Link> / <Link href="/author">Autores</Link> / {author.name}
        </div>
      </div>
      <section className="site-container section-space">
        <div className="author-block" style={{ maxWidth: 720 }}>
          <img src={author.avatar} alt={author.name} />
          <div>
            <span style={{ fontSize: 12, color: "var(--accent-primary)" }}>{author.role}</span>
            <h2>{author.name}</h2>
            <p style={{ color: "var(--text-muted)" }}>{author.bio}</p>
          </div>
        </div>
        <div className="article-layout">
          <div className="archive-grid">
            {items.map((article) => (
              <PostCard key={article.slug} article={article} />
            ))}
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
