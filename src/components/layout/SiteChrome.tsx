"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LiveAdSlot } from "@/components/shared/LiveAdSlot";

type AdPageType = "homepage" | "article" | "category" | "website";

const websiteRoutes = new Set([
  "/about",
  "/contact",
  "/gallery-style-1",
  "/gallery-style-2",
  "/gallery-style-3",
  "/not-found",
  "/privacy",
  "/terms",
  "/dmca",
  "/advertise",
]);

function getAdPageType(pathname: string): AdPageType {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/" || path === "/home-two" || path === "/home-three") {
    return "homepage";
  }

  if (
    path === "/blog" ||
    path === "/search" ||
    path === "/author" ||
    path.startsWith("/category/") ||
    path.startsWith("/tag/") ||
    path.startsWith("/author/")
  ) {
    return "category";
  }

  if (websiteRoutes.has(path)) {
    return "website";
  }

  if (path.startsWith("/news/") || path.split("/").filter(Boolean).length === 1) {
    return "article";
  }

  return "website";
}

export function SiteChrome({
  header,
  footer,
  scrollTop,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  scrollTop: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isIsolatedRoute =
    pathname?.startsWith("/dashboard") || pathname?.startsWith("/auth");
  const pageType = getAdPageType(pathname ?? "/");

  if (isIsolatedRoute) {
    return <>{children}</>;
  }

  return (
    <>
      {header}
      <LiveAdSlot
        pageType={pageType}
        position="top-leaderboard"
        className="site-container flex flex-col items-center !pt-5 !pb-1"
        imgClassName="mx-auto max-w-full h-auto block"
      />
      <main className="site-main">{children}</main>
      {footer}
      <LiveAdSlot
        pageType={pageType}
        position="sticky-footer"
        className="fixed inset-x-0 bottom-0 z-[1000] flex max-h-[120px] flex-col items-center justify-center overflow-hidden bg-transparent px-2 py-1 shadow-[0_-8px_24px_rgba(0,0,0,0.35)]"
        imgClassName="mx-auto max-h-[90px] max-w-full object-contain"
      />
      {scrollTop}
    </>
  );
}
