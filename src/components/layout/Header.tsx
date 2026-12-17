"use client";

import "./header.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type KeyboardEvent } from "react";
import { articles } from "@/data/articles";
import { TopBar } from "./TopBar";
import { Navbar } from "./Navbar";

const breakingSlugs = [
  "china-strikes-back-at-us-only-five-on-centuries",
  "super-shiffrin-ends-2018-with-double",
  "small-parties-back-junta-chief-to-stay-in-power-2",
  "millions-vote-in-philippine-elections",
];

const breakingArticles = breakingSlugs
  .map((slug) => articles.find((article) => article.slug === slug))
  .filter((article): article is (typeof articles)[number] => Boolean(article));

const headerSocials = [
  { label: "Facebook", icon: "fa-facebook-f", href: "https://www.facebook.com/rstheme/" },
  { label: "X", icon: "fa-x-twitter", href: "https://twitter.com/theme_rs" },
  { label: "Pinterest", icon: "fa-pinterest-p", href: "https://www.pinterest.com/" },
  { label: "Google+", icon: "fa-google-plus-g", href: "https://www.google.com/" },
];

export function Header() {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 190);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = searchOpen || drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen, drawerOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const closeSearchOnKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSearchOpen(false);
    }
  };

  return (
    <header id="rs-header" className="header-style4">
      <div
        className={`sticky_form${searchOpen ? " open" : ""}`}
        aria-hidden={!searchOpen}
        hidden={!searchOpen}
        style={{ display: searchOpen ? "block" : "none" }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSearchOpen(false);
        }}
      >
        <div
          className="sticky_search close-search"
          role="button"
          tabIndex={0}
          aria-label="Cerrar búsqueda"
          onClick={() => setSearchOpen(false)}
          onKeyDown={closeSearchOnKey}
        >
          <i className="darpanicon-cross" aria-hidden="true" />
        </div>
        <form
          role="search"
          className="bs-search search-form"
          action="/search"
          method="get"
          onSubmit={(event) => {
            event.preventDefault();
            router.push(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search");
            setSearchOpen(false);
          }}
        >
          <div className="search-wrap">
            <label className="screen-reader-text" htmlFor="header-search">Buscar:</label>
            <input
              id="header-search"
              type="search"
              placeholder="Buscar…"
              name="s"
              className="search-input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit" value="Buscar" aria-label="Buscar">
              <i className="darpanicon-search" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>

      <div className={`header-inner menu-sticky${sticky ? " sticky" : ""}`}>
        <TopBar articles={breakingArticles} />

        <div className="menu-area" style={{ backgroundImage: 'url("/images/uploads/2019/09/header-bg.jpg")' }}>
          <div className="table_row">
            <div className="header-logo">
              <div className="container">
                <div className="row-table">
                  <div className="col-cell">
                    <div className="toolbar-contact">
                      <ul className="rs-contact-info">
                        <li className="top-date-4">
                          <i className="fa fa-calendar-days" aria-hidden="true" />
                          lunes, 30 de noviembre de 2026
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-cell">
                    <div className="logo-area">
                      <Link href="/" rel="home">
                        <img style={{ maxHeight: 32 }} src="/images/uploads/2019/09/logo-light-1.png" alt="SpainBuzzToday" />
                      </Link>
                    </div>
                    <div className="logo-area sticky-logo">
                      <Link href="/" rel="home">
                        <img src="/images/uploads/2019/09/logo.png" alt="SpainBuzzToday" />
                      </Link>
                    </div>
                  </div>
                  <div className="col-cell">
                    <div className="toolbar-sl-share">
                      <ul className="clearfix">
                        {headerSocials.map((social) => (
                          <li key={social.label}>
                            <a href={social.href} aria-label={social.label} target="_blank" rel="noreferrer">
                              <i className={`fab ${social.icon}`} aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Navbar
              sticky={sticky}
              drawerOpen={drawerOpen}
              onSearchOpen={() => setSearchOpen(true)}
              onMenuOpen={() => setDrawerOpen(true)}
              onMenuClose={() => setDrawerOpen(false)}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
