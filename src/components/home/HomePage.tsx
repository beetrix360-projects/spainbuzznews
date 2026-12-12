"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { articles as seedArticles, imageAspectRatio, type Article } from "@/data/articles";
import type { Category } from "@/data/categories";
import { homeImageBaseSlugs } from "@/data/homeImageMap";
import { HeroGrid } from "@/components/home/HeroGrid";
import { HomeNewsletterSection } from "@/components/home/HomeNewsletterSection";
import { TrendingSection } from "@/components/home/TrendingSection";
import { FashionSection } from "@/components/home/FashionSection";
import { SportsSection } from "@/components/home/SportsSection";
import { BusinessSection } from "@/components/home/BusinessSection";
import { PoliticsSection } from "@/components/home/PoliticsSection";
import { WorldSection } from "@/components/home/WorldSection";
import { VideoSection } from "@/components/home/VideoSection";
import { LiveAdSlot } from "@/components/shared/LiveAdSlot";
import {
  CategoriesWidget,
  MostViewsWidget,
  PopularWidget,
  SmallAd,
  SocialLinks,
} from "@/components/home/SidebarWidgets";

const upload = (path: string) => `/assets/uploads/${path}`;
const heroUpload = (path: string) => `/images/uploads/${path}`;
const basePath = (path: string) => path.replace(/-\d+x\d+(?=\.[^./]+$)/, "");

type BadgeName =
  | "Negocios"
  | "Mercados"
  | "Moda"
  | "Salud"
  | "Estilo de vida"
  | "Espectáculos"
  | "Política"
  | "Ciencia"
  | "Deportes"
  | "Críquet"
  | "Fútbol"
  | "Esquí"
  | "Guerra política"
  | "Mundo";

type SplitSlide = {
  lead: Article;
  items: Article[];
};

const badges: Record<BadgeName, { label: string; color: string }> = {
  Negocios: { label: "Negocios", color: "#00b3eb" },
  Mercados: { label: "Mercados", color: "#fc1515" },
  Moda: { label: "Moda", color: "#e20346" },
  Salud: { label: "Salud", color: "#a007d2" },
  "Estilo de vida": { label: "Estilo de vida", color: "#c8003b" },
  Espectáculos: { label: "Espectáculos", color: "#fc1616" },
  Política: { label: "Política", color: "#e45d0b" },
  Ciencia: { label: "Ciencia", color: "#0795df" },
  Deportes: { label: "Deportes", color: "#f2b500" },
  Críquet: { label: "Críquet", color: "#28a745" },
  Fútbol: { label: "Fútbol", color: "#a007d2" },
  Esquí: { label: "Esquí", color: "#0795df" },
  "Guerra política": { label: "Guerra política", color: "#0fc6ae" },
  Mundo: { label: "Mundo", color: "#0aa821" },
};

const articles = seedArticles;

const p = (path: string, badge?: BadgeName): Article => {
  const base = basePath(path);
  const source = articles.find((article) => article.slug === homeImageBaseSlugs[base]) ?? articles[0];
  const selected = badge ? badges[badge] : undefined;
  return {
    ...source,
    image: upload(path),
    categoryName: selected?.label ?? source.categoryName,
    categoryColor: selected?.color ?? source.categoryColor,
  };
};

const hp = (path: string, badge: BadgeName, title?: string): Article => ({
  ...p(path, badge),
  image: heroUpload(path),
  ...(title ? { title } : {}),
});

const slide = (
  lead: string,
  leadBadge: BadgeName,
  items: Array<[string, BadgeName]>,
): SplitSlide => ({
  lead: p(lead, leadBadge),
  items: items.map(([path, badge]) => p(path, badge)),
});

