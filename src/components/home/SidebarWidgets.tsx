"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { LiveAdSlot } from "@/components/shared/LiveAdSlot";
import { articles, imageAspectRatio, type Article } from "@/data/articles";
import { categories as dataCategories } from "@/data/categories";

export type CategoryItem = {
  slug: string;
  name: string;
  color: string;
  count: number;
};

type SocialItem = {
  label: string;
  href: string;
  bgClass: string;
  icon: ReactNode;
  external?: boolean;
};

const defaultCategories: CategoryItem[] = dataCategories ?? [
  { slug: "business", name: "Negocios", color: "#00b3eb", count: 11 },
  { slug: "fashion", name: "Moda", color: "#e20346", count: 5 },
  { slug: "health", name: "Salud", color: "#a007d2", count: 17 },
  { slug: "lifestyle", name: "Estilo de vida", color: "#c8003b", count: 5 },
  { slug: "showbiz", name: "Espectáculos", color: "#fc1616", count: 9 },
  { slug: "politics", name: "Política", color: "#e45d0b", count: 11 },
  { slug: "science", name: "Ciencia", color: "#0795df", count: 5 },
  { slug: "sports", name: "Deportes", color: "#f2b500", count: 21 },
  { slug: "world", name: "Mundo", color: "#0aa821", count: 16 },
];

const socialLinks: SocialItem[] = [
  {
    label: "RSS",
    href: "/blog",
    bgClass: "bg-[#f26522]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19 7.38 20 6.18 20C5 20 4 19 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1Z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/rstheme/",
    bgClass: "bg-[#3b5998]",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/",
    bgClass: "bg-[#bd081c]",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.243 2.638 7.868 6.364 9.335-.088-.793-.167-2.01.035-2.875.182-.78 1.172-4.967 1.172-4.967s-.299-.599-.299-1.484c0-1.39.806-2.428 1.809-2.428.853 0 1.265.641 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.996.5 1.808 1.483 1.808 1.78 0 3.148-1.877 3.148-4.585 0-2.397-1.722-4.073-4.181-4.073-2.847 0-4.518 2.135-4.518 4.342 0 .86.331 1.782.745 2.284.082.099.094.186.07.287-.076.318-.247.996-.281 1.135-.044.185-.146.224-.337.135-1.258-.586-2.044-2.425-2.044-3.903 0-3.178 2.309-6.096 6.658-6.096 3.495 0 6.211 2.49 6.211 5.818 0 3.472-2.189 6.266-5.228 6.266-1.021 0-1.981-.531-2.31-1.157l-.628 2.394c-.228.876-.843 1.974-1.255 2.643.945.292 1.948.45 2.989.45 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2Z" />
      </svg>
    ),
  },
  {
    label: "Google Plus",
    href: "https://www.google.com/",
    bgClass: "bg-[#35bace]",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M7.635 10.909v2.619h4.335c-.173 1.125-1.31 3.295-4.335 3.295-2.61 0-4.74-2.163-4.74-4.823s2.13-4.823 4.74-4.823c1.486 0 2.479.633 3.046 1.179l2.073-1.996C11.422 5.107 9.71 4.4 7.635 4.4 3.42 4.4 0 7.82 0 12.035s3.42 7.635 7.635 7.635c4.41 0 7.334-3.1 7.334-7.462 0-.502-.055-.885-.12-1.268H7.635Zm16.365 0h-2.182V8.727h-2.182v2.182h-2.181v2.182h2.181v2.181h2.182v-2.181H24v-2.182Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    bgClass: "bg-[#ff0000]",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M21.582 7.186a2.75 2.75 0 0 0-1.936-1.947C17.938 4.78 11.09 4.78 11.09 4.78s-6.847 0-8.555.459A2.75 2.75 0 0 0 .6 7.186C.14 8.904.14 12.488.14 12.488s0 3.584.46 5.302a2.75 2.75 0 0 0 1.935 1.947c1.708.459 8.555.459 8.555.459s6.848 0 8.556-.459a2.75 2.75 0 0 0 1.936-1.947c.459-1.718.459-5.302.459-5.302s0-3.584-.459-5.302ZM8.886 15.75V9.226l5.716 3.262-5.716 3.262Z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://twitter.com/theme_rs",
    bgClass: "bg-[#1da1f2]",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23Z" />
      </svg>
    ),
  },
];

function MobileSingleColumnPosts({ posts }: { posts: Article[] }) {
  return (
    <div className="flex flex-col gap-6 md:hidden w-full">
      {posts.map((article, index) => (
        <article
          key={`${article.slug}-mobile-single-${index}`}
          className="flex flex-col w-full min-w-0 group"
        >
          <Link
            href={`/${article.slug}`}
            className="block w-full h-[195px] overflow-hidden bg-[#181818]"
          >
            <img
              src={article.image}
              alt={article.title}
              style={{ aspectRatio: imageAspectRatio(article.image) }}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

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
      ))}
    </div>
  );
}

