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
  return "trending";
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

export function TrendingSection({ slides }: { slides: SplitSlide[] }) {
  const title = "Tendencias";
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


        {variant === "trending" && (
          <div className="grid grid-cols-12 gap-6 items-start w-full">
            <article className="col-span-6 flex flex-col min-w-0 group">
              <div className="relative w-full aspect-[760/475] overflow-hidden bg-[#181818]">
                <Link href={`/${currentSlide.lead.slug}`} className="block w-full h-full">
                  <img
                    src={currentSlide.lead.image}
                    alt={currentSlide.lead.title}
                    style={{ aspectRatio: imageAspectRatio(currentSlide.lead.image) }}
                    className="w-full h-full object-cover transition-all duration-300 group-hover:grayscale group-hover:scale-105"
                  />
                </Link>
                {leadBadgeText && (
                  <Link
                    href={`/category/${(currentSlide.lead.category ?? leadBadgeText).toLowerCase()}`}
                    style={{ backgroundColor: leadBadgeColor }}
                    className="absolute top-3 right-3 z-10 !text-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs"
                  >
                    {leadBadgeText}
                  </Link>
                )}
              </div>

              <div className="mt-4 flex items-center gap-3 text-[14px] text-[#cccccc]">
                <span className="inline-flex items-center gap-1.5">
                  <i className="fa fa-calendar-check-o" aria-hidden="true" />
                  {currentSlide.lead.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="fa fa-user-o" aria-hidden="true" />
                  {currentSlide.lead.author}
                </span>
              </div>

              <h3
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="!not-italic !font-semibold !text-[22px] !leading-[32px] !text-[#FFFFFF] !mt-1.5 !mb-0 line-clamp-2"
              >
                <Link
                  href={`/${currentSlide.lead.slug}`}
                  className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                >
                  {currentSlide.lead.title}
                </Link>
              </h3>

              {currentSlide.lead.excerpt && (
                <p
                  style={{ fontFamily: 'Roboto, "Roboto Local", Arial, sans-serif' }}
                  className="!not-italic !font-normal !text-[14px] !leading-[23px] !text-[#cccccc] !mt-2.5 !mb-0 line-clamp-3"
                >
                  {currentSlide.lead.excerpt}
                </p>
              )}
            </article>

            <div className="col-span-6 grid grid-cols-2 gap-x-4 gap-y-[19px] min-w-0">
              {currentSlide.items.slice(0, 4).map((article, itemIndex) => (
                <article
                  key={`${article.slug}-${active}-${itemIndex}`}
                  className="flex flex-col min-w-0 group/card"
                >
                  <Link
                    href={`/${article.slug}`}
                    className="block w-full aspect-[720/570] overflow-hidden bg-[#181818]"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-all duration-300 group-hover/card:grayscale group-hover/card:scale-105"
                    />
                  </Link>

                  <h4
                    style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                    className="!not-italic !font-semibold !text-[18px] !leading-[28px] !text-[#FFFFFF] !mt-2.5 !mb-0 line-clamp-2"
                  >
                    <Link
                      href={`/${article.slug}`}
                      className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h4>
                </article>
              ))}
            </div>
          </div>
        )}


      </div>
    </div>
  );
}