const heroSlides = [
  hp("2018/12/20-690x579.jpg", "Negocios"),
  hp("2018/12/15-690x579.jpg", "Negocios"),
  hp("2018/12/23-690x579.jpg", "Negocios", "El comité vuelve a fijar el plazo"),
  hp("2018/12/33-690x579.jpg", "Negocios", "Toshiba impulsa su negocio"),
  hp("2018/12/32-690x579.jpg", "Negocios"),
  hp("2018/12/41-690x579.jpg", "Negocios", "Eso es algo que de verdad quería conseguir"),
  hp("2018/12/42-690x579.jpg", "Negocios"),
  hp("2018/12/44-690x579.jpg", "Mercados", "El comité fijará el plazo (II)"),
  hp("2018/12/45-690x579.jpg", "Mercados"),
  hp("2018/12/46-690x579.jpg", "Mercados", "Corte croata declara la mayor quiebra"),
  hp("2018/12/39-690x579.jpg", "Mercados"),
];

const heroMini = [
  hp("2018/12/sports_1-1-760x395.jpg", "Críquet"),
  hp("2019/01/6-760x395.jpg", "Política"),
  hp("2019/09/5-760x395.jpg", "Estilo de vida"),
  hp("2019/09/music_1-760x395.jpg", "Espectáculos"),
  hp("2018/12/40-760x395.jpg", "Ciencia"),
  hp("2019/09/3-760x395.jpg", "Moda"),
];

const trendingSlides = [
  slide("2018/12/20-760x475.jpg", "Negocios", [
    ["2018/12/15-720x570.jpg", "Negocios"],
    ["2018/12/23-720x570.jpg", "Negocios"],
    ["2018/12/33-720x570.jpg", "Negocios"],
    ["2018/12/32-720x570.jpg", "Negocios"],
  ]),
  slide("2019/01/fashion_3-760x475.jpg", "Moda", [
    ["2019/09/3-720x570.jpg", "Moda"],
    ["2019/09/9-720x570.jpg", "Moda"],
    ["2019/01/11-720x570.jpg", "Moda"],
    ["2019/01/1-2-720x570.jpg", "Moda"],
  ]),
  slide("2018/12/tech4-760x475.jpg", "Salud", [
    ["2018/12/10-720x570.jpg", "Salud"],
    ["2018/12/27-720x570.jpg", "Salud"],
    ["2018/12/37-720x570.jpg", "Salud"],
    ["2018/12/26-720x570.jpg", "Salud"],
  ]),
  slide("2019/09/34-760x475.jpg", "Estilo de vida", [
    ["2019/09/5-720x570.jpg", "Estilo de vida"],
    ["2019/09/life-style-720x570.jpg", "Estilo de vida"],
    ["2019/09/29-720x570.jpg", "Estilo de vida"],
    ["2019/09/28-720x570.jpg", "Estilo de vida"],
  ]),
  slide("2018/12/44-760x475.jpg", "Mercados", [
    ["2018/12/42-720x570.jpg", "Negocios"],
    ["2018/12/45-720x570.jpg", "Mercados"],
    ["2018/12/46-720x570.jpg", "Mercados"],
    ["2018/12/39-720x570.jpg", "Mercados"],
  ]),
  slide("2019/01/music_4-760x475.jpg", "Espectáculos", [
    ["2019/09/music_1-720x570.jpg", "Espectáculos"],
    ["2019/01/music_2.-720x570.jpg", "Espectáculos"],
    ["2019/01/tech1-720x570.jpg", "Espectáculos"],
    ["2018/12/music_7-720x570.jpg", "Espectáculos"],
  ]),
  slide("2018/12/politics_5-1-760x475.jpg", "Política", [
    ["2019/01/6-720x570.jpg", "Política"],
    ["2018/12/politics_2-1-720x570.jpg", "Política"],
    ["2018/12/politics_3-1-720x570.jpg", "Política"],
    ["2018/12/politics_4-1-720x570.jpg", "Política"],
  ]),
  slide("2018/12/40-760x475.jpg", "Ciencia", [
    ["2018/12/seience_2-720x570.jpg", "Ciencia"],
    ["2018/12/seience_3-720x570.jpg", "Ciencia"],
    ["2018/12/seience_4-720x570.jpg", "Ciencia"],
    ["2018/12/tech2-720x570.jpg", "Ciencia"],
  ]),
  slide("2019/08/17-760x475.jpg", "Deportes", [
    ["2018/12/sports_1-1-720x570.jpg", "Deportes"],
    ["2018/12/18-720x570.jpg", "Deportes"],
    ["2018/12/sports_3-720x570.jpg", "Deportes"],
    ["2018/12/sports_4-720x570.jpg", "Deportes"],
  ]),
  slide("2019/01/12-760x475.jpg", "Mundo", [
    ["2018/12/world_3-720x570.jpg", "Mundo"],
    ["2018/12/world_4-1-720x570.jpg", "Mundo"],
    ["2018/12/world_5-720x570.jpg", "Mundo"],
    ["2018/12/world_6-1-720x570.jpg", "Mundo"],
  ]),
];

