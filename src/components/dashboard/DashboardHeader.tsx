"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Plus } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/posts": "Posts Management",
  "/dashboard/posts/new": "New Post",
  "/dashboard/categories": "Categories",
  "/dashboard/ads": "Ads Manager",
  "/dashboard/media": "Media Library",
  "/dashboard/settings": "Portal Settings",
};

export function DashboardHeader({ onMenuOpen }: { onMenuOpen: () => void }) {
  const pathname = usePathname();
  const title =
    pageTitles[pathname ?? ""] ??
    (pathname?.startsWith("/dashboard/posts/") ? "Edit Post" : "Dashboard");

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#1f2024] bg-[#0b0b0d]/95 px-4 md:px-6 backdrop-blur">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuOpen}
          className="lg:hidden rounded-lg border border-[#1f2024] bg-zinc-900 p-2 text-zinc-300 hover:text-white"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="!m-0 !text-base md:!text-lg !font-semibold !text-white">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/posts/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#009eed] px-3.5 py-2 text-xs md:text-sm font-semibold text-white hover:bg-[#0086c9] transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Post</span>
        </Link>
      </div>
    </header>
  );
}
