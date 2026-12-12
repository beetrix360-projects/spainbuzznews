"use client";

import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/data/articles";

export function CategoryCarousel({ articles }: { articles: Article[] }) {
  const [active, setActive] = useState(0);

  if (articles.length === 0) return null;

  const current = articles[active] ?? articles[0];
  const move = (delta: number) => {
    setActive((index) => (index + delta + articles.length) % articles.length);
  };

  return (
    <section className="category-carousel" aria-label="Artículos destacados de la categoría">
      <article className="category-carousel-slide" key={current.slug}>
        <Link href={`/${current.slug}`} className="category-carousel-media">
          <img src={current.image} alt={current.title} />
          <span className="category-carousel-shade" aria-hidden="true" />
          <div className="category-carousel-overlay">
            <div className="category-carousel-meta">
              <span>
                <i className="fa fa-user-o" aria-hidden="true" />
                {current.author}
              </span>
              <span>
                <i className="fa fa-calendar-days" aria-hidden="true" />
                {current.date}
              </span>
            </div>
            <h2>{current.title}</h2>
          </div>
        </Link>
      </article>

      <button
        type="button"
        className="category-carousel-arrow category-carousel-prev"
        onClick={() => move(-1)}
        aria-label="Artículo destacado anterior"
      >
        <span aria-hidden="true">&#8249;</span>
      </button>
      <button
        type="button"
        className="category-carousel-arrow category-carousel-next"
        onClick={() => move(1)}
        aria-label="Artículo destacado siguiente"
      >
        <span aria-hidden="true">&#8250;</span>
      </button>

      <div className="category-carousel-dots" role="group" aria-label="Seleccionar artículo destacado">
        {articles.map((article, index) => (
          <button
            type="button"
            key={article.slug}
            className={index === active ? "active" : ""}
            onClick={() => setActive(index)}
            aria-label={`Ver artículo ${index + 1}: ${article.title}`}
            aria-current={index === active}
          />
        ))}
      </div>
    </section>
  );
}