const fashionSlides = [
  slide("2019/01/fashion_3-550x650.jpg", "Moda", [
    ["2019/09/3-600x400.jpg", "Moda"],
    ["2019/09/9-600x400.jpg", "Moda"],
    ["2019/01/11-600x400.jpg", "Moda"],
    ["2019/01/1-2-600x400.jpg", "Moda"],
  ]),
  slide("2019/09/34-550x650.jpg", "Estilo de vida", [
    ["2019/09/5-600x400.jpg", "Estilo de vida"],
    ["2019/09/life-style-600x400.jpg", "Estilo de vida"],
    ["2019/09/29-600x400.jpg", "Estilo de vida"],
    ["2019/09/28-600x400.jpg", "Estilo de vida"],
  ]),
];

const fashionPopular = [
  p("2018/12/19-720x570.jpg", "Moda"),
  p("2018/12/tech2-720x570.jpg", "Moda"),
  p("2018/12/20-720x570.jpg", "Moda"),
  p("2018/12/7-720x570.jpg", "Moda"),
];

const videoPosts = [
  ["2019/01/6-500x600.jpg", "Política"] as const,
  ["2018/12/37-500x600.jpg", "Salud"] as const,
  ["2018/12/sports_1-1-500x600.jpg", "Deportes"] as const,
  ["2018/12/politics_2-1-500x600.jpg", "Política"] as const,
  ["2018/12/tech3-500x600.jpg", "Ciencia"] as const,
].map(([path, badge]) => ({
  ...p(path, badge),
  video: "https://www.youtube.com/watch?v=Cdajfy4voyY",
}));

const sportSlides = [
  slide("2018/12/16-760x475.jpg", "Críquet", [
    ["2018/12/sports_1-1-600x400.jpg", "Críquet"],
    ["2018/12/18-600x400.jpg", "Críquet"],
    ["2018/12/sports_3-600x400.jpg", "Críquet"],
  ]),
  slide("2018/12/sports_9-1-760x475.jpg", "Fútbol", [
    ["2018/12/sports_6-600x400.jpg", "Fútbol"],
    ["2018/12/sports_7-600x400.jpg", "Fútbol"],
    ["2018/12/sports_8-1-600x400.jpg", "Fútbol"],
  ]),
  slide("2018/12/sports_19-1-760x475.jpg", "Esquí", [
    ["2018/12/tech3-600x400.jpg", "Esquí"],
    ["2018/12/sports_18-1-600x400.jpg", "Esquí"],
    ["2018/12/sports_20-600x400.jpg", "Esquí"],
  ]),
  slide("2019/08/17-760x475.jpg", "Deportes", [
    ["2018/12/sports_1-1-600x400.jpg", "Deportes"],
    ["2018/12/18-600x400.jpg", "Deportes"],
    ["2018/12/sports_3-600x400.jpg", "Deportes"],
  ]),
];

const businessSlides = [
  slide("2018/12/20-760x475.jpg", "Negocios", [
    ["2018/12/15-600x400.jpg", "Negocios"],
    ["2018/12/23-600x400.jpg", "Negocios"],
    ["2018/12/33-600x400.jpg", "Negocios"],
  ]),
  slide("2018/12/44-760x475.jpg", "Mercados", [
    ["2018/12/42-600x400.jpg", "Mercados"],
    ["2018/12/45-600x400.jpg", "Mercados"],
    ["2018/12/46-600x400.jpg", "Mercados"],
  ]),
];

