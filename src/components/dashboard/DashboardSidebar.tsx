"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  Database,
  ExternalLink,
  FilePlus2,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Newspaper,
  Settings,
  X,
} from "lucide-react";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard, exact: true },
  { label: "Posts", href: "/dashboard/posts", icon: Newspaper, exact: true },
  { label: "New Post", href: "/dashboard/posts/new", icon: FilePlus2, exact: true },
  { label: "Categories", href: "/dashboard/categories", icon: FolderKanban, exact: true },
  { label: "Ads Manager", href: "/dashboard/ads", icon: Megaphone, exact: true },
  { label: "Media", href: "/dashboard/media", icon: ImageIcon, exact: true },
  { label: "Settings", href: "/dashboard/settings", icon: Settings, exact: true },
];

export function DashboardSidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0b0b0d] border-r border-[#1f2024] text-white">
      <div className="flex h-16 items-center justify-between px-5 border-b border-[#1f2024]">
        <Link href="/dashboard" className="flex items-center gap-2.5 text-white no-underline">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#009eed] text-sm font-bold text-white">
            D
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-wide text-white">Darpan CMS</span>
            <span className="block text-[11px] text-zinc-400">Editorial Panel</span>
          </div>
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden rounded-md p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto" aria-label="Dashboard menu">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-[#009eed]/15 text-[#009eed] border border-[#009eed]/30"
                  : "text-zinc-300 hover:bg-zinc-900 hover:text-white border border-transparent"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#1f2024] p-4 space-y-3">
        <div className="rounded-lg bg-zinc-900/90 border border-[#1f2024] p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <Database className="h-3.5 w-3.5 shrink-0" />
            <span>MongoDB Connected</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-zinc-400 truncate">
            {session?.user?.email ? `Signed in as ${session.user.email}` : "Database active (darpan_news_dev)"}
          </p>
        </div>

        <Link
          href="/"
          className="flex items-center justify-between rounded-lg border border-[#1f2024] bg-zinc-900/60 px-3 py-2 text-xs font-medium text-zinc-200 hover:border-[#009eed] hover:text-white transition-colors"
        >
          <span>View Public Site</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/auth/signin" })}
          className="w-full flex items-center justify-between rounded-lg border border-[#1f2024] bg-zinc-900/60 px-3 py-2 text-xs font-medium text-zinc-300 hover:border-red-500/50 hover:text-red-400 transition-colors cursor-pointer"
        >
          <span>Sign Out</span>
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] h-full">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
