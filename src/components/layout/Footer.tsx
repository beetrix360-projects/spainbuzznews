import Link from "next/link";
import { articles, imageAspectRatio, type Article } from "@/data/articles";

const footerArticle = (slug: string, image: string): Article => {
  const source = articles.find((article) => article.slug === slug) ?? articles[0];
  return { ...source, image: `/assets/uploads/${image}` };
};

const recentPosts = [
  footerArticle("if-they-make-a-move-we-will-hit-them-in-the-head", "2019/09/3-760x475.jpg"),
  footerArticle("when-an-unknown-printer-galley", "2019/09/5-760x475.jpg"),
  footerArticle("progressively-maintain-extensive", "2019/09/life-style-760x475.jpg"),
];

const popularPosts = [
  footerArticle("fizz-headlines-strong-showing", "2018/12/19-760x475.jpg"),
  footerArticle("terrorism-concerns-get-tourists", "2018/12/tech2-760x475.jpg"),
  footerArticle("curfew-imposed-after-mosques-attacked", "2018/12/7-760x475.jpg"),
];

const footerSocials = [
  { label: "Facebook", href: "https://www.facebook.com/rstheme/", glyph: "f" },
  { label: "X", href: "https://twitter.com/theme_rs", glyph: "X" },
  { label: "Pinterest", href: "https://www.pinterest.com/", glyph: "P" },
  { label: "Google+", href: "https://www.google.com/", glyph: "G+" },
  { label: "Instagram", href: "https://www.instagram.com/", glyph: "IG" },
];

function FooterHeading({ title }: { title: string }) {
  return (
    <div className="mb-5">
      <div className="relative inline-block pb-2">
        <h3
          style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
          className="!not-italic !font-bold !text-[18px] !leading-[24px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
        >
          {title}
        </h3>
        <span className="block w-[54px] h-[6px] bg-[#009eed]/50 mt-1.5" />
      </div>
    </div>
  );
}