const politicsSlides = [
  slide("2018/12/25-760x475.jpg", "Guerra política", [
    ["2018/12/politics_7-600x400.jpg", "Guerra política"],
    ["2018/12/36-600x400.jpg", "Guerra política"],
    ["2018/12/35-600x400.jpg", "Guerra política"],
  ]),
  slide("2018/12/politics_5-1-760x475.jpg", "Política", [
    ["2019/01/6-600x400.jpg", "Política"],
    ["2018/12/politics_2-1-600x400.jpg", "Política"],
    ["2018/12/politics_3-1-600x400.jpg", "Política"],
  ]),
];

const worldSlides = [
  slide("2018/12/tech4-760x475.jpg", "Salud", [
    ["2018/12/10-720x570.jpg", "Salud"],
    ["2018/12/27-720x570.jpg", "Salud"],
    ["2018/12/37-720x570.jpg", "Salud"],
    ["2018/12/26-720x570.jpg", "Salud"],
  ]),
  slide("2019/09/34-760x475.jpg", "Estilo de vida", [
    ["2019/09/5-720x570.jpg", "Estilo de vida"],
    ["2019/09/life-style-720x570.jpg", "Estilo de vida"],
    ["2019/09/29-720x570.jpg", "Estilo de vida"],
    ["2019/09/28-720x570.jpg", "Estilo de vida"],
  ]),
  slide("2019/01/music_4-760x475.jpg", "Espectáculos", [
    ["2019/09/music_1-720x570.jpg", "Espectáculos"],
    ["2019/01/music_2.-720x570.jpg", "Espectáculos"],
    ["2019/01/tech1-720x570.jpg", "Espectáculos"],
    ["2018/12/music_7-720x570.jpg", "Espectáculos"],
  ]),
  slide("2018/12/politics_5-1-760x475.jpg", "Política", [
    ["2019/01/6-720x570.jpg", "Política"],
    ["2018/12/politics_2-1-720x570.jpg", "Política"],
    ["2018/12/politics_3-1-720x570.jpg", "Política"],
    ["2018/12/politics_4-1-720x570.jpg", "Política"],
  ]),
  slide("2018/12/40-760x475.jpg", "Ciencia", [
    ["2018/12/seience_2-720x570.jpg", "Ciencia"],
    ["2018/12/seience_3-720x570.jpg", "Ciencia"],
    ["2018/12/seience_4-720x570.jpg", "Ciencia"],
    ["2018/12/tech2-720x570.jpg", "Ciencia"],
  ]),
  slide("2019/08/17-760x475.jpg", "Deportes", [
    ["2018/12/sports_1-1-720x570.jpg", "Deportes"],
    ["2018/12/18-720x570.jpg", "Deportes"],
    ["2018/12/sports_3-720x570.jpg", "Deportes"],
    ["2018/12/sports_4-720x570.jpg", "Deportes"],
  ]),
  slide("2019/01/12-760x475.jpg", "Mundo", [
    ["2018/12/world_3-720x570.jpg", "Mundo"],
    ["2018/12/world_4-1-720x570.jpg", "Mundo"],
    ["2018/12/world_5-720x570.jpg", "Mundo"],
    ["2018/12/world_6-1-720x570.jpg", "Mundo"],
  ]),
];

const worldViews = [
  p("2018/12/20-600x400.jpg", "Salud"),
  p("2018/12/15-600x400.jpg", "Salud"),
  p("2019/09/3-600x400.jpg", "Salud"),
  p("2018/12/19-600x400.jpg", "Salud"),
];

const whatsNewPosts = [
  p("2018/12/20-760x475.jpg", "Salud"),
  p("2018/12/sports_4-760x475.jpg", "Críquet"),
  p("2018/12/sports_10-1-760x475.jpg", "Fútbol"),
  p("2018/12/seience_4-760x475.jpg", "Ciencia"),
  p("2018/12/health_14-760x475.jpg", "Salud"),
  p("2018/12/tech3-760x475.jpg", "Ciencia"),
];

