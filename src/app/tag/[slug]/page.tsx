import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesForTag } from "@/lib/queries";
import { PostCard } from "@/components/shared/PostCard";

export const instant = false;

const tagLabels: Record<string, string> = {
  book: "Libro",
  libro: "Libro",
  actualidad: "Actualidad",
};

export function generateStaticParams() {
  return Object.keys(tagLabels).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${tagLabels[slug] ?? "Etiqueta"} | SpainBuzzToday` };
}

export default async function TagPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const label = tagLabels[slug];
  if (!label) notFound();
  const tag = slug === "book" ? "libro" : slug;
  const items = await getArticlesForTag(tag);

  return (
    <>
      <div className="breadcrumbs">
        <div className="site-container">
          <Link href="/">Inicio</Link> / Etiqueta: {label}
        </div>
      </div>
      <section className="site-container section-space">
        <div className="section-heading">
          <h2>
            <span className="accent-bar" />
            {label}
          </h2>
        </div>
        {items.length > 0 ? (
          <div className="archive-grid">
            {items.map((article) => (
              <PostCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p>No hay noticias con esta etiqueta.</p>
        )}
      </section>
    </>
  );
}