function PostRowList({
  items,
  keyPrefix,
}: {
  items: Article[];
  keyPrefix: string;
}) {
  return (
    <>
      {/* MOBILE VIEW (< md): One post per row -> Image, Title, Date and admin */}
      <div className="flex flex-col gap-6 md:hidden w-full">
        {items.map((article) => (
          <article
            key={`${keyPrefix}-mobile-${article.slug}`}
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

            <h4
              style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
              className="!not-italic !font-semibold !text-[18px] !leading-[25px] !text-[#FFFFFF] !mt-3 !mb-0"
            >
              <Link
                href={`/${article.slug}`}
                className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
              >
                {article.title}
              </Link>
            </h4>

            <div className="mt-1.5 flex items-center gap-4 text-[12px] text-[#b3b3b3]">
              <span className="inline-flex items-center gap-1.5">
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-3 h-3 text-[#9ca3af] shrink-0"
                >
                  <path d="M5 1a1 1 0 0 1 1 1v1h4V2a1 1 0 1 1 2 0v1h1.5A1.5 1.5 0 0 1 15 4.5v9A1.5 1.5 0 0 1 13.5 15h-11A1.5 1.5 0 0 1 1 13.5v-9A1.5 1.5 0 0 1 2.5 3H4V2a1 1 0 0 1 1-1zm8.5 5h-11v7.5a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5V6z" />
                </svg>
                <span>{article.date}</span>
              </span>
              <span>{article.author}</span>
            </div>
          </article>
        ))}
      </div>

      {/* DESKTOP & TABLET VIEW (md+): Untouched horizontal row layout */}
      <ul className="hidden md:flex flex-col gap-4 !m-0 !p-0 list-none">
        {items.map((article) => (
          <li
            key={`${keyPrefix}-${article.slug}`}
            className="flex items-center gap-3.5 group min-w-0"
          >
            <Link
              href={`/${article.slug}`}
              className="w-[100px] h-[63px] lg:w-[125px] lg:h-[78px] shrink-0 overflow-hidden bg-[#181818] block"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            <div className="flex-1 min-w-0">
              <h4
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="!not-italic !font-semibold !text-[15px] !leading-[21px] !text-[#FFFFFF] !m-0 line-clamp-2"
              >
                <Link
                  href={`/${article.slug}`}
                  className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                >
                  {article.title}
                </Link>
              </h4>

              <div className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#b3b3b3]">
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-3 h-3 text-[#9ca3af] shrink-0"
                >
                  <path d="M5 1a1 1 0 0 1 1 1v1h4V2a1 1 0 1 1 2 0v1h1.5A1.5 1.5 0 0 1 15 4.5v9A1.5 1.5 0 0 1 13.5 15h-11A1.5 1.5 0 0 1 1 13.5v-9A1.5 1.5 0 0 1 2.5 3H4V2a1 1 0 0 1 1-1zm8.5 5h-11v7.5a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5V6z" />
                </svg>
                <span>{article.date}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Footer() {
  return (
    <footer
      id="rs-footer"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(6, 6, 6, 0.72), rgba(10, 10, 10, 0.62)), url("/assets/uploads/2019/09/footer-bg.jpg")',
      }}
      className="w-full bg-[#080808] bg-cover bg-center bg-no-repeat text-[#cccccc]"
    >
      {/* Main 3-Column Footer */}
      <div className="max-w-[1240px] mx-auto px-[15px] pt-[53px] pb-[32px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start min-[992px]:min-h-[399px]">
          {/* Column 1: Sobre nosotros */}
          <div className="min-w-0">
            <FooterHeading title="Sobre nosotros" />

            <p
              style={{ fontFamily: 'Roboto, "Roboto Local", Arial, sans-serif' }}
              className="!not-italic my-10 !font-normal !text-[14px] !leading-[22px] !text-[#d1d5db] "
            >
              SpainBuzzToday ofrece información actualizada sobre política, negocios, moda,
              salud, espectáculos, ciencia y deportes con rigor periodístico.
            </p>

            <ul className="flex flex-col gap-2.5 mt-4 !m-0 !p-0 list-none text-[13.5px] text-[#d1d5db]">
              <li className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-white shrink-0"
                >
                  <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm4.9 6h-2.1a11.3 11.3 0 0 0-1-3.6A5 5 0 0 1 12.9 7zM8 2.2c.5.8 1 2 1.2 3.8H6.8C7 4.2 7.5 3 8 2.2zM6.2 3.4A11.3 11.3 0 0 0 5.2 7H3.1a5 5 0 0 1 3.1-3.6zM2.1 8h3.2c.1 1.4.4 2.7.9 3.8A5 5 0 0 1 2.1 8zM8 13.8c-.5-.8-1-2-1.2-3.8h2.4c-.2 1.8-.7 3-1.2 3.8zm1.8-2c.5-1.1.8-2.4.9-3.8h3.2a5 5 0 0 1-4.1 3.8z" />
                </svg>
                <span>Los Ángeles, California, EE. UU.</span>
              </li>

              <li className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-white shrink-0"
                >
                  <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58L3.654 1.328z" />
                </svg>
                <a
                  href="tel:+18881234567"
                  className="!text-[#d1d5db] hover:!text-[#009eed] transition-colors"
                >
                  (888) 123-4567
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-white shrink-0"
                >
                  <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-.5a.5.5 0 0 0-.5.5v.217l6.5 4.063 6.5-4.063V4a.5.5 0 0 0-.5-.5H2zm12.5 2.4-6.235 3.897a.5.5 0 0 1-.53 0L1.5 5.9V12a.5.5 0 0 0 .5.5h12a.5.5 0 0 0 .5-.5V5.9z" />
                </svg>
                <a
                  href="mailto:support@rstheme.com"
                  className="!text-[#d1d5db] hover:!text-[#009eed] transition-colors"
                >
                  support@rstheme.com
                </a>
              </li>
            </ul>

            <ul className="flex items-center gap-2.5 mt-6  !p-0 list-none">
              {footerSocials.map((social) => (
                <li key={social.label} className="!m-0 !p-0">
                  <a
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-full bg-[#1f1f1f]/90 hover:bg-[#009eed] !text-[#FFFFFF] text-[12px] font-bold flex items-center justify-center transition-colors"
                  >
                    <span aria-hidden="true">{social.glyph}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Noticias recientes */}
          <div className="min-w-0">
            <FooterHeading title="Noticias recientes" />
            <PostRowList items={recentPosts} keyPrefix="footer-recent" />
          </div>

          {/* Column 3: Noticias populares */}
          <div className="min-w-0">
            <FooterHeading title="Noticias populares" />
            <PostRowList items={popularPosts} keyPrefix="footer-popular" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1e1e1e] bg-black/35">
        <div className="max-w-[1240px] mx-auto min-h-[67px] px-[15px] py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center shrink-0">
            <img
              src="/assets/uploads/2019/09/logo-light.png"
              alt="SpainBuzzToday"
              className="h-7 w-auto block object-contain"
            />
          </Link>

          <p
            style={{ fontFamily: 'Roboto, "Roboto Local", Arial, sans-serif' }}
            className="!not-italic !font-normal !text-[12.5px] !text-[#d1d5db] !m-0 text-center sm:text-right"
          >
            &copy; 2026 SpainBuzzToday. Todos los derechos reservados. Desarrollado y diseñado por{" "}
            <a
              href="https://rstheme.com"
              target="_blank"
              rel="noreferrer"
              className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
            >
              RSTheme
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}