const editorPosts = [
  p("2019/09/3-760x670.jpg", "Negocios"),
  p("2019/01/6-760x670.jpg", "Política"),
  p("2019/01/tech1-760x670.jpg", "Espectáculos"),
  p("2018/12/20-760x670.jpg", "Negocios"),
  p("2018/12/world_2-1-760x670.jpg", "Mundo"),
  p("2018/12/10-760x670.jpg", "Salud"),
];

const homeCategories = [
  { slug: "business", name: "Negocios", color: "#00b3eb", count: 11 },
  { slug: "fashion", name: "Moda", color: "#e20346", count: 5 },
  { slug: "health", name: "Salud", color: "#a007d2", count: 17 },
  { slug: "lifestyle", name: "Estilo de vida", color: "#c8003b", count: 5 },
  { slug: "showbiz", name: "Espectáculos", color: "#fc1616", count: 9 },
  { slug: "politics", name: "Política", color: "#e45d0b", count: 11 },
  { slug: "science", name: "Ciencia", color: "#0795df", count: 5 },
  { slug: "sports", name: "Deportes", color: "#f2b500", count: 21 },
  { slug: "world", name: "Mundo", color: "#0aa821", count: 16 },
  { slug: "trending", name: "Tendencias", color: "#fc1515", count: 12 },
];

function AdRow({
  className,
  position,
}: {
  className: string;
  position: string;
}) {
  return (
    <section className={className}>
      <div className="container">
        <LiveAdSlot
          pageType="homepage"
          position={position}
          fallbackSrc="/assets/uploads/2019/09/large-ads.png"
          fallbackAlt="Publicidad"
          imgClassName="ref-ad-image"
          fullWidth
        />
      </div>
    </section>
  );
}

