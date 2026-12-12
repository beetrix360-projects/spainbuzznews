"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { X } from "lucide-react";
import type { AdSnippetItem } from "@/components/dashboard/AdSnippetEditorModal";
import { POSITION_SIZE_CONFIG } from "@/lib/constants/adSizes";

type AdDimension = {
  width?: number;
  height?: number;
  maxWidth?: string;
  maxHeight?: string;
};

function getDimension(
  configured: AdDimension | undefined,
  fallback: { width: number; height: number } | undefined,
  defaultWidth: number,
  defaultHeight: number,
) {
  const width = configured?.width ?? fallback?.width ?? defaultWidth;
  const height = configured?.height ?? fallback?.height ?? defaultHeight;

  return {
    width: Number.isFinite(width) && width > 0 ? width : defaultWidth,
    height: Number.isFinite(height) && height > 0 ? height : defaultHeight,
  };
}

function getCssSize(value: string | undefined, fallback: string) {
  const size = value?.trim();
  return size && /^(?:\d+(?:\.\d+)?(?:px|%|vw|vh|rem|em)|none)$/.test(size)
    ? size
    : fallback;
}

export function LiveAdSlot({
  pageType,
  position,
  fallbackSrc,
  fallbackAlt = "Publicidad",
  className = "",
  imgClassName = "w-full h-auto block",
  fullWidth = false,
  onAvailabilityChange,
}: {
  pageType: "homepage" | "article" | "category" | "website";
  position: string;
  fallbackSrc?: string;
  fallbackAlt?: string;
  className?: string;
  imgClassName?: string;
  fullWidth?: boolean;
  onAvailabilityChange?: (hasAd: boolean) => void;
}) {
  const slotId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const slotKey = `${pageType}:${position}`;
  const isStickyFooter = position === "sticky-footer";
  const [adResponse, setAdResponse] = useState<{
    slotKey: string;
    ad: AdSnippetItem;
  } | null>(null);
  const [closedSlotKey, setClosedSlotKey] = useState<string | null>(null);
  const ad = adResponse?.slotKey === slotKey ? adResponse.ad : null;
  const isVisible = Boolean(ad) && closedSlotKey !== slotKey;
  const containerRef = useRef<HTMLDivElement>(null);
  const trackedImpressionIdRef = useRef<string | null>(null);

  const trackAdEvent = useCallback(
    (adItem: AdSnippetItem, event: "impression" | "click" | "close") => {
      if (typeof navigator !== "undefined" && navigator.webdriver) return;
      if (!adItem._id) return;

      const endpoint = `/api/ads/${encodeURIComponent(adItem._id)}/track`;
      const payload = JSON.stringify({ event });

      if (event === "click" && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        navigator.sendBeacon(endpoint, new Blob([payload], { type: "application/json" }));
      } else {
        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }

      const pixelUrl =
        event === "impression"
          ? adItem.trackingPixels?.impression
          : event === "click"
            ? adItem.trackingPixels?.click
            : undefined;
      if (pixelUrl && /^https?:\/\//i.test(pixelUrl)) {
        fetch(pixelUrl, { mode: "no-cors", keepalive: true }).catch(() => {});
      }
    },
    [],
  );

  useEffect(() => {
    onAvailabilityChange?.(isVisible);
  }, [isVisible, onAvailabilityChange]);

  useEffect(() => {
    if (!isVisible || !ad?._id) return;
    if (trackedImpressionIdRef.current === ad._id) return;
    const target = containerRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            if (trackedImpressionIdRef.current !== ad._id) {
              trackedImpressionIdRef.current = ad._id;
              trackAdEvent(ad, "impression");
            }
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [ad, isVisible, trackAdEvent]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function fetchAd() {
      try {
        const res = await fetch(
          `/api/ads?pageType=${encodeURIComponent(pageType)}&position=${encodeURIComponent(position)}&activeOnly=true`,
          { cache: "no-store", signal: controller.signal },
        );
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.items) && data.items.length > 0) {
            if (active) setAdResponse({ slotKey, ad: data.items[0] });
            return;
          }
        }

        if (pageType !== "website") {
          const globalRes = await fetch(
            `/api/ads?pageType=website&position=${encodeURIComponent(position)}&activeOnly=true`,
            { cache: "no-store", signal: controller.signal },
          );
          if (globalRes.ok) {
            const globalData = await globalRes.json();
            if (Array.isArray(globalData.items) && globalData.items.length > 0 && active) {
              setAdResponse({ slotKey, ad: globalData.items[0] });
            }
          }
        }
      } catch (error) {
        if (active && !(error instanceof DOMException && error.name === "AbortError")) {
          console.error("Failed to load ad slot.", error);
        }
      }
    }

    fetchAd();
    return () => {
      active = false;
      controller.abort();
    };
  }, [pageType, position, slotKey]);

  if (closedSlotKey === slotKey) return null;

  if (!ad) {
    if (!fallbackSrc) return null;
    return (
      <div className={className} aria-label="Publicidad">
        <img src={fallbackSrc} alt={fallbackAlt} className={imgClassName} loading="lazy" />
      </div>
    );
  }

  const appearance = ad.appearance ?? {};
  const labelText = appearance.labelText || "Publicidad";
  const showLabel = appearance.showLabel !== false;
  const showCloseButton = appearance.showCloseButton !== false;
  const mediaSrc = ad.mediaUrl || ad.url || ad.nativeContent?.image;
  const configuredSizing = ad.slotSizing;
  const positionSizing = POSITION_SIZE_CONFIG[position];
  const desktop = getDimension(
    configuredSizing?.desktop,
    positionSizing?.desktop,
    728,
    90,
  );
  const tablet = getDimension(
    configuredSizing?.tablet,
    positionSizing?.tablet,
    desktop.width,
    desktop.height,
  );
  const mobile = getDimension(
    configuredSizing?.mobile,
    positionSizing?.mobile,
    tablet.width,
    tablet.height,
  );
  const objectFit = ["cover", "contain", "fill", "none"].includes(
    appearance.objectFit ?? "",
  )
    ? appearance.objectFit
    : "cover";
  const mediaScale =
    Number.isFinite(appearance.mediaScale) && (appearance.mediaScale ?? 0) > 0
      ? Math.min(appearance.mediaScale ?? 1, 3)
      : 1;
  const containerScale =
    Number.isFinite(appearance.containerScale) && (appearance.containerScale ?? 0) > 0
      ? Math.min(appearance.containerScale ?? 1, 3)
      : 1;
  const borderStyle = ["none", "solid", "dashed", "dotted"].includes(
    appearance.borderStyle ?? "",
  )
    ? appearance.borderStyle
    : "none";
  const borderWidth = Math.max(0, appearance.borderWidth ?? 0);
  const borderRadius = Math.max(0, appearance.borderRadius ?? 8);
  const closePosition = appearance.closeButtonPosition ?? "top-right";
  const closePositionStyles: Record<string, CSSProperties> = {
    "top-right": { top: 6, right: 6 },
    "top-left": { top: 6, left: 6 },
    "bottom-right": { bottom: 6, right: 6 },
    "bottom-left": { bottom: 6, left: 6 },
  };
  const frameStyle: CSSProperties = {
    width: fullWidth ? "100%" : desktop.width,
    height: desktop.height,
    maxWidth: fullWidth
      ? "100%"
      : getCssSize(
          configuredSizing?.desktop?.maxWidth,
          configuredSizing?.scaleToFit === false ? "none" : "100%",
        ),
    maxHeight: getCssSize(configuredSizing?.desktop?.maxHeight, "none"),
    border:
      borderStyle !== "none"
        ? `${borderWidth}px ${borderStyle} ${appearance.borderColor || "#1f2024"}`
        : "none",
    backgroundColor: appearance.backgroundColor || "transparent",
    borderRadius,
    boxShadow: appearance.boxShadow || "none",
    padding: `${appearance.padding?.top ?? 0}px ${appearance.padding?.right ?? 0}px ${appearance.padding?.bottom ?? 0}px ${appearance.padding?.left ?? 0}px`,
    margin: `${appearance.margin?.top ?? 0}px ${appearance.margin?.right ?? 0}px ${appearance.margin?.bottom ?? 0}px ${appearance.margin?.left ?? 0}px`,
    transform: `scale(${containerScale})`,
    transformOrigin: "center top",
  };
  const responsiveSizing =
    configuredSizing?.responsive === false
      ? ""
      : `
        @media (max-width: 768px) and (min-width: 481px) {
          [data-ad-slot="${slotId}"] .ad-slot-frame {
            width: ${fullWidth ? "100%" : `${tablet.width}px`} !important;
            height: ${tablet.height}px !important;
            max-width: ${fullWidth ? "100%" : getCssSize(configuredSizing?.tablet?.maxWidth, configuredSizing?.scaleToFit === false ? "none" : "100%")} !important;
            max-height: ${getCssSize(configuredSizing?.tablet?.maxHeight, "none")} !important;
          }
        }
        @media (max-width: 480px) {
          [data-ad-slot="${slotId}"] .ad-slot-frame {
            width: ${fullWidth ? "100%" : `${mobile.width}px`} !important;
            height: ${mobile.height}px !important;
            max-width: ${fullWidth ? "100%" : getCssSize(configuredSizing?.mobile?.maxWidth, configuredSizing?.scaleToFit === false ? "none" : "100%")} !important;
            max-height: ${getCssSize(configuredSizing?.mobile?.maxHeight, "none")} !important;
          }
        }
      `;
  const slotStyles = `
    [data-ad-slot="${slotId}"] .ad-slot-frame {
      box-sizing: border-box;
      max-width: 100%;
    }
    [data-ad-slot="${slotId}"] .ad-slot-content,
    [data-ad-slot="${slotId}"] .ad-slot-content iframe {
      width: 100%;
      height: 100%;
      max-width: 100%;
      max-height: 100%;
    }
    [data-ad-slot="${slotId}"] .ad-slot-image,
    [data-ad-slot="${slotId}"] .ad-slot-video {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: ${objectFit};
      transform: scale(${mediaScale});
    }
    ${responsiveSizing}
  `;
  const providerAd =
    /adsbygoogle|googletag|doubleclick\.net|media\.net|ezoic|mediavine|amazon-adsystem/i.test(
      ad.code,
    );

  return (
    <div
      ref={containerRef}
      className={`w-full ${isStickyFooter ? "pointer-events-none" : ""} ${className}`}
      data-ad-slot={slotId}
      aria-label={labelText}
    >
      <style>{slotStyles}</style>
      <div
        className={`ad-slot-frame relative mx-auto flex items-center justify-center overflow-hidden ${isStickyFooter ? "pointer-events-auto" : ""}`}
        style={frameStyle}
      >
        {showLabel && (
          <span className="pointer-events-none absolute left-2 top-1 z-10 rounded bg-black/60 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white/90 backdrop-blur-sm">
            {labelText}
          </span>
        )}

        <div
          className="ad-slot-content relative flex h-full w-full items-center justify-center overflow-hidden"
          onClick={() => trackAdEvent(ad, "click")}
        >
          {ad.templateType === "native_feed" ? (
            <a
              href={ad.nativeContent?.clickThroughUrl || ad.clickThroughUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-[#1f2024] bg-[#0b0b0d] text-left"
              style={{ borderRadius }}
            >
              {mediaSrc && (
                <div className="relative w-full overflow-hidden" style={{ height: "45%" }}>
                  <img
                    src={mediaSrc}
                    alt={ad.nativeContent?.title || ad.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="flex min-h-0 flex-1 flex-col p-3.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#009eed]">
                  {ad.nativeContent?.sponsorLabel || "Patrocinado"}
                  {ad.nativeContent?.sponsorName ? ` · ${ad.nativeContent.sponsorName}` : ""}
                </span>
                <h4 className="!m-0 !mt-1 !text-sm !font-semibold !text-white">
                  {ad.nativeContent?.title || ad.name}
                </h4>
                {ad.nativeContent?.excerpt && (
                  <p className="!m-0 !mt-1 line-clamp-2 text-xs text-zinc-400">
                    {ad.nativeContent.excerpt}
                  </p>
                )}
              </div>
            </a>
          ) : ad.templateType === "direct_video" && mediaSrc ? (
            <video
              src={mediaSrc}
              controls
              muted
              playsInline
              className="ad-slot-video rounded-lg bg-black"
            />
          ) : ad.templateType === "audio_ad" && mediaSrc ? (
            <audio src={mediaSrc} controls className="w-full" />
          ) : (ad.templateType === "legacy" || ad.templateType === "programmatic") &&
            ad.code ? (
            <div
              className="h-full w-full overflow-hidden"
              dangerouslySetInnerHTML={{ __html: ad.code }}
            />
          ) : mediaSrc ? (
            ad.clickThroughUrl ? (
              <a
                href={ad.clickThroughUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full w-full text-center"
              >
                <img
                  src={mediaSrc}
                  alt={ad.label || ad.name}
                  className="ad-slot-image"
                  loading="lazy"
                />
              </a>
            ) : (
              <img
                src={mediaSrc}
                alt={ad.label || ad.name}
                className="ad-slot-image"
                loading="lazy"
              />
            )
          ) : fallbackSrc ? (
            <img
              src={fallbackSrc}
              alt={fallbackAlt}
              className="ad-slot-image"
              loading="lazy"
            />
          ) : null}
        </div>

        {showCloseButton &&
          !providerAd &&
          ad.templateType !== "native_feed" && (
            <button
              type="button"
              onClick={() => {
                trackAdEvent(ad, "close");
                setClosedSlotKey(slotKey);
              }}
              className="absolute z-20 rounded-full border border-white/20 bg-black/75 p-1 text-white shadow transition-colors hover:bg-black"
              style={closePositionStyles[closePosition] ?? closePositionStyles["top-right"]}
              aria-label="Cerrar anuncio"
              title="Cerrar anuncio"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
      </div>
    </div>
  );
}
