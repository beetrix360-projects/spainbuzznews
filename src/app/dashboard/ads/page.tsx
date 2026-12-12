"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Eye,
  Megaphone,
  Pencil,
  Plus,
  Power,
  PowerOff,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { POSITION_SIZE_CONFIG } from "@/lib/constants/adSizes";
import {
  AdSnippetEditorModal,
  type AdSnippetItem,
} from "@/components/dashboard/AdSnippetEditorModal";
import { AdPreviewModal } from "@/components/dashboard/AdPreviewModal";

type PageType = "homepage" | "article" | "category" | "website";

const PAGE_CONFIG: {
  type: PageType;
  label: string;
  description: string;
  positions: { id: string; name: string; description: string }[];
}[] = [
  {
    type: "homepage",
    label: "Homepage",
    description: "Ad placements on the main portal homepage",
    positions: [
      {
        id: "top-leaderboard",
        name: `Top Leaderboard (${POSITION_SIZE_CONFIG["top-leaderboard"]?.label ?? "728×90"})`,
        description: "Above the fold, highest visibility",
      },
      {
        id: "between-sections-banner",
        name: `Between Sections Banner (${POSITION_SIZE_CONFIG["between-sections-banner"]?.label ?? "728×90"})`,
        description: "Horizontal banner between homepage sections",
      },
      {
        id: "sidebar-sticky",
        name: `Sidebar Sticky (${POSITION_SIZE_CONFIG["sidebar-sticky"]?.label ?? "300×600"})`,
        description: "Homepage sidebar, follows scroll",
      },
      {
        id: "in-feed-1",
        name: `In-Feed Native 1 (${POSITION_SIZE_CONFIG["in-feed-1"]?.label ?? "360×400"})`,
        description: "Trending section native card",
      },
      {
        id: "in-feed-2",
        name: `In-Feed Native 2 (${POSITION_SIZE_CONFIG["in-feed-2"]?.label ?? "360×400"})`,
        description: "Latest news native card",
      },
      {
        id: "sticky-footer",
        name: `Sticky Footer (${POSITION_SIZE_CONFIG["sticky-footer"]?.label ?? "970×90"})`,
        description: "Persistent bottom banner",
      },
    ],
  },
  {
    type: "article",
    label: "Article Page",
    description: "Ad placements on individual article pages",
    positions: [
      {
        id: "top-leaderboard",
        name: `Top Leaderboard (${POSITION_SIZE_CONFIG["top-leaderboard"]?.label ?? "728×90"})`,
        description: "Above article header",
      },
      {
        id: "atf-rectangle",
        name: `ATF Rectangle (${POSITION_SIZE_CONFIG["atf-rectangle"]?.label ?? "336×280"})`,
        description: "High-value sidebar/top rectangle",
      },
      {
        id: "in-content-1",
        name: `In-Content 1 (${POSITION_SIZE_CONFIG["in-content-1"]?.label ?? "336×280"})`,
        description: "Inside article body (top)",
      },
      {
        id: "in-content-2",
        name: `In-Content 2 (${POSITION_SIZE_CONFIG["in-content-2"]?.label ?? "336×280"})`,
        description: "Inside article body (lower)",
      },
      {
        id: "sidebar-sticky",
        name: `Sidebar Sticky (${POSITION_SIZE_CONFIG["sidebar-sticky"]?.label ?? "300×600"})`,
        description: "Article sidebar sticky unit",
      },
      {
        id: "related-overlay",
        name: `Related Posts Card (${POSITION_SIZE_CONFIG["related-overlay"]?.label ?? "360×400"})`,
        description: "Native ad in related articles",
      },
    ],
  },
  {
    type: "category",
    label: "Category Page",
    description: "Ad placements on category archive pages",
    positions: [
      {
        id: "top-leaderboard",
        name: `Top Leaderboard (${POSITION_SIZE_CONFIG["top-leaderboard"]?.label ?? "728×90"})`,
        description: "Above category header",
      },
      {
        id: "in-feed-1",
        name: `In-Feed Native (${POSITION_SIZE_CONFIG["in-feed-1"]?.label ?? "360×400"})`,
        description: "Mixed into category grid",
      },
      {
        id: "sidebar-sticky",
        name: `Sidebar Sticky (${POSITION_SIZE_CONFIG["sidebar-sticky"]?.label ?? "300×600"})`,
        description: "Category sidebar unit",
      },
      {
        id: "bottom-leaderboard",
        name: `Bottom Leaderboard (${POSITION_SIZE_CONFIG["bottom-leaderboard"]?.label ?? "728×90"})`,
        description: "Below category pagination",
      },
    ],
  },
  {
    type: "website",
    label: "Website (Global)",
    description: "Site-wide fallback and global placements",
    positions: [
      {
        id: "top-leaderboard",
        name: `Global Header Banner (${POSITION_SIZE_CONFIG["top-leaderboard"]?.label ?? "728×90"})`,
        description: "Applies across all pages",
      },
      {
        id: "sticky-footer",
        name: `Global Sticky Footer (${POSITION_SIZE_CONFIG["sticky-footer"]?.label ?? "970×90"})`,
        description: "Persistent site-wide footer unit",
      },
    ],
  },
];

