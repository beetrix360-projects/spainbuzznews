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
  return "world";
}

export function WorldSection({ slides }: { slides: SplitSlide[] }) {
  const title = "Noticias del mundo";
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
    <div className="w-full min-w-0 min-[992px]:flex min-[992px]:h-full min-[992px]:flex-col">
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

      <div className="w-full min-[992px]:hidden">
        <article className="mb-[15px]">
          <div className="group relative overflow-hidden rounded-[3px]">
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
          </div>

          <div className="pb-[22px] pt-[20px]">
            <div className="text-[14px] leading-[27px] text-[#CCCCCC]">
              <span className="mr-[12px]">
                <i className="fa fa-calendar-check-o mr-[5px]" aria-hidden="true" />
                {currentSlide.lead.date}
              </span>
              <span>
                <i className="fa fa-user-o mr-[5px]" aria-hidden="true" />
                {currentSlide.lead.author}
              </span>
            </div>

            <h3
              style={{
                fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                fontSize: "22px",
                lineHeight: "32px",
                fontWeight: 600,
                margin: "4px 0 13px",
              }}
              className="line-clamp-2"
            >
              <Link
                href={`/${currentSlide.lead.slug}`}
                className="!text-[#FFFFFF] transition-colors hover:!text-[#009eed]"
              >
                {currentSlide.lead.title}
              </Link>
            </h3>

            {currentSlide.lead.excerpt && (
              <p className="!m-0 line-clamp-3 text-[15px] font-normal leading-[27px] !text-[#FFFFFF]">
                {currentSlide.lead.excerpt}
              </p>
            )}

            <div className="mt-[20px]">
              <Link
                href={`/${currentSlide.lead.slug}`}
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="inline-block rounded-[3px] bg-[#009eed] px-[18px] py-[6px] text-[13px] font-semibold uppercase leading-[23.4px] !text-[#FFFFFF] transition-colors hover:bg-[#1f2024]"
              >
                Leer más
              </Link>
            </div>
          </div>
        </article>

        <div className="flex flex-col">
          {currentSlide.items.slice(0, 4).map((article, itemIndex) => (
            <article key={`${article.slug}-${active}-${itemIndex}`} className="mb-[19px]">
              <Link
                href={`/${article.slug}`}
                className="group block overflow-hidden rounded-[3px] bg-[#181818]"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  style={{ aspectRatio: "720 / 570" }}
                  className="block h-auto w-full object-cover transition-all duration-500 group-hover:opacity-80 group-hover:grayscale"
                />
              </Link>

              <div className="mt-[10px]">
                <div className="text-[14px] leading-[27px] text-[#CCCCCC]">
                  <span className="mr-[12px]">
                    <i className="fa fa-calendar-check-o mr-[5px]" aria-hidden="true" />
                    {article.date}
                  </span>
                  <span>
                    <i className="fa fa-user-o mr-[5px]" aria-hidden="true" />
                    {article.author}
                  </span>
                </div>

                <h4
                  style={{
                    fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                    fontSize: "18px",
                    lineHeight: "28px",
                    fontWeight: 600,
                    margin: "4px 0 0",
                  }}
                  className="line-clamp-3"
                >
                  <Link
                    href={`/${article.slug}`}
                    className="!text-[#FFFFFF] transition-colors hover:!text-[#009eed]"
                  >
                    {article.title}
                  </Link>
                </h4>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* DESKTOP & TABLET VIEW: Untouched layouts */}
      <div
        className={`w-full ${
          variant === "world"
            ? "hidden min-[992px]:flex min-[992px]:flex-1 min-[992px]:flex-col"
            : "hidden md:block"
        }`}
      >
        {variant === "world" && (
          <div className="-mx-[15px] flex flex-1 items-stretch">
            <article className="group w-1/2 min-w-0 px-[15px] min-[992px]:flex min-[992px]:flex-col">
              <div className="relative overflow-hidden rounded-[3px]">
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
              </div>

              <div className="pb-[22px] pt-[20px] min-[992px]:pb-0 min-[992px]:flex min-[992px]:flex-1 min-[992px]:flex-col">
                <div className="text-[14px] leading-[27px] text-[#CCCCCC]">
                  <span className="mr-[12px]">
                    <i className="fa fa-calendar-check-o mr-[5px]" aria-hidden="true" />
                    {currentSlide.lead.date}
                  </span>
                  <span>
                    <i className="fa fa-user-o mr-[5px]" aria-hidden="true" />
                    {currentSlide.lead.author}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                    fontSize: "22px",
                    lineHeight: "32px",
                    fontWeight: 600,
                    margin: "4px 0 13px",
                  }}
                  className="line-clamp-2"
                >
                  <Link
                    href={`/${currentSlide.lead.slug}`}
                    className="!text-[#FFFFFF] transition-colors hover:!text-[#009eed]"
                  >
                    {currentSlide.lead.title}
                  </Link>
                </h3>

                {currentSlide.lead.excerpt && (
                  <p className="!m-0 line-clamp-3 text-[15px] font-normal leading-[27px] !text-[#FFFFFF]">
                    {currentSlide.lead.excerpt}
                  </p>
                )}

                <div className="mt-[20px] min-[992px]:mt-auto">
                  <Link
                    href={`/${currentSlide.lead.slug}`}
                    style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                    className="inline-block rounded-[3px] bg-[#009eed] px-[18px] py-[6px] text-[13px] font-semibold uppercase leading-[23.4px] !text-[#FFFFFF] transition-colors hover:bg-[#1f2024]"
                  >
                    Leer más
                  </Link>
                </div>
              </div>
            </article>

            <div className="w-1/2 min-w-0 px-[15px] min-[992px]:flex min-[992px]:flex-col">
              <div className="-mx-[15px] flex flex-wrap content-between min-[992px]:flex-1">
                {currentSlide.items.slice(0, 4).map((article, itemIndex) => (
                  <article
                    key={`${article.slug}-${active}-${itemIndex}`}
                    className={`group/card ${
                      itemIndex < 2 ? "mb-[19px]" : ""
                    } w-1/2 min-w-0 px-[15px]`}
                  >
                    <Link
                      href={`/${article.slug}`}
                      className="block aspect-[720/570] w-full overflow-hidden rounded-[3px] bg-[#181818]"
                    >
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover transition-all duration-500 group-hover/card:scale-105 group-hover/card:grayscale"
                      />
                    </Link>

                    <div className="mt-[10px]">
                      <div className="text-[14px] leading-[27px] text-[#CCCCCC]">
                        <span className="mr-[12px]">
                          <i className="fa fa-calendar-check-o mr-[5px]" aria-hidden="true" />
                          {article.date}
                        </span>
                        <span>
                          <i className="fa fa-user-o mr-[5px]" aria-hidden="true" />
                          {article.author}
                        </span>
                      </div>

                      <h4
                        style={{
                          fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                          fontSize: "18px",
                          lineHeight: "28px",
                          fontWeight: 600,
                          margin: "4px 0 0",
                        }}
                        className="line-clamp-3"
                      >
                        <Link
                          href={`/${article.slug}`}
                          className="!text-[#FFFFFF] transition-colors hover:!text-[#009eed]"
                        >
                          {article.title}
                        </Link>
                      </h4>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}




      </div>
    </div>
  );
}