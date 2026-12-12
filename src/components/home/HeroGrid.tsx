"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { imageAspectRatio, type Article } from "@/data/articles";

export function HeroGrid({ slides, mini }: { slides: Article[]; mini: Article[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const move = (delta: number) => {
    if (!slides.length) return;
    setActive((current) => (current + delta + slides.length) % slides.length);
  };

  const currentSlide = slides[active] ?? slides[0];
  const leadBadgeText = currentSlide?.categoryName ?? currentSlide?.category;
  const leadBadgeColor = currentSlide?.categoryColor ?? "#00b3eb";

  return (
    <div className="w-full min-w-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-[1300px]:grid-cols-[573px_1fr] gap-[30px] items-start lg:items-stretch">
        {/* Left Main Hero Carousel: Full color default, Black & White + Arrows on Hover */}
        {currentSlide && (
          <div
            className="relative overflow-hidden rounded-[10px] bg-[#141414] aspect-[690/579] group"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <Link
              href={`/${currentSlide.slug}`}
              className="block relative w-full h-full overflow-hidden"
            >
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                style={{ aspectRatio: imageAspectRatio(currentSlide.image) }}
                className="w-full h-full object-cover transition-all duration-300 group-hover:grayscale group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                aria-hidden="true"
              />
            </Link>

            {leadBadgeText && (
              <Link
                href={`/category/${(currentSlide.category ?? leadBadgeText).toLowerCase()}`}
                style={{ backgroundColor: leadBadgeColor }}
                className="absolute top-3.5 right-3.5 z-10 !text-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[2px]"
              >
                {leadBadgeText}
              </Link>
            )}

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Noticia anterior"
                  className="opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto absolute left-0 top-1/2 -translate-y-1/2 z-20 w-8 h-9 flex items-center justify-center bg-[#009eed] hover:bg-[#0086c9] !text-[#FFFFFF] text-[18px] font-bold leading-none border-0 transition-opacity duration-300 cursor-pointer select-none"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Noticia siguiente"
                  className="opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto absolute right-0 top-1/2 -translate-y-1/2 z-20 w-8 h-9 flex items-center justify-center bg-[#009eed] hover:bg-[#0086c9] !text-[#FFFFFF] text-[18px] font-bold leading-none border-0 transition-opacity duration-300 cursor-pointer select-none"
                >
                  ›
                </button>
              </>
            )}

            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
              <div className="flex items-center gap-3 text-[12px] text-[#e5e7eb] mb-2">
                <span>{currentSlide.date}</span>
                <span>{currentSlide.author}</span>
              </div>

              <h1
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="!not-italic !font-bold !text-[24px] sm:!text-[30px] !leading-[32px] sm:!leading-[38px] !text-[#FFFFFF] !m-0 line-clamp-2"
              >
                <Link
                  href={`/${currentSlide.slug}`}
                  className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                >
                  {currentSlide.title}
                </Link>
              </h1>
            </div>
          </div>
        )}

        {/* Right 2x3 Mini Grid: Black & White on Individual Card Hover */}
        <div className="min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-[15px] lg:h-full lg:grid-rows-3">
          {mini.slice(0, 6).map((article, index) => {
            const badgeText = article.categoryName ?? article.category;
            const badgeColor = article.categoryColor ?? "#009eed";

            return (
              <article
                key={`${article.slug}-grid-${index}`}
                className="relative overflow-hidden rounded-[10px] bg-[#141414] aspect-[760/395] lg:aspect-auto lg:h-full group/mini"
              >
                <Link
                  href={`/${article.slug}`}
                  className="block relative w-full h-full overflow-hidden"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    style={{ aspectRatio: imageAspectRatio(article.image) }}
                    className="w-full h-full object-cover transition-all duration-300 group-hover/mini:grayscale group-hover/mini:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                    aria-hidden="true"
                  />
                </Link>

                {badgeText && (
                  <Link
                    href={`/category/${(article.category ?? badgeText).toLowerCase()}`}
                    style={{ backgroundColor: badgeColor }}
                    className="absolute top-2.5 right-2.5 z-10 !text-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[2px]"
                  >
                    {badgeText}
                  </Link>
                )}

                <div className="absolute inset-x-0 bottom-0 z-10 p-3.5">
                  <h2
                    style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                    className="!not-italic !font-semibold !text-[16px] sm:!text-[17px] !leading-[22px] !text-[#FFFFFF] !m-0 line-clamp-2"
                  >
                    <Link
                      href={`/${article.slug}`}
                      className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}