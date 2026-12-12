import { LiveAdSlot } from "@/components/shared/LiveAdSlot";

export function AdBanner({ variant = "large" }: { variant?: "large" | "small" }) {
  const src =
    variant === "large"
      ? "/assets/uploads/2019/09/large-ads.png"
      : "/assets/uploads/2019/09/small-ads.png";
  const position = variant === "large" ? "top-leaderboard" : "sidebar-sticky";

  return (
    <div className="ad-banner" aria-label="Publicidad">
      <LiveAdSlot
        pageType="category"
        position={position}
        fallbackSrc={src}
        fallbackAlt="Publicidad"
      />
    </div>
  );
}
