"use client";

import { useState } from "react";
import { Monitor, Smartphone, Tablet, X } from "lucide-react";
import type { AdSnippetItem } from "./AdSnippetEditorModal";

export function AdPreviewModal({
  ad,
  onClose,
}: {
  ad: AdSnippetItem | null;
  onClose: () => void;
}) {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");

  if (!ad) return null;

  const dims =
    viewport === "desktop"
      ? ad.slotSizing?.desktop ?? { width: 728, height: 90 }
      : viewport === "tablet"
        ? ad.slotSizing?.tablet ?? { width: 468, height: 60 }
        : ad.slotSizing?.mobile ?? { width: 320, height: 50 };

  const mediaSrc = ad.mediaUrl || ad.url || ad.nativeContent?.image;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="w-full max-w-3xl rounded-2xl border border-[#1f2024] bg-[#0b0b0d] text-white shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1f2024]">
          <div>
            <h2 className="!m-0 !text-base !font-semibold !text-white">
              Ad Preview — {ad.name}
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              {ad.pageType} · {ad.position} ({dims.width}×{dims.height}px)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`rounded-lg p-1.5 cursor-pointer ${
                viewport === "desktop" ? "bg-[#009eed] text-white" : "text-zinc-400 hover:text-white"
              }`}
              title="Desktop"
            >
              <Monitor className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport("tablet")}
              className={`rounded-lg p-1.5 cursor-pointer ${
                viewport === "tablet" ? "bg-[#009eed] text-white" : "text-zinc-400 hover:text-white"
              }`}
              title="Tablet"
            >
              <Tablet className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`rounded-lg p-1.5 cursor-pointer ${
                viewport === "mobile" ? "bg-[#009eed] text-white" : "text-zinc-400 hover:text-white"
              }`}
              title="Mobile"
            >
              <Smartphone className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ml-2 rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-8 flex flex-col items-center justify-center bg-zinc-950/70 min-h-[260px]">
          {ad.appearance?.showLabel !== false && (
            <span className="mb-1.5 text-[10px] uppercase tracking-widest text-zinc-500">
              {ad.appearance?.labelText || "Publicidad"}
            </span>
          )}
          <div
            style={{
              maxWidth: "100%",
              width: dims.width,
              minHeight: Math.min(dims.height, 420),
            }}
            className="rounded-lg border border-[#1f2024] bg-[#141414] overflow-hidden flex items-center justify-center p-2"
          >
            {ad.templateType === "native_feed" ? (
              <div className="w-full text-left space-y-2 p-2">
                {mediaSrc && (
                  <img src={mediaSrc} alt={ad.nativeContent?.title || ad.name} className="w-full h-40 object-cover rounded" />
                )}
                <div className="text-[11px] uppercase font-semibold text-[#009eed]">
                  {ad.nativeContent?.sponsorLabel || "Patrocinado"} · {ad.nativeContent?.sponsorName || "Sponsor"}
                </div>
                <div className="text-sm font-semibold text-white">
                  {ad.nativeContent?.title || ad.name}
                </div>
                {ad.nativeContent?.excerpt && (
                  <p className="text-xs text-zinc-400">{ad.nativeContent.excerpt}</p>
                )}
              </div>
            ) : mediaSrc ? (
              <img
                src={mediaSrc}
                alt={ad.name}
                className="max-w-full max-h-[380px] object-contain"
              />
            ) : ad.code ? (
              <div
                className="w-full text-xs text-zinc-300 font-mono whitespace-pre-wrap break-all p-2"
              >
                {ad.code}
              </div>
            ) : (
              <span className="text-xs text-zinc-500">
                No media URL or HTML snippet configured yet.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