export function SocialLinks() {
  return (
    <div className="w-full mb-10">
      <ul className="grid grid-cols-3 gap-px !m-0 !p-0 list-none">
        {socialLinks.map((social) => {
          const content = (
            <div
              className={`${social.bgClass} flex h-full min-h-[92px] flex-col items-center justify-center px-2 py-[25px] text-white transition-opacity duration-200 hover:opacity-80`}
            >
              <span
                className="flex items-center justify-center leading-none"
                aria-hidden="true"
              >
                {social.icon}
              </span>
              <span className="mt-1.5 block text-[15px] leading-[23px] text-white">
                {social.label}
              </span>
            </div>
          );

          return (
            <li key={social.label} className="!m-0 !p-0">
              {social.external ? (
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="block w-full"
                >
                  {content}
                </a>
              ) : (
                <Link
                  href={social.href}
                  aria-label={social.label}
                  className="block w-full"
                >
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SmallAd() {
  return (
    <div className="w-full">
      <LiveAdSlot
        pageType="homepage"
        position="sidebar-sticky"
        fallbackSrc="/assets/uploads/2019/09/small-ads.png"
        fallbackAlt="Oferta especial de plantilla de noticias y revista"
        imgClassName="w-full h-auto block"
      />
    </div>
  );
}

function WidgetHeading({ title }: { title: string }) {
  return (
    <div className="mb-4 pb-2 border-b border-[#262626]">
      <h4
        style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
        className="!not-italic !font-bold !text-[18px] !leading-[21.6px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
      >
        {title}
      </h4>
      <span className="block w-9 h-[3px] bg-[#009eed] mt-1.5" />
    </div>
  );
}

function WidgetList({ posts }: { posts: Article[] }) {
  const safePosts = posts ?? [];

  return (
    <ul className="flex flex-col gap-4 !m-0 !p-0 list-none">
      {safePosts.map((article, index) => (
        <li
          className="flex items-start gap-3.5"
          key={`${article.slug}-widget-${index}`}
        >
          <Link
            href={`/${article.slug}`}
            className="w-[95px] h-[72px] shrink-0 overflow-hidden bg-[#181818] block"
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </Link>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2.5 text-[11px] text-[#9ca3af] mb-1">
              <span>{article.date}</span>
              <span>{article.author}</span>
            </div>
            <h3
              style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
              className="!not-italic !font-semibold !text-[14px] !leading-[20px] !text-[#FFFFFF] !m-0 line-clamp-2"
            >
              <Link
                href={`/${article.slug}`}
                className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
              >
                {article.title}
              </Link>
            </h3>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function PopularWidget({
  posts,
  articles: propArticles,
  title = "Lo popular",
  variant = "list",
}: {
  posts?: Article[];
  articles?: Article[];
  title?: string;
  variant?: "list" | "grid";
}) {
  const items = (posts ?? propArticles ?? articles.slice(0, 4)).slice(0, 4);

  if (variant === "grid") {
    return (
      <div className="w-full">
        <div className="relative inline-block mb-[33px]" style={{ zIndex: 1 }}>
          <h4
            style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
            className="!not-italic !font-semibold !text-[18px] !leading-[21.6px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
          >
            {title}
          </h4>
          <span
            aria-hidden="true"
            className="absolute left-[2px] bottom-[2px] h-[6px] w-[54px] bg-[#009eed] opacity-50"
            style={{ zIndex: -1 }}
          />
        </div>

        <div className="grid grid-cols-2 gap-x-[30px] gap-y-5 pb-5">
          {items.map((article) => (
            <article
              key={`${article.slug}-popular-grid`}
              className="min-w-0 group"
            >
              <Link
                href={`/${article.slug}`}
                className="block w-full aspect-[720/570] overflow-hidden rounded-[3px] bg-[#181818]"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:grayscale"
                />
              </Link>

              <div className="mt-[14px] text-[14px] leading-[25.2px] text-[#cccccc]">
                {article.date}
              </div>

              <h3
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="!not-italic !font-semibold !text-[18px] !leading-[25px] !text-[#FFFFFF] !mt-0 !mb-0 line-clamp-3"
              >
                <Link
                  href={`/${article.slug}`}
                  className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                >
                  {article.title}
                </Link>
              </h3>
            </article>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#111111] p-4 border border-[#262626]">
      <WidgetHeading title={title} />
      <MobileSingleColumnPosts posts={items} />
      <div className="hidden md:block">
        <WidgetList posts={items} />
      </div>
    </div>
  );
}

export function MostViewsWidget({
  posts = articles.slice(0, 4),
  title = "Más vistas",
}: {
  posts?: Article[];
  title?: string;
}) {
  const items = (posts ?? articles.slice(0, 4)).slice(0, 4);

  return (
    <div className="most-views-post popular-news style2 w-full min-[992px]:flex min-[992px]:h-full min-[992px]:flex-col">
      <div className="rs-heading style2 relative mb-[26px]">
        <h4
          style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
          className="relative z-10 !m-0 !text-[18px] !font-semibold !leading-[21.6px] !text-[#FFFFFF] uppercase"
        >
          {title}
        </h4>
        <span
          aria-hidden="true"
          className="absolute bottom-[2px] left-[2px] h-[6px] w-[54px] bg-[#009eed] opacity-50"
        />
      </div>

      <ul className="recent-popular-widget !m-0 !list-none !p-0 min-[992px]:flex min-[992px]:flex-1 min-[992px]:flex-col min-[992px]:justify-between">
        {items.map((article, index) => (
          <li
            key={`${article.slug}-most-viewed-${index}`}
            className={`blog-poular col2 show-featured flex w-full items-center !border-0 min-[992px]:!mb-0 min-[992px]:!mt-0 min-[992px]:!p-0 ${
              index > 0 ? "mt-[15px]" : ""
            }`}
          >
            <Link
              href={`/${article.slug}`}
              className="group block w-[45%] shrink-0 pr-[15px]"
            >
              <img
                src={article.image}
                alt={article.title}
                style={{ aspectRatio: imageAspectRatio(article.image) }}
                className="block h-auto w-full rounded-[3px] object-cover transition-all duration-500 group-hover:grayscale"
              />
            </Link>

            <div className="w-[55%] min-w-0 pr-[15px]">
              <div className="text-[14px] leading-[25.2px] text-[#CCCCCC]">
                <span>{article.date}</span>
                <span className="ml-[10px]">{article.author}</span>
              </div>

              <h3
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="!m-0 mt-[4px] line-clamp-3"
              >
                <Link
                  href={`/${article.slug}`}
                  className="text-[18px] font-semibold leading-[28px] !text-[#FFFFFF] transition-colors hover:!text-[#009eed]"
                >
                  {article.title}
                </Link>
              </h3>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RecentPostsWidget({
  posts = articles.slice(0, 4),
  title = "Entradas recientes",
}: {
  posts?: Article[];
  title?: string;
}) {
  const items = (posts ?? articles.slice(0, 4)).slice(0, 4);

  return (
    <div className="w-full bg-[#111111] p-4 border border-[#262626]">
      <WidgetHeading title={title} />
      <MobileSingleColumnPosts posts={items} />
      <div className="hidden md:block">
        <WidgetList posts={items} />
      </div>
    </div>
  );
}

export function CategoriesWidget({
  items = defaultCategories,
  variant = "card",
}: {
  items?: CategoryItem[];
  variant?: "card" | "home";
}) {
  const list = items ?? defaultCategories;

  if (variant === "home") {
    return (
      <div className="list_cat cat_style2 w-full">
        <div className="title_bar">
          <h2
            style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
            className="title_cate_slide !text-[#FFFFFF]"
          >
            Categorías
          </h2>
        </div>
        <ul className="category-widget-list !m-0 !list-none !p-0">
          {list.map((category, index) => (
            <li
              key={category.slug}
              style={{ backgroundColor: category.color }}
              className={`relative overflow-hidden rounded-[3px] py-[11px] pl-[25px] pr-[18px] text-right leading-[30px] transition-opacity hover:opacity-80 ${
                index > 0 ? "mt-[15px]" : ""
              }`}
            >
              <Link
                href={`/category/${category.slug}`}
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="float-left text-[15px] font-semibold uppercase leading-[30px] text-white"
              >
                {category.name}
              </Link>
              <span className="inline-block h-[30px] w-[30px] rounded-full bg-white text-center text-[13px] leading-[30px] text-[#555555] opacity-80">
                {category.count}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#111111] p-4 border border-[#262626]">
      <WidgetHeading title="Categorías" />
      <ul className="flex flex-col gap-2 !m-0 !p-0 list-none">
        {list.map((category) => (
          <li
            key={category.slug}
            style={{ backgroundColor: category.color }}
            className="flex items-center justify-between px-3.5 py-2.5 text-white text-[13px] font-bold transition-opacity hover:opacity-90"
          >
            <Link href={`/category/${category.slug}`} className="text-white flex-1">
              {category.name}
            </Link>
            <span className="bg-black/25 px-2 py-0.5 text-[11px] font-semibold">
              {category.count}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TrendingSection({
  articles: propArticles = articles,
  title = "NOTICIAS EN TENDENCIA",
}: {
  articles?: Article[];
  title?: string;
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sourceArticles = propArticles && propArticles.length ? propArticles : articles;

  if (!sourceArticles.length) return null;

  const slides: Article[][] = [];
  for (let i = 0; i < sourceArticles.length; i += 5) {
    const chunk = sourceArticles.slice(i, i + 5);
    while (chunk.length < 5 && sourceArticles.length > 0) {
      chunk.push(sourceArticles[(i + chunk.length) % sourceArticles.length]);
    }
    slides.push(chunk);
  }

  const totalSlides = slides.length;

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section className="w-full bg-[#000000] text-white py-6">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 min-w-0">
            <div className="flex items-center justify-between mb-5">
              <div className="relative inline-block pb-2">
                <h2
                  style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                  className="!not-italic !font-bold !text-[18px] !leading-[21.6px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
                >
                  {title}
                </h2>
                <span className="block w-8 h-[3px] bg-[#009eed] mt-1.5" />
              </div>

              <div
                className="flex items-center gap-1.5"
                role="group"
                aria-label="Controles del carrusel"
              >
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Anterior"
                  className="w-6 h-6 flex items-center justify-center rounded-xs bg-white text-[#111111] text-[13px] font-bold leading-none hover:bg-[#009eed] hover:text-white transition-colors cursor-pointer select-none"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Siguiente"
                  className="w-6 h-6 flex items-center justify-center rounded-xs bg-white text-[#111111] text-[13px] font-bold leading-none hover:bg-[#009eed] hover:text-white transition-colors cursor-pointer select-none"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="overflow-hidden" aria-live="polite">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {slides.map((slidePosts, slideIdx) => {
                  const featured = slidePosts[0];
                  const gridPosts = slidePosts.slice(1, 5);
                  const badgeText = featured.categoryName ?? featured.category;
                  const badgeColor = featured.categoryColor ?? "#009eed";

                  return (
                    <div
                      key={`trending-slide-${slideIdx}`}
                      className="w-full shrink-0"
                    >
                      <MobileSingleColumnPosts posts={slidePosts.slice(0, 5)} />

                      <div className="hidden md:grid grid-cols-12 gap-5">
                        <article className="col-span-6 flex flex-col">
                          <div className="relative w-full h-[220px] lg:h-[250px] overflow-hidden bg-[#181818]">
                            <Link href={`/${featured.slug}`} className="block w-full h-full">
                              <img
                                src={featured.image}
                                alt={featured.title}
                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                              />
                            </Link>
                            {badgeText && (
                              <Link
                                href={`/category/${(featured.category ?? badgeText).toLowerCase()}`}
                                style={{ backgroundColor: badgeColor }}
                                className="absolute top-3 right-3 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs"
                              >
                                {badgeText}
                              </Link>
                            )}
                          </div>

                          <div className="mt-3 flex items-center gap-4 text-[11px] text-[#a3a3a3]">
                            <span>{featured.date}</span>
                            <span>{featured.author}</span>
                          </div>

                          <h3
                            style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                            className="!not-italic !font-semibold !text-[22px] !leading-[32px] !text-[#FFFFFF] !mt-2 !mb-0"
                          >
                            <Link
                              href={`/${featured.slug}`}
                              className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                            >
                              {featured.title}
                            </Link>
                          </h3>

                          {featured.excerpt && (
                            <p
                              style={{ fontFamily: 'Roboto, "Roboto Local", Arial, sans-serif' }}
                              className="!not-italic !font-normal !text-[15px] !leading-[27px] !text-[#FFFFFF] !mt-2.5 !mb-0 line-clamp-3"
                            >
                              {featured.excerpt}
                            </p>
                          )}
                        </article>

                        <div className="col-span-6 grid grid-cols-2 gap-x-4 gap-y-5">
                          {gridPosts.map((post, idx) => (
                            <article
                              key={`${post.slug}-${slideIdx}-${idx}`}
                              className="flex flex-col"
                            >
                              <Link
                                href={`/${post.slug}`}
                                className="block w-full h-[112px] overflow-hidden bg-[#181818]"
                              >
                                <img
                                  src={post.image}
                                  alt={post.title}
                                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                />
                              </Link>

                              <h4
                                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                                className="!not-italic !font-semibold !text-[18px] !leading-[28px] !text-[#FFFFFF] !mt-2.5 !mb-0"
                              >
                                <Link
                                  href={`/${post.slug}`}
                                  className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                                >
                                  {post.title}
                                </Link>
                              </h4>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 w-full">
            <SocialLinks />
            <SmallAd />
          </aside>
        </div>
      </div>
    </section>
  );
}