export default function DashboardAdsPage() {
  const [ads, setAds] = useState<AdSnippetItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<PageType | "all">("homepage");
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [editorState, setEditorState] = useState<{
    open: boolean;
    pageType: PageType;
    position: string;
    positionName: string;
    initialAd?: AdSnippetItem | null;
  } | null>(null);

  const [previewAd, setPreviewAd] = useState<AdSnippetItem | null>(null);

  const loadAds = useCallback(async () => {
    try {
      const res = await fetch("/api/ads");
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.items)) {
        setAds(data.items);
      }
    } catch {
      toast.error("Failed to load ads from MongoDB.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAds();
  }, [loadAds]);

  const handleToggle = async (ad: AdSnippetItem) => {
    const nextEnabled = !ad.enabled;
    const res = await fetch(`/api/ads/${ad._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: nextEnabled, status: nextEnabled }),
    });
    if (!res.ok) {
      toast.error("Failed to update ad status.");
      return;
    }
    toast.success(nextEnabled ? `Ad "${ad.name}" enabled.` : `Ad "${ad.name}" paused.`);
    loadAds();
  };

  const handleDelete = async (ad: AdSnippetItem) => {
    const res = await fetch(`/api/ads/${ad._id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete ad.");
      return;
    }
    toast.success(`Ad "${ad.name}" deleted from MongoDB.`);
    setSelectedIds((prev) => prev.filter((id) => id !== ad._id));
    loadAds();
  };

  const handleBulkAction = async (action: "enable" | "disable" | "delete") => {
    if (selectedIds.length === 0) return;
    const res = await fetch("/api/ads/bulk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: selectedIds, action }),
    });
    if (!res.ok) {
      toast.error("Bulk action failed.");
      return;
    }
    toast.success(`Bulk ${action} applied to ${selectedIds.length} ad(s).`);
    setSelectedIds([]);
    loadAds();
  };

  const stats = useMemo(() => {
    const total = ads.length;
    const active = ads.filter((a) => a.enabled).length;
    const impressions = ads.reduce((sum, a) => sum + (a.analytics?.impressions ?? 0), 0);
    const clicks = ads.reduce((sum, a) => sum + (a.analytics?.clicks ?? 0), 0);
    return { total, active, impressions, clicks };
  }, [ads]);

  const currentPageConfig = PAGE_CONFIG.find((p) => p.type === activeTab);
  const q = search.trim().toLowerCase();

  const filteredAllAds = useMemo(() => {
    if (!q) return ads;
    return ads.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.position.toLowerCase().includes(q) ||
        a.pageType.toLowerCase().includes(q),
    );
  }, [ads, q]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-4">
          <div className="text-xs uppercase tracking-wider text-zinc-400">Total Ads</div>
          <div className="mt-2 text-2xl font-bold text-white">{stats.total}</div>
        </div>
        <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-4">
          <div className="text-xs uppercase tracking-wider text-zinc-400">Active</div>
          <div className="mt-2 text-2xl font-bold text-emerald-400">{stats.active}</div>
        </div>
        <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-4">
          <div className="text-xs uppercase tracking-wider text-zinc-400">Impressions</div>
          <div className="mt-2 text-2xl font-bold text-white">
            {stats.impressions.toLocaleString("en-US")}
          </div>
        </div>
        <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-4">
          <div className="text-xs uppercase tracking-wider text-zinc-400">Clicks</div>
          <div className="mt-2 text-2xl font-bold text-[#009eed]">
            {stats.clicks.toLocaleString("en-US")}
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {PAGE_CONFIG.map((tab) => (
            <button
              key={tab.type}
              type="button"
              onClick={() => setActiveTab(tab.type)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === tab.type
                  ? "bg-[#009eed] text-white"
                  : "border border-[#1f2024] bg-[#0b0b0d] text-zinc-300 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === "all"
                ? "bg-[#009eed] text-white"
                : "border border-[#1f2024] bg-[#0b0b0d] text-zinc-300 hover:text-white"
            }`}
          >
            All Ads ({ads.length})
          </button>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter slots or ad names…"
            className="w-full rounded-lg border border-[#1f2024] bg-[#0b0b0d] pl-9 pr-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
          />
        </div>
      </div>

      {loading ? (
        <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-8 text-center text-sm text-zinc-400">
          Loading ad placements from MongoDB…
        </div>
      ) : activeTab === "all" ? (
        <section className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] overflow-hidden">
          {selectedIds.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/90 px-5 py-3 border-b border-[#1f2024]">
              <span className="text-xs font-medium text-zinc-300">
                {selectedIds.length} selected
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleBulkAction("enable")}
                  className="rounded border border-[#1f2024] bg-zinc-950 px-3 py-1 text-xs text-emerald-400 hover:border-emerald-500/50 cursor-pointer"
                >
                  Enable
                </button>
                <button
                  type="button"
                  onClick={() => handleBulkAction("disable")}
                  className="rounded border border-[#1f2024] bg-zinc-950 px-3 py-1 text-xs text-amber-400 hover:border-amber-500/50 cursor-pointer"
                >
                  Pause
                </button>
                <button
                  type="button"
                  onClick={() => handleBulkAction("delete")}
                  className="rounded border border-[#1f2024] bg-zinc-950 px-3 py-1 text-xs text-red-400 hover:border-red-500/50 cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900/70 text-xs uppercase text-zinc-400 border-b border-[#1f2024]">
                <tr>
                  <th className="px-4 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={
                        filteredAllAds.length > 0 &&
                        selectedIds.length === filteredAllAds.length
                      }
                      onChange={(e) =>
                        setSelectedIds(
                          e.target.checked ? filteredAllAds.map((a) => a._id) : [],
                        )
                      }
                      className="h-4 w-4 accent-[#009eed]"
                    />
                  </th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Page</th>
                  <th className="px-4 py-3 font-medium">Position</th>
                  <th className="px-4 py-3 font-medium">Format</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1f2024]">
                {filteredAllAds.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-zinc-400">
                      No ads created yet. Switch to a page tab to create your first ad placement.
                    </td>
                  </tr>
                ) : (
                  filteredAllAds.map((ad) => (
                    <tr key={ad._id} className="hover:bg-zinc-900/40">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(ad._id)}
                          onChange={(e) =>
                            setSelectedIds((prev) =>
                              e.target.checked
                                ? [...prev, ad._id]
                                : prev.filter((id) => id !== ad._id),
                            )
                          }
                          className="h-4 w-4 accent-[#009eed]"
                        />
                      </td>
                      <td className="px-4 py-3 font-medium text-white">{ad.name}</td>
                      <td className="px-4 py-3 text-xs uppercase text-zinc-400">{ad.pageType}</td>
                      <td className="px-4 py-3 font-mono text-xs text-zinc-300">{ad.position}</td>
                      <td className="px-4 py-3 text-xs text-zinc-400">{ad.templateType}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded px-2 py-0.5 text-[11px] font-semibold ${
                            ad.enabled
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "bg-zinc-800 text-zinc-400"
                          }`}
                        >
                          {ad.enabled ? "Active" : "Paused"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPreviewAd(ad)}
                            className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
                            title="Preview"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditorState({
                                open: true,
                                pageType: ad.pageType,
                                position: ad.position,
                                positionName: ad.label || ad.position,
                                initialAd: ad,
                              })
                            }
                            className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
                            title="Edit"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggle(ad)}
                            className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-[#009eed] cursor-pointer"
                            title={ad.enabled ? "Pause" : "Enable"}
                          >
                            {ad.enabled ? (
                              <PowerOff className="h-4 w-4" />
                            ) : (
                              <Power className="h-4 w-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(ad)}
                            className="rounded p-1.5 text-zinc-400 hover:bg-red-950/60 hover:text-red-400 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        currentPageConfig && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="!m-0 !text-base !font-semibold !text-white">
                  {currentPageConfig.label} Placements
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">{currentPageConfig.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentPageConfig.positions
                .filter(
                  (pos) =>
                    !q ||
                    pos.name.toLowerCase().includes(q) ||
                    pos.id.toLowerCase().includes(q),
                )
                .map((pos) => {
                  const slotAds = ads.filter(
                    (a) => a.pageType === currentPageConfig.type && a.position === pos.id,
                  );

                  return (
                    <div
                      key={pos.id}
                      className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <Megaphone className="h-4 w-4 text-[#009eed] shrink-0" />
                            <h3 className="!m-0 !text-sm !font-semibold !text-white">
                              {pos.name}
                            </h3>
                          </div>
                          <p className="text-xs text-zinc-400 mt-1">{pos.description}</p>
                          <span className="inline-block mt-1.5 font-mono text-[11px] text-zinc-500">
                            slot: {pos.id}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setEditorState({
                              open: true,
                              pageType: currentPageConfig.type,
                              position: pos.id,
                              positionName: pos.name,
                              initialAd: null,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-[#009eed] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0086c9] shrink-0 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Ad</span>
                        </button>
                      </div>

                      {slotAds.length === 0 ? (
                        <div className="rounded-lg border border-dashed border-[#1f2024] bg-zinc-950/50 px-4 py-3 text-xs text-zinc-500">
                          No ad assigned to this slot yet.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {slotAds.map((ad) => (
                            <div
                              key={ad._id}
                              className="flex items-center justify-between gap-3 rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-semibold text-white truncate">
                                    {ad.name}
                                  </span>
                                  <span
                                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                      ad.enabled
                                        ? "bg-emerald-500/15 text-emerald-400"
                                        : "bg-zinc-800 text-zinc-400"
                                    }`}
                                  >
                                    {ad.enabled ? "Active" : "Paused"}
                                  </span>
                                </div>
                                <div className="text-[11px] text-zinc-500 mt-0.5">
                                  {ad.templateType} · {ad.slotSizing?.desktop?.width ?? 728}×
                                  {ad.slotSizing?.desktop?.height ?? 90}
                                </div>
                              </div>

                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => setPreviewAd(ad)}
                                  className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
                                  title="Preview"
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditorState({
                                      open: true,
                                      pageType: ad.pageType,
                                      position: ad.position,
                                      positionName: pos.name,
                                      initialAd: ad,
                                    })
                                  }
                                  className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
                                  title="Edit"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggle(ad)}
                                  className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-[#009eed] cursor-pointer"
                                  title={ad.enabled ? "Pause" : "Enable"}
                                >
                                  {ad.enabled ? (
                                    <PowerOff className="h-3.5 w-3.5" />
                                  ) : (
                                    <Power className="h-3.5 w-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(ad)}
                                  className="rounded p-1.5 text-zinc-400 hover:bg-red-950/60 hover:text-red-400 cursor-pointer"
                                  title="Delete"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )
      )}

      {editorState?.open && (
        <AdSnippetEditorModal
          open={editorState.open}
          pageType={editorState.pageType}
          position={editorState.position}
          positionName={editorState.positionName}
          initialAd={editorState.initialAd}
          onClose={() => setEditorState(null)}
          onSaved={loadAds}
        />
      )}

      <AdPreviewModal ad={previewAd} onClose={() => setPreviewAd(null)} />
    </div>
  );
}
