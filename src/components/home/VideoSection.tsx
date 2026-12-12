"use client";

import { useRef, useState } from "react";
import { imageAspectRatio, type Article } from "@/data/articles";

export function VideoSection({
  posts,
  title = "Últimos videos",
}: {
  posts: Article[];
  title?: string;
}) {
  const [activeVideo, setActiveVideo] = useState<Article | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  if (!posts.length) return null;

  const move = (delta: number) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 20 : track.clientWidth;
    track.scrollBy({ left: delta * step, behavior: "smooth" });
  };

  const embedUrl = (url?: string) => {
    if (!url) return "";
    const watchMatch = url.match(/[?&]v=([\w-]+)/);
    if (watchMatch) {
      return `https://www.youtube.com/embed/${watchMatch[1]}?autoplay=1`;
    }
    const shortMatch = url.match(/youtu\.be\/([\w-]+)/);
    if (shortMatch) {
      return `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1`;
    }
    const embedMatch = url.match(/youtube\.com\/embed\/([\w-]+)/);
    if (embedMatch) {
      return `https://www.youtube.com/embed/${embedMatch[1]}?autoplay=1`;
    }
    return url;
  };

  return (
    <section
      style={{
        backgroundImage: 'url("/assets/uploads/2019/09/video-bg-1.jpg")',
      }}
      className="full-news-sec relative w-full bg-[#07151c] bg-center bg-cover bg-no-repeat pt-[46px] pb-5 text-white overflow-x-clip"
    >
      <div className="home-container mx-auto w-full max-w-[1240px] px-[15px]">
        <div className="mb-[38px] flex items-center justify-between pr-[6px]">
          <div className="relative inline-block" style={{ zIndex: 1 }}>
            <h2
              style={{
                fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
              }}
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

          <div
            className="flex items-center gap-2.5"
            role="group"
            aria-label="Controles de videos"
          >
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Video anterior"
              className="w-5 h-5 flex items-center justify-center rounded-[3px] border border-[#dddddd] bg-white !text-[#222222] text-[12px] font-bold leading-none hover:!text-[#009eed] transition-colors cursor-pointer select-none"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Video siguiente"
              className="w-5 h-5 flex items-center justify-center rounded-[3px] border border-[#dddddd] bg-white !text-[#222222] text-[12px] font-bold leading-none hover:!text-[#009eed] transition-colors cursor-pointer select-none"
            >
              ›
            </button>
          </div>
        </div>

        <div className="-ml-[6px] w-full">
          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-[30px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-live="polite"
          >
            {posts.map((article, index) => (
              <div
                key={`${article.slug}-video-${index}`}
                className="shrink-0 basis-full px-px min-[600px]:basis-[calc((100%-20px)/2)] min-[992px]:basis-[calc((100%-40px)/3)] min-[1200px]:basis-[calc((100%-60px)/4)]"
              >
                <button
                  type="button"
                  aria-label={`Reproducir ${article.title}`}
                  onClick={() => setActiveVideo(article)}
                  className="group relative block w-full overflow-hidden bg-[#141414] p-0 border-0 text-left cursor-pointer"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    style={{ aspectRatio: imageAspectRatio(article.image) }}
                    className="block w-full aspect-[5/6] object-cover transition-all duration-500 group-hover:grayscale group-hover:opacity-80"
                  />

                  <span className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-[30px] w-[30px] fill-[#009eed]"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[900px] bg-[#111111] border border-[#2e2e2e] shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#262626]">
              <h3
                style={{
                  fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                }}
                className="!not-italic !font-semibold !text-[16px] !leading-[22px] !text-[#FFFFFF] !m-0 line-clamp-1 pr-4"
              >
                {activeVideo.title}
              </h3>
              <button
                type="button"
                aria-label="Cerrar video"
                onClick={() => setActiveVideo(null)}
                className="w-8 h-8 flex items-center justify-center text-white hover:text-[#009eed] text-[24px] leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="w-full aspect-video bg-black">
              <iframe
                src={embedUrl(activeVideo.video)}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0 block"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
