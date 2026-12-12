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
  return "category";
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

export function PoliticsSection({ slides }: { slides: SplitSlide[] }) {
  const title = "Política";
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

        {variant === "category" && (
          <div className="flex flex-col">
            <article className="group relative overflow-hidden rounded-[3px]">
              <Link href={`/${currentSlide.lead.slug}`} className="block">
                <img
                  src={currentSlide.lead.image}
                  alt={currentSlide.lead.title}
                  style={{ aspectRatio: imageAspectRatio(currentSlide.lead.image) }}
                  className="block h-auto w-full rounded-[3px] object-cover transition-all duration-500 group-hover:opacity-80 group-hover:grayscale"
                />
              </Link>

              {leadBadgeText && (
                <Link
                  href={`/category/${(currentSlide.lead.category ?? leadBadgeText).toLowerCase()}`}
                  style={{ backgroundColor: leadBadgeColor }}
                  className="absolute right-[15px] top-[13px] z-[100] inline-block rounded-[3px] px-[10px] py-[3px] text-[12px] uppercase leading-[21.6px] !text-[#FFFFFF]"
                >
                  {leadBadgeText}
                </Link>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent to-black/80 px-[20px] pb-[25px] pt-[15px]">
                <div className="pointer-events-auto text-[14px] leading-[25.2px] text-[#CCCCCC]">
                  <span className="mr-[8px]">{currentSlide.lead.date}</span>
                  <span>{currentSlide.lead.author}</span>
                </div>

                <h3
                  style={{
                    fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                    fontSize: "22px",
                    lineHeight: "32px",
                    fontWeight: 600,
                  }}
                  className="pointer-events-auto !m-0 mb-[13px] mt-[4px] line-clamp-2"
                >
                  <Link
                    href={`/${currentSlide.lead.slug}`}
                    className="!text-[#FFFFFF] transition-colors hover:!text-[#009eed]"
                  >
                    {currentSlide.lead.title}
                  </Link>
                </h3>
              </div>
            </article>

            <div className="flex flex-col">
              {currentSlide.items.slice(0, 3).map((article, itemIndex) => (
                <div
                  key={`${article.slug}-${active}-${itemIndex}`}
                  className={`-mx-[10px] flex items-center ${
                    itemIndex === 0 ? "mt-[30px]" : "mt-[20px]"
                  }`}
                >
                  <div className="w-[41.667%] shrink-0 px-[10px]">
                    <Link
                      href={`/${article.slug}`}
                      className="group block aspect-[3/2] overflow-hidden rounded-[3px] bg-[#181818]"
                    >
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover transition-all duration-500 group-hover:opacity-80 group-hover:grayscale"
                      />
                    </Link>
                  </div>

                  <div className="w-[58.333%] min-w-0 px-[10px]">
                    <h4
                      style={{
                        fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                        fontSize: "18px",
                        lineHeight: "28px",
                        fontWeight: 600,
                      }}
                      className="!m-0 mb-[4px] mt-[4px] line-clamp-2"
                    >
                      <Link
                        href={`/${article.slug}`}
                        className="!text-[#FFFFFF] transition-colors hover:!text-[#009eed]"
                      >
                        {article.title}
                      </Link>
                    </h4>

                    <div className="text-[14px] leading-[25.2px] text-[#CCCCCC]">
                      <span className="mr-[8px]">{article.date}</span>
                      <span>{article.author}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}



      </div>
    </div>
  );
}