function OverlayGrid({
  posts,
  columns = 2,
}: {
  posts: Article[];
  columns?: 2 | 3;
}) {
  const gridColsClass =
    columns === 3
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <div className={`grid ${gridColsClass} w-full gap-x-[30px] gap-y-[30px]`}>
      {posts.map((article, index) => (
        <article
          key={`${article.slug}-overlay-${index}`}
          className="relative aspect-[760/670] overflow-hidden bg-[#141414] group"
        >
          <Link
            href={`/${article.slug}`}
            className="absolute inset-0 block overflow-hidden"
          >
            <img
              src={article.image}
              alt={article.title}
              style={{ aspectRatio: imageAspectRatio(article.image) }}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
              aria-hidden="true"
            />
          </Link>

          {article.categoryName && (
            <Link
              href={`/category/${(article.category ?? article.categoryName).toLowerCase()}`}
              style={{ backgroundColor: article.categoryColor ?? "#009eed" }}
              className="absolute top-3.5 right-3.5 z-10 !text-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[2px]"
            >
              {article.categoryName}
            </Link>
          )}

          <div className="absolute inset-x-0 bottom-0 z-10 p-5">
            <div className="flex items-center gap-3 text-[12px] text-[#e5e7eb] mb-1.5">
              <span>{article.date}</span>
              <span>{article.author}</span>
            </div>

            <h3
              style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
              className="!not-italic !font-semibold !text-[18px] sm:!text-[20px] !leading-[26px] !text-[#FFFFFF] !m-0 line-clamp-2"
            >
              <Link
                href={`/${article.slug}`}
                className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
              >
                {article.title}
              </Link>
            </h3>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HomePage({
  initialArticles,
  initialCategories,
}: {
  initialArticles?: Article[];
  initialCategories?: Category[];
}) {
  const [showAllLatest, setShowAllLatest] = useState(false);

  const liveLatestPosts = useMemo(() => {
    if (!initialArticles?.length) return whatsNewPosts;
    const seedSlugs = new Set(seedArticles.map((a) => a.slug));
    const newlyCreated = initialArticles.filter((a) => !seedSlugs.has(a.slug));
    const bySlug = new Map(initialArticles.map((a) => [a.slug, a]));
    const updatedBase = whatsNewPosts.map((item) => {
      const live = bySlug.get(item.slug);
      return live ? { ...item, title: live.title, date: live.date, author: live.author } : item;
    });
    return [...newlyCreated, ...updatedBase];
  }, [initialArticles]);

  const liveCategories = useMemo(() => {
    if (!initialCategories?.length && !initialArticles?.length) return homeCategories;
    const cats = initialCategories ?? homeCategories.map((c) => ({ ...c, description: "" }));
    const counts = new Map<string, number>();
    for (const art of initialArticles ?? seedArticles) {
      counts.set(art.category, (counts.get(art.category) ?? 0) + 1);
    }
    return homeCategories.map((hc) => {
      const dbCat = cats.find((c) => c.slug === hc.slug);
      return {
        ...hc,
        name: dbCat?.name ?? hc.name,
        color: dbCat?.color ?? hc.color,
        count: counts.get(hc.slug) ?? hc.count,
      };
    });
  }, [initialArticles, initialCategories]);

  const visibleLatestPosts = showAllLatest ? liveLatestPosts : liveLatestPosts.slice(0, 4);

  return (
    <main className="home-reference-page">
      <section className="home3-top home-alter ipad-fullwidth vc_custom_1568869397077">
        <div className="container">
          <HeroGrid slides={heroSlides} mini={heroMini} />
        </div>
      </section>

      <section className="home-alter mfullcol responsive-col sm-mt0 vc_custom_1577702352524 trending-section">
        <div className="container">
          <div className="row">
            <div className="vc_col-sm-8 min-w-0">
              <TrendingSection slides={trendingSlides} />
            </div>
            <div className="vc_col-sm-4 trending-sidebar min-w-0">
              <SocialLinks />
              <SmallAd />
            </div>
          </div>
        </div>
      </section>

      <section className="py-4">
        <div className="home-container">
          <LiveAdSlot
            pageType="homepage"
            position="in-feed-1"
            className="w-full"
            fullWidth
          />
        </div>
      </section>

      <section className="home-alter mfullcol responsive-col sm-mt0 vc_custom_1568976441812 fashion-section">
        <div className="container">
          <div className="row">
            <div className="ipadc-pb60 vc_col-sm-8 vc_custom_1568198152123">
              <FashionSection slides={fashionSlides} />
            </div>
            <div className="vc_col-sm-4 vc_custom_1568974645837 fashion-sidebar">
              <PopularWidget posts={fashionPopular} title="Lo popular" variant="grid" />
            </div>
          </div>
        </div>
      </section>

      <AdRow
        className="home-alter vc_custom_1568869510625 ad-section ad-section-top"
        position="between-sections-banner"
      />

      <VideoSection posts={videoPosts} />

      <section className="py-4">
        <div className="home-container">
          <LiveAdSlot
            pageType="homepage"
            position="in-feed-2"
            className="w-full"
            fullWidth
          />
        </div>
      </section>

      <section className="home-alter ipad-fullwidth vc_custom_1568877659233 categories-section">
        <div className="home-container">
          <div className="-mx-[15px] flex flex-wrap">
            <div className="category-split-col w-full px-[15px] pt-[35px] min-[992px]:w-1/3">
              <SportsSection slides={sportSlides} />
            </div>
            <div className="category-split-col w-full px-[15px] pt-[35px] min-[992px]:w-1/3">
              <BusinessSection slides={businessSlides} />
            </div>
            <div className="category-split-col w-full px-[15px] pt-[35px] min-[992px]:w-1/3">
              <PoliticsSection slides={politicsSlides} />
            </div>
          </div>
        </div>
      </section>

      <section className="home-alter ipad-fullwidth vc_custom_1568977057153 world-section">
        <div className="home-container">
          <div className="-mx-[15px] flex flex-wrap">
            <div className="w-full px-[15px] min-[992px]:w-2/3">
              <WorldSection slides={worldSlides} />
            </div>
            <div className="w-full px-[15px] min-[992px]:w-1/3 min-[992px]:pl-[27px] min-[992px]:pr-[15px]">
              <MostViewsWidget posts={worldViews} title="Más vistas" />
            </div>
          </div>
        </div>
      </section>

      <section className="home-alter ipad-fullwidth vc_custom_1577784244939 latest-section">
        <div className="home-container">
          <div className="-mx-[15px] flex flex-wrap">
            <div className="w-full min-[992px]:w-2/3 px-[15px] pt-[35px]">
              <div className="title_bar">
                <h2
                  style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                  className="title_cate_slide !text-[#FFFFFF]"
                >
                  Lo último
                </h2>
              </div>

              <div className="-mx-[15px] flex flex-wrap">
                {visibleLatestPosts.map((article, index) => (
                  <div
                    key={`${article.slug}-latest-${index}`}
                    className="mb-[30px] w-full px-[15px] min-[768px]:w-1/2"
                  >
                    <article className="group relative overflow-hidden rounded-[3px]">
                      <Link href={`/${article.slug}`} className="block">
                        <img
                          src={article.image}
                          alt={article.title}
                          width={760}
                          height={475}
                          className="block h-auto w-full rounded-[3px] object-cover transition-all duration-500 group-hover:opacity-80 group-hover:grayscale"
                        />
                      </Link>

                      {article.categoryName && (
                        <Link
                          href={`/category/${(article.category ?? article.categoryName).toLowerCase()}`}
                          style={{ backgroundColor: article.categoryColor ?? "#009eed" }}
                          className="absolute right-[15px] top-[13px] z-[100] inline-block rounded-[3px] px-[10px] py-[3px] text-[12px] uppercase leading-[21.6px] !text-[#FFFFFF]"
                        >
                          {article.categoryName}
                        </Link>
                      )}

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent to-black/80 px-[20px] pb-[25px] pt-[15px]">
                        <div className="pointer-events-auto text-[14px] leading-[25.2px] text-[#CCCCCC]">
                          <span className="mr-[12px]">{article.date}</span>
                          <span>Por {article.author}</span>
                        </div>
                        <h3
                          style={{
                            fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                            fontSize: "22px",
                            lineHeight: "32px",
                            fontWeight: 600,
                          }}
                          className="pointer-events-auto !m-0 mb-[4px] mt-[4px] line-clamp-2"
                        >
                          <Link
                            href={`/${article.slug}`}
                            className="!text-[#FFFFFF] transition-colors hover:!text-[#009eed]"
                          >
                            {article.title}
                          </Link>
                        </h3>
                      </div>
                    </article>
                  </div>
                ))}
              </div>

              {!showAllLatest && liveLatestPosts.length > 4 && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllLatest(true)}
                    style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                    className="mt-[10px] inline-block cursor-pointer rounded-[3px] border border-[#009eed] bg-[#009eed] px-[55px] py-[15px] text-[13px] font-semibold uppercase leading-[23.4px] text-white transition-colors hover:border-[#1f2024] hover:bg-[#1f2024]"
                  >
                    Cargar más
                  </button>
                </div>
              )}
            </div>
            <div className="w-full pl-[27px] pr-[15px] pt-[35px] min-[992px]:w-1/3 max-[991px]:pl-[15px]">
              <CategoriesWidget items={liveCategories} variant="home" />
            </div>
          </div>
        </div>
      </section>

      <section className="home-alter vc_custom_1568977285785 editor-section">
        <div className="container">
          <div className="mb-5">
            <div className="relative inline-block pb-2">
              <h2
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="!not-italic !font-bold !text-[18px] !leading-[21.6px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
              >
                Selección del editor
              </h2>
              <span className="block w-8 h-[3px] bg-[#009eed] mt-1.5" />
            </div>
          </div>
          <OverlayGrid posts={editorPosts} columns={3} />
        </div>
      </section>
      <HomeNewsletterSection />
    </main>
  );
}