import Link from "next/link";
import { articles } from "@/data/articles";

export function GalleryView({ variant }: { variant: 1 | 2 | 3 }) {
  const items = articles.slice(variant * 3, variant * 3 + 12);
  return (
    <>
      <div className="breadcrumbs">
        <div className="site-container">
          <Link href="/">Inicio</Link> / <Link href="/about">Páginas</Link> / Galería {variant}
        </div>
      </div>
      <section className="site-container section-space">
        <div className="section-heading">
          <h2>
            <span className="accent-bar" />
            Galería {variant}
          </h2>
        </div>
        <div className={`gallery-grid ${variant === 2 ? "two" : variant === 3 ? "three" : ""}`}>
          {items.map((article) => (
            <Link href={`/${article.slug}`} key={article.slug}>
              <img src={article.image} alt={article.title} loading="lazy" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
