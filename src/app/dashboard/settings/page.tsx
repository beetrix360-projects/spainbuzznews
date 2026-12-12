"use client";

import { useState, type FormEvent } from "react";
import { Database, Save } from "lucide-react";
import { toast } from "sonner";
import { useDashboard } from "@/components/dashboard/DashboardStore";

export default function DashboardSettingsPage() {
  const { settings, updateSettings } = useDashboard();
  const [siteTitle, setSiteTitle] = useState(settings.siteTitle);
  const [siteDescription, setSiteDescription] = useState(settings.siteDescription);
  const [breakingTickerEnabled, setBreakingTickerEnabled] = useState(settings.breakingTickerEnabled);
  const [commentsEnabled, setCommentsEnabled] = useState(settings.commentsEnabled);
  const [articlesPerPage, setArticlesPerPage] = useState(settings.articlesPerPage);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    updateSettings({
      siteTitle: siteTitle.trim(),
      siteDescription: siteDescription.trim(),
      breakingTickerEnabled,
      commentsEnabled,
      articlesPerPage: Number(articlesPerPage) || 12,
    });
    toast.success("Settings saved (local mode).");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5 space-y-5"
      >
        <h2 className="!m-0 !text-base !font-semibold !text-white">General Portal Settings</h2>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">Site Title</label>
          <input
            value={siteTitle}
            onChange={(e) => setSiteTitle(e.target.value)}
            className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">Meta Description (SEO)</label>
          <textarea
            rows={3}
            value={siteDescription}
            onChange={(e) => setSiteDescription(e.target.value)}
            className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5">Posts per page in archives</label>
          <input
            type="number"
            min={4}
            max={48}
            value={articlesPerPage}
            onChange={(e) => setArticlesPerPage(Number(e.target.value))}
            className="w-32 rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
          />
        </div>

        <div className="space-y-3 pt-2">
          <label className="flex items-center gap-3 text-sm text-zinc-200 cursor-pointer">
            <input
              type="checkbox"
              checked={breakingTickerEnabled}
              onChange={(e) => setBreakingTickerEnabled(e.target.checked)}
              className="h-4 w-4 accent-[#009eed]"
            />
            <span>Show Breaking News ticker in header</span>
          </label>

          <label className="flex items-center gap-3 text-sm text-zinc-200 cursor-pointer">
            <input
              type="checkbox"
              checked={commentsEnabled}
              onChange={(e) => setCommentsEnabled(e.target.checked)}
              className="h-4 w-4 accent-[#009eed]"
            />
            <span>Enable comments section on articles</span>
          </label>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#009eed] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0086c9] transition-colors cursor-pointer"
        >
          <Save className="h-4 w-4" />
          <span>Save changes</span>
        </button>
      </form>

      <aside className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5 space-y-4 h-fit">
        <div className="flex items-center gap-2 text-emerald-400">
          <Database className="h-5 w-5" />
          <h2 className="!m-0 !text-base !font-semibold !text-white">Database Connected</h2>
        </div>
        <p className="text-xs leading-relaxed text-zinc-400">
          The dashboard is connected to <strong className="text-zinc-200">MongoDB Atlas</strong> (<code className="text-zinc-200">darpan_news_dev</code>).
        </p>
        <p className="text-xs leading-relaxed text-zinc-400">
          All posts, categories, and settings changes are persisted via authenticated API routes (<code className="text-zinc-200">/api/*</code>).
        </p>
      </aside>
    </div>
  );
}
