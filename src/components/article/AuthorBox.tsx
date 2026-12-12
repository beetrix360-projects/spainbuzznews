import Link from "next/link";
import type { Article } from "@/data/articles";
import { getAuthor } from "@/data/authors";

export function AuthorBox({ article }: { article: Article }) {
  const author = getAuthor(article.author);
  return (
    <section className="author-block" aria-label="Sobre el autor">
      <img src={author.avatar} alt={author.name} />
      <div>
        <span style={{ fontSize: 12, color: "var(--accent-primary)" }}>{author.role}</span>
        <h3>{author.name}</h3>
        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>{author.bio}</p>
        <Link href={`/author/${author.slug}`} style={{ color: "var(--accent-primary)", fontWeight: 600, fontSize: 13 }}>
          Ver todas sus noticias
        </Link>
        <div className="social-row">
          {author.social.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
              {item.label.charAt(0)}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
