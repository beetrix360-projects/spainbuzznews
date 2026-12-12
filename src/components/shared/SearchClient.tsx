"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { articles as seedArticles, searchArticles, type Article } from "@/data/articles";
import { PostCard } from "./PostCard";

export function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Article[]>(() =>
    initialQuery.trim() ? searchArticles(initialQuery) : seedArticles.slice(0, 12),
  );

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function runSearch() {
      const trimmed = query.trim();
      try {
        const url = trimmed
          ? `/api/articles?q=${encodeURIComponent(trimmed)}`
          : "/api/articles";
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok || !active) return;
        const data = await res.json();
        if (Array.isArray(data.articles) && active) {
          setResults(trimmed ? data.articles : data.articles.slice(0, 12));
        }
      } catch {
        if (active) {
          setResults(trimmed ? searchArticles(trimmed) : seedArticles.slice(0, 12));
        }
      }
    }

    runSearch();
    return () => {
      active = false;
      controller.abort();
    };
  }, [query]);

  return (
    <section className="site-container section-space">
      <div className="section-heading">
        <h2>
          <span className="accent-bar" />
          Buscar noticias
        </h2>
      </div>
      <form
        className="newsletter-form"
        style={{ maxWidth: 720, margin: "0 0 28px" }}
        onSubmit={(event) => {
          event.preventDefault();
          router.replace(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search");
        }}
      >
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Escribe una palabra o un tema"
          aria-label="Buscar noticias"
        />
        <button type="submit">Buscar</button>
      </form>
      <p style={{ color: "var(--text-muted)", marginBottom: 18 }}>
        {query.trim() ? `${results.length} resultados para “${query}”` : "Noticias destacadas para ti"}
      </p>
      {results.length > 0 ? (
        <div className="archive-grid">
          {results.map((article) => (
            <PostCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p>No encontramos noticias con esa búsqueda. Prueba con otra palabra.</p>
      )}
      <div style={{ marginTop: 24 }}>
        <Link href="/" style={{ color: "var(--accent-primary)" }}>
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
