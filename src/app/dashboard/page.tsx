"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Eye, FolderKanban, MessageSquare, Newspaper, Pencil, ExternalLink } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDashboard } from "@/components/dashboard/DashboardStore";

export default function DashboardOverviewPage() {
  const { posts, categories } = useDashboard();

  const stats = useMemo(() => {
    const totalViews = posts.reduce((acc, item) => acc + item.views, 0);
    const totalComments = posts.reduce((acc, item) => acc + item.comments, 0);
    return {
      totalPosts: posts.length,
      totalViews,
      totalCategories: categories.length,
      totalComments,
    };
  }, [posts, categories]);

  const categoryChartData = useMemo(() => {
    const map = new Map<string, { name: string; noticias: number; vistas: number }>();
    for (const cat of categories) {
      map.set(cat.slug, { name: cat.name, noticias: 0, vistas: 0 });
    }
    for (const post of posts) {
      const entry = map.get(post.category);
      if (entry) {
        entry.noticias += 1;
        entry.vistas += post.views;
      }
    }
    return Array.from(map.values())
      .filter((item) => item.noticias > 0)
      .sort((a, b) => b.vistas - a.vistas)
      .slice(0, 8);
  }, [posts, categories]);

  const trendChartData = useMemo(
    () => [
      { mes: "Jul", vistas: 18400, noticias: 12 },
      { mes: "Aug", vistas: 24200, noticias: 15 },
      { mes: "Sep", vistas: 31500, noticias: 19 },
      { mes: "Oct", vistas: 28900, noticias: 17 },
      { mes: "Nov", vistas: 36400, noticias: 22 },
      { mes: "Dec", vistas: stats.totalViews > 0 ? Math.round(stats.totalViews / 6) : 39000, noticias: posts.length },
    ],
    [stats.totalViews, posts.length],
  );

  const recentPosts = useMemo(() => posts.slice(0, 6), [posts]);

  const cards = [
    {
      label: "Total Posts",
      value: stats.totalPosts.toLocaleString("en-US"),
      icon: Newspaper,
      hint: "Published in catalog",
    },
    {
      label: "Total Views",
      value: stats.totalViews.toLocaleString("en-US"),
      icon: Eye,
      hint: "Accumulated reads",
    },
    {
      label: "Active Categories",
      value: stats.totalCategories.toLocaleString("en-US"),
      icon: FolderKanban,
      hint: "Portal sections",
    },
    {
      label: "Comments",
      value: stats.totalComments.toLocaleString("en-US"),
      icon: MessageSquare,
      hint: "Recorded interactions",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  {card.label}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#009eed]/15 text-[#009eed]">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 text-2xl font-bold text-white">{card.value}</div>
              <p className="mt-1 text-xs text-zinc-400">{card.hint}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <section className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5">
          <div className="mb-4">
            <h2 className="!m-0 !text-base !font-semibold !text-white">
              Views by Category
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Reading performance across main sections
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2024" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111114",
                    border: "1px solid #1f2024",
                    borderRadius: "8px",
                    color: "#ffffff",
                  }}
                />
                <Bar dataKey="vistas" name="Views" fill="#009eed" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5">
          <div className="mb-4">
            <h2 className="!m-0 !text-base !font-semibold !text-white">
              Audience Growth
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Estimated monthly reading trend across the portal
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendChartData} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
                <defs>
                  <linearGradient id="darpanViewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#009eed" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#009eed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2024" />
                <XAxis dataKey="mes" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111114",
                    border: "1px solid #1f2024",
                    borderRadius: "8px",
                    color: "#ffffff",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="vistas"
                  name="Views"
                  stroke="#009eed"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#darpanViewsGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1f2024]">
          <div>
            <h2 className="!m-0 !text-base !font-semibold !text-white">Recent Posts</h2>
            <p className="text-xs text-zinc-400 mt-0.5">Latest articles registered in the system</p>
          </div>
          <Link
            href="/dashboard/posts"
            className="text-xs font-semibold text-[#009eed] hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900/70 text-xs uppercase text-zinc-400">
              <tr>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Views</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2024]">
              {recentPosts.map((post) => (
                <tr key={post.slug} className="hover:bg-zinc-900/40">
                  <td className="px-5 py-3.5 font-medium text-white max-w-md truncate">
                    {post.title}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      style={{ backgroundColor: post.categoryColor }}
                      className="inline-block rounded px-2 py-0.5 text-[11px] font-semibold uppercase text-white"
                    >
                      {post.categoryName}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-zinc-400 whitespace-nowrap">{post.date}</td>
                  <td className="px-5 py-3.5 text-zinc-300">{post.views.toLocaleString("en-US")}</td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/dashboard/posts/${post.slug}`}
                        className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/${post.slug}`}
                        className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-[#009eed]"
                        title="View on site"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
