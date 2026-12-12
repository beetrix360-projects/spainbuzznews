"use client";

import { useId, useState, type FormEvent } from "react";
import { Save, X } from "lucide-react";
import { toast } from "sonner";
import { AD_SIZE_PRESETS, POSITION_SIZE_CONFIG } from "@/lib/constants/adSizes";

export type AdSnippetItem = {
  _id: string;
  name: string;
  label: string;
  pageType: "homepage" | "article" | "category" | "website";
  position: string;
  type: "html" | "image" | "video" | "vast";
  templateType:
    | "programmatic"
    | "direct_banner"
    | "direct_video"
    | "vast_preroll"
    | "audio_ad"
    | "native_feed"
    | "legacy";
  code: string;
  mediaUrl?: string;
  url?: string;
  vastTagUrl?: string;
  clickThroughUrl?: string;
  enabled: boolean;
  status: boolean;
  slotSizing?: {
    desktop?: { width: number; height: number; maxWidth?: string; maxHeight?: string };
    tablet?: { width: number; height: number; maxWidth?: string; maxHeight?: string };
    mobile?: { width: number; height: number; maxWidth?: string; maxHeight?: string };
    responsive?: boolean;
    scaleToFit?: boolean;
  };
  appearance?: {
    borderStyle?: "none" | "solid" | "dashed" | "dotted";
    borderWidth?: number;
    borderColor?: string;
    backgroundColor?: string;
    borderRadius?: number;
    boxShadow?: string;
    showLabel?: boolean;
    labelText?: string;
    showCloseButton?: boolean;
    closeButtonPosition?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
    showInfoIcon?: boolean;
    objectFit?: "cover" | "contain" | "fill" | "none";
    mediaScale?: number;
    containerScale?: number;
    padding?: { top?: number; right?: number; bottom?: number; left?: number };
    margin?: { top?: number; right?: number; bottom?: number; left?: number };
  };
  nativeContent?: {
    title?: string;
    excerpt?: string;
    image?: string;
    sponsorLabel?: string;
    sponsorName?: string;
    clickThroughUrl?: string;
    category?: string;
    layout?: "column" | "row";
  };
  trackingPixels?: {
    impression?: string;
    click?: string;
  };
  analytics?: {
    impressions?: number;
    clicks?: number;
    closes?: number;
    ctr?: number;
  };
};

export function AdSnippetEditorModal({
  open,
  pageType,
  position,
  positionName,
  initialAd,
  onClose,
  onSaved,
}: {
  open: boolean;
  pageType: "homepage" | "article" | "category" | "website";
  position: string;
  positionName: string;
  initialAd?: AdSnippetItem | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const posDefaults = POSITION_SIZE_CONFIG[position];
  const isEditing = Boolean(initialAd?._id);
  const generatedNameSuffix = useId().replace(/[^a-zA-Z0-9]/g, "").slice(-4);

  const [name, setName] = useState(
    initialAd?.name ?? `${pageType}-${position}-${generatedNameSuffix}`,
  );
  const [label, setLabel] = useState(initialAd?.label ?? positionName);
  const [templateType, setTemplateType] = useState<AdSnippetItem["templateType"]>(
    initialAd?.templateType ?? "direct_banner",
  );
  const [enabled, setEnabled] = useState(initialAd?.enabled ?? true);
  const [code, setCode] = useState(initialAd?.code ?? "");
  const [mediaUrl, setMediaUrl] = useState(initialAd?.mediaUrl ?? initialAd?.url ?? "");
  const [clickThroughUrl, setClickThroughUrl] = useState(initialAd?.clickThroughUrl ?? "");
  const [vastTagUrl, setVastTagUrl] = useState(initialAd?.vastTagUrl ?? "");
  const [desktopW, setDesktopW] = useState(
    initialAd?.slotSizing?.desktop?.width ?? posDefaults?.desktop.width ?? 728,
  );
  const [desktopH, setDesktopH] = useState(
    initialAd?.slotSizing?.desktop?.height ?? posDefaults?.desktop.height ?? 90,
  );
  const [nativeTitle, setNativeTitle] = useState(initialAd?.nativeContent?.title ?? "");
  const [nativeExcerpt, setNativeExcerpt] = useState(initialAd?.nativeContent?.excerpt ?? "");
  const [nativeImage, setNativeImage] = useState(initialAd?.nativeContent?.image ?? "");
  const [sponsorName, setSponsorName] = useState(initialAd?.nativeContent?.sponsorName ?? "");
  const [showLabel, setShowLabel] = useState(initialAd?.appearance?.showLabel ?? true);
  const [labelText, setLabelText] = useState(initialAd?.appearance?.labelText ?? "Publicidad");
  const [showCloseButton, setShowCloseButton] = useState(
    initialAd?.appearance?.showCloseButton ?? true,
  );
  const [closeButtonPosition, setCloseButtonPosition] = useState<
    "top-right" | "top-left" | "bottom-right" | "bottom-left"
  >(initialAd?.appearance?.closeButtonPosition ?? "top-right");
  const [objectFit, setObjectFit] = useState<"cover" | "contain" | "fill" | "none">(
    initialAd?.appearance?.objectFit ?? "cover",
  );
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Ad name is required.");
      return;
    }

    if (templateType === "direct_banner" && !mediaUrl.trim()) {
      toast.error("Please enter a Banner Image URL.");
      return;
    }

    setSaving(true);
    const legacyType: AdSnippetItem["type"] =
      templateType === "direct_banner"
        ? "image"
        : templateType === "direct_video"
          ? "video"
          : templateType === "vast_preroll"
            ? "vast"
            : "html";

    const payload = {
      name: name.trim(),
      label: label.trim(),
      pageType,
      position,
      type: legacyType,
      templateType,
      enabled,
      status: enabled,
      code,
      mediaUrl,
      url: mediaUrl,
      clickThroughUrl,
      vastTagUrl,
      slotSizing: {
        desktop: {
          ...initialAd?.slotSizing?.desktop,
          width: Number(desktopW) || 728,
          height: Number(desktopH) || 90,
        },
        tablet: { ...posDefaults?.tablet, ...initialAd?.slotSizing?.tablet },
        mobile: { ...posDefaults?.mobile, ...initialAd?.slotSizing?.mobile },
        responsive: true,
        scaleToFit: true,
      },
      appearance: {
        ...initialAd?.appearance,
        showLabel,
        labelText: labelText.trim() || "Publicidad",
        showCloseButton,
        closeButtonPosition,
        objectFit,
        borderRadius: initialAd?.appearance?.borderRadius ?? 8,
      },
      nativeContent:
        templateType === "native_feed"
          ? {
              title: nativeTitle,
              excerpt: nativeExcerpt,
              image: nativeImage,
              sponsorName,
              sponsorLabel: "Patrocinado",
              clickThroughUrl,
            }
          : undefined,
    };

    try {
      const url = isEditing ? `/api/ads/${initialAd!._id}` : "/api/ads";
      const method = isEditing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error ?? "Failed to save ad.");
        return;
      }

      toast.success(isEditing ? "Ad updated in MongoDB." : "Ad created in MongoDB.");
      onSaved();
      onClose();
    } catch {
      toast.error("Network error while saving ad.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl border border-[#1f2024] bg-[#0b0b0d] text-white shadow-2xl my-8">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1f2024]">
          <div>
            <h2 className="!m-0 !text-lg !font-semibold !text-white">
              {isEditing ? "Edit Ad Snippet" : "Create Ad Snippet"}
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              {pageType.toUpperCase()} · {positionName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Ad Name (unique) *</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Display Label</label>
              <input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Ad Format / Template</label>
              <select
                value={templateType}
                onChange={(e) => setTemplateType(e.target.value as AdSnippetItem["templateType"])}
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              >
                <option value="direct_banner">Direct Banner (Image + Link)</option>
                <option value="legacy">HTML / Script Snippet</option>
                <option value="programmatic">Programmatic (GAM / AdSense)</option>
                <option value="direct_video">Direct Video (MP4 / WebM)</option>
                <option value="vast_preroll">VAST / IMA Pre-Roll Tag</option>
                <option value="native_feed">Native Feed Card</option>
              </select>
            </div>

            <div className="flex items-end pb-1.5">
              <label className="flex items-center gap-2.5 text-sm text-zinc-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enabled}
                  onChange={(e) => setEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#009eed]"
                />
                <span>Ad Enabled (Active)</span>
              </label>
            </div>
          </div>

          {(templateType === "direct_banner" || templateType === "direct_video") && (
            <div className="space-y-4 rounded-xl border border-[#1f2024] bg-zinc-950/60 p-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">
                  {templateType === "direct_video" ? "Video URL (MP4/WebM)" : "Banner Image URL"}
                </label>
                <input
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  placeholder="/assets/uploads/2019/09/large-ads.png"
                  className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Click-Through URL</label>
                <input
                  value={clickThroughUrl}
                  onChange={(e) => setClickThroughUrl(e.target.value)}
                  placeholder="https://advertiser.com/campaign"
                  className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
                />
              </div>
            </div>
          )}

          {(templateType === "legacy" || templateType === "programmatic") && (
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">HTML / Script Code</label>
              <textarea
                rows={5}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="<div>...</div> or <script>...</script>"
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-200 focus:border-[#009eed] focus:outline-none"
              />
            </div>
          )}

          {templateType === "vast_preroll" && (
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">VAST Tag URL</label>
              <input
                value={vastTagUrl}
                onChange={(e) => setVastTagUrl(e.target.value)}
                placeholder="https://pubads.g.doubleclick.net/gampad/ads?..."
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              />
            </div>
          )}

          {templateType === "native_feed" && (
            <div className="space-y-3 rounded-xl border border-[#1f2024] bg-zinc-950/60 p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Native Headline</label>
                  <input
                    value={nativeTitle}
                    onChange={(e) => setNativeTitle(e.target.value)}
                    className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Sponsor Name</label>
                  <input
                    value={sponsorName}
                    onChange={(e) => setSponsorName(e.target.value)}
                    className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Native Image URL</label>
                <input
                  value={nativeImage}
                  onChange={(e) => setNativeImage(e.target.value)}
                  className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Click-Through URL</label>
                <input
                  value={clickThroughUrl}
                  onChange={(e) => setClickThroughUrl(e.target.value)}
                  className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Excerpt</label>
                <textarea
                  rows={2}
                  value={nativeExcerpt}
                  onChange={(e) => setNativeExcerpt(e.target.value)}
                  className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="rounded-xl border border-[#1f2024] bg-zinc-950/60 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Desktop Dimensions (px)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {AD_SIZE_PRESETS.slice(0, 5).map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      setDesktopW(preset.width);
                      setDesktopH(preset.height);
                    }}
                    className="rounded border border-[#1f2024] bg-zinc-900 px-2 py-1 text-[11px] text-zinc-300 hover:border-[#009eed] hover:text-white cursor-pointer"
                  >
                    {preset.width}×{preset.height}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Width (px)</label>
                <input
                  type="number"
                  value={desktopW}
                  onChange={(e) => setDesktopW(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-1.5 text-sm text-white focus:border-[#009eed] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Height (px)</label>
                <input
                  type="number"
                  value={desktopH}
                  onChange={(e) => setDesktopH(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-1.5 text-sm text-white focus:border-[#009eed] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showLabel}
                onChange={(e) => setShowLabel(e.target.checked)}
                className="h-4 w-4 accent-[#009eed]"
              />
              <span>Show &quot;Advertisement&quot; label</span>
            </label>
            {showLabel && (
              <input
                value={labelText}
                onChange={(e) => setLabelText(e.target.value)}
                placeholder="Publicidad"
                className="rounded-lg border border-[#1f2024] bg-zinc-950 px-2.5 py-1 text-xs text-white focus:border-[#009eed] focus:outline-none"
              />
            )}
          </div>

          {templateType !== "native_feed" && (
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCloseButton}
                  onChange={(e) => setShowCloseButton(e.target.checked)}
                  className="h-4 w-4 accent-[#009eed]"
                />
                <span>Show close button</span>
              </label>
              {showCloseButton && (
                <label className="flex items-center gap-2 text-xs text-zinc-400">
                  <span>Close button position</span>
                  <select
                    value={closeButtonPosition}
                    onChange={(e) =>
                      setCloseButtonPosition(e.target.value as typeof closeButtonPosition)
                    }
                    className="rounded-lg border border-[#1f2024] bg-zinc-950 px-2.5 py-1 text-xs text-white focus:border-[#009eed] focus:outline-none"
                  >
                    <option value="top-right">Top right</option>
                    <option value="top-left">Top left</option>
                    <option value="bottom-right">Bottom right</option>
                    <option value="bottom-left">Bottom left</option>
                  </select>
                </label>
              )}
              {templateType === "direct_banner" && (
                <label className="flex items-center gap-2 text-xs text-zinc-400">
                  <span>Image fit</span>
                  <select
                    value={objectFit}
                    onChange={(e) => setObjectFit(e.target.value as typeof objectFit)}
                    className="rounded-lg border border-[#1f2024] bg-zinc-950 px-2.5 py-1 text-xs text-white focus:border-[#009eed] focus:outline-none"
                  >
                    <option value="cover">Cover</option>
                    <option value="contain">Contain</option>
                    <option value="fill">Fill</option>
                    <option value="none">Original</option>
                  </select>
                </label>
              )}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#1f2024]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#1f2024] bg-zinc-900 px-4 py-2 text-sm text-zinc-300 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#009eed] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0086c9] disabled:opacity-60 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "Saving…" : isEditing ? "Save Changes" : "Create Ad"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
