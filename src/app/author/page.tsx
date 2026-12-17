import Link from "next/link";
import { authors } from "@/data/authors";
import { getArticlesByAuthor } from "@/data/articles";

export const metadata = { title: "Autores | SpainBuzzToday", description: "Conoce a las personas que escriben en SpainBuzzToday." };

export default function AuthorsPage() {
  return (
    <>
      <div className="breadcrumbs">
        <div className="site-container">
          <Link href="/">Inicio</Link> / Autores
        </div>
      </div>
      <section className="site-container section-space">
        <div className="section-heading">
          <h2>
            <span className="accent-bar" />
            Nuestros autores
          </h2>
        </div>
        <div className="archive-grid">
          {authors.map((author) => (
            <article className="archive-card" key={author.slug}>
              <img src={author.avatar} alt={author.name} style={{ height: 260, objectFit: "cover" }} />
              <div className="body">
                <span style={{ fontSize: 12, color: "var(--accent-primary)" }}>{author.role}</span>
                <h3>
                  <Link href={`/author/${author.slug}`}>{author.name}</Link>
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: 13 }}>{author.bio}</p>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  {getArticlesByAuthor(author.slug).length} noticias publicadas
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
