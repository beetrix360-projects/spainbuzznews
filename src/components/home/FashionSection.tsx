"use client";

import Link from "next/link";
import { useState } from "react";
import { imageAspectRatio, type Article } from "@/data/articles";

export type SplitSlide = {
  lead: Article;
  items: Article[];
};

type CarouselVariant = "news" | "fashion" | "category" | "trending" | "world";

function getCarouselVariant(): CarouselVariant {
  return "fashion";
}

function MobileCarouselPost({
  article,
  badgeText,
  badgeColor,
  imageClassName = "w-full h-[195px]",
}: {
  article: Article;
  badgeText?: string;
  badgeColor?: string;
  imageClassName?: string;
}) {
  const categorySlug = (article.category ?? badgeText ?? "").toLowerCase();

  return (
    <article className="flex flex-col w-full min-w-0 group">
      <div className={`relative ${imageClassName} overflow-hidden bg-[#181818]`}>
        <Link href={`/${article.slug}`} className="block w-full h-full">
          <img
            src={article.image}
            alt={article.title}
            style={{ aspectRatio: imageAspectRatio(article.image) }}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        {badgeText && (
          <Link
            href={`/category/${categorySlug}`}
            style={{ backgroundColor: badgeColor ?? "#009eed" }}
            className="absolute top-3 right-3 z-10 !text-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs"
          >
            {badgeText}
          </Link>
        )}
      </div>

      <h3
        style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
        className="!not-italic !font-semibold !text-[18px] !leading-[25px] !text-[#FFFFFF] !mt-3 !mb-0"
      >
        <Link
          href={`/${article.slug}`}
          className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
        >
          {article.title}
        </Link>
      </h3>

      <div className="mt-1.5 flex items-center gap-4 text-[12px] text-[#a3a3a3]">
        <span>{article.date}</span>
        <span>{article.author}</span>
      </div>
    </article>
  );
}

export function FashionSection({ slides }: { slides: SplitSlide[] }) {
  const title = "Moda y estilo de vida";
  const variant: CarouselVariant = getCarouselVariant();

  const [active, setActive] = useState(0);

  if (!slides.length) {
    return null;
  }

  const move = (delta: number) => {
    setActive((current) => (current + delta + slides.length) % slides.length);
  };

  const currentSlide = slides[active] ?? slides[0];
  const leadBadgeText = currentSlide.lead.categoryName ?? currentSlide.lead.category;
  const leadBadgeColor =
    currentSlide.lead.categoryColor ?? (variant === "fashion" ? "#e20346" : "#009eed");

  return (
    <div className="w-full min-w-0">
      <div className="flex items-center justify-between mb-[37px]">
        <div className="relative inline-block" style={{ zIndex: 1 }}>
          <h2
            style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
            className="!not-italic !font-bold !text-[18px] !leading-[21.6px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
          >
            {title}
          </h2>
          <span
            aria-hidden="true"
            className="absolute left-[3px] bottom-[2px] h-[6px] w-[54px] bg-[#009eed] opacity-50"
            style={{ zIndex: -1 }}
          />
        </div>

        {variant !== "category" && (
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label={`Controles de ${title}`}
          >
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Anterior"
              className="w-5 h-5 flex items-center justify-center rounded-[3px] border border-[#dddddd] bg-white !text-[#222222] text-[12px] font-bold leading-none hover:!text-[#009eed] transition-colors cursor-pointer select-none"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Siguiente"
              className="w-5 h-5 flex items-center justify-center rounded-[3px] border border-[#dddddd] bg-white !text-[#222222] text-[12px] font-bold leading-none hover:!text-[#009eed] transition-colors cursor-pointer select-none"
            >
              ›
            </button>
          </div>
        )}
      </div>

      {/* MOBILE VIEW: Every carousel post in 1 row -> Image, Title, Date and admin */}
      <div
        className={`flex w-full flex-col gap-6 ${
          variant === "world" ? "min-[992px]:hidden" : "md:hidden"
        }`}
      >
        <MobileCarouselPost
          article={currentSlide.lead}
          badgeText={leadBadgeText}
          badgeColor={leadBadgeColor}
          imageClassName="w-full h-[205px]"
        />
        {currentSlide.items.map((article, itemIndex) => {
          const itemBadgeText = article.categoryName ?? article.category;
          const itemBadgeColor = article.categoryColor ?? "#009eed";
          return (
            <MobileCarouselPost
              key={`${article.slug}-mobile-${active}-${itemIndex}`}
              article={article}
              badgeText={variant === "trending" ? itemBadgeText : undefined}
              badgeColor={itemBadgeColor}
              imageClassName="w-full h-[195px]"
            />
          );
        })}
      </div>

      {/* DESKTOP & TABLET VIEW: Untouched layouts */}
      <div
        className={`w-full ${
          variant === "world" ? "hidden min-[992px]:block" : "hidden md:block"
        }`}
      >




        {variant === "fashion" && (
          <div className="grid grid-cols-[48.1%_1fr] gap-5 items-start">
            <article className="relative aspect-[550/650] overflow-hidden bg-[#141414] group">
              <Link
                href={`/${currentSlide.lead.slug}`}
                className="absolute inset-0 block overflow-hidden"
              >
                <img
                  src={currentSlide.lead.image}
                  alt={currentSlide.lead.title}
                  className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:grayscale"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </Link>

              {leadBadgeText && (
                <Link
                  href={`/category/${(currentSlide.lead.category ?? leadBadgeText).toLowerCase()}`}
                  style={{ backgroundColor: leadBadgeColor }}
                  className="absolute top-[13px] right-[15px] z-10 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-[3px] rounded-[3px]"
                >
                  {leadBadgeText}
                </Link>
              )}

              <div className="absolute inset-x-0 bottom-0 z-10 px-5 pt-[15px] pb-[25px]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] leading-[25.2px] text-[#f9f9f9]">
                  <span>{currentSlide.lead.date}</span>
                  <span>{currentSlide.lead.author}</span>
                </div>

                <h3
                  style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                  className="!not-italic !font-semibold !text-[22px] !leading-[32px] !text-[#FFFFFF] !mt-1 !mb-[13px] line-clamp-3"
                >
                  <Link
                    href={`/${currentSlide.lead.slug}`}
                    className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                  >
                    {currentSlide.lead.title}
                  </Link>
                </h3>
              </div>
            </article>

            <div className="-mr-[10px] flex flex-col gap-5">
              {currentSlide.items.map((article, itemIndex) => (
                <article
                  key={`${article.slug}-${active}-${itemIndex}`}
                  className="grid grid-cols-[148px_1fr] items-center gap-5 px-[10px] group min-w-0"
                >
                  <Link
                    href={`/${article.slug}`}
                    className="block w-full aspect-[3/2] overflow-hidden rounded-[3px] bg-[#181818]"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:grayscale"
                    />
                  </Link>

                  <div className="min-w-0">
                    <h4
                      style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                      className="!not-italic !font-semibold !text-[18px] !leading-[28px] !text-[#FFFFFF] !mt-1 !mb-1 line-clamp-3"
                    >
                      <Link
                        href={`/${article.slug}`}
                        className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h4>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] leading-[25.2px] text-[#cccccc]">
                      <span>{article.date}</span>
                      <span>{article.author}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}