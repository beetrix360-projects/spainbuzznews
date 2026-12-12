export interface AdSizePreset {
  name: string;
  iabName: string;
  width: number;
  height: number;
  containerWidth: number;
  containerHeight: number;
  category: "banner" | "rectangle" | "skyscraper" | "mobile" | "billboard" | "native";
  aspectRatio: string;
  mobileCompatible: boolean;
  tabletCompatible: boolean;
  description: string;
}

export const AD_SIZE_PRESETS: AdSizePreset[] = [
  {
    name: "Medium Rectangle",
    iabName: "Medium Rectangle",
    width: 300,
    height: 250,
    containerWidth: 320,
    containerHeight: 270,
    category: "rectangle",
    aspectRatio: "6:5",
    mobileCompatible: true,
    tabletCompatible: true,
    description: "Most popular ad unit; works in-content, sidebar, and feeds",
  },
  {
    name: "Large Rectangle",
    iabName: "Large Rectangle",
    width: 336,
    height: 280,
    containerWidth: 356,
    containerHeight: 300,
    category: "rectangle",
    aspectRatio: "6:5",
    mobileCompatible: true,
    tabletCompatible: true,
    description: "Slightly larger format for premium content placements",
  },
  {
    name: "Leaderboard",
    iabName: "Leaderboard",
    width: 728,
    height: 90,
    containerWidth: 748,
    containerHeight: 110,
    category: "banner",
    aspectRatio: "8:1",
    mobileCompatible: false,
    tabletCompatible: true,
    description: "Classic top-of-page banner; highest visibility on desktop",
  },
  {
    name: "Full Banner",
    iabName: "Full Banner",
    width: 468,
    height: 60,
    containerWidth: 488,
    containerHeight: 80,
    category: "banner",
    aspectRatio: "8:1",
    mobileCompatible: false,
    tabletCompatible: true,
    description: "Traditional banner format for mid-page placements",
  },
  {
    name: "Large Leaderboard",
    iabName: "Large Leaderboard",
    width: 970,
    height: 90,
    containerWidth: 990,
    containerHeight: 110,
    category: "banner",
    aspectRatio: "11:1",
    mobileCompatible: false,
    tabletCompatible: false,
    description: "Extra-wide top-of-page leaderboard for wide desktop layouts",
  },
  {
    name: "Half Page / Large Skyscraper",
    iabName: "Half Page Ad",
    width: 300,
    height: 600,
    containerWidth: 320,
    containerHeight: 620,
    category: "skyscraper",
    aspectRatio: "1:2",
    mobileCompatible: false,
    tabletCompatible: true,
    description: "High-profile sidebar ad; strong viewability metrics",
  },
  {
    name: "Mobile Banner",
    iabName: "Mobile Banner",
    width: 320,
    height: 50,
    containerWidth: 340,
    containerHeight: 70,
    category: "mobile",
    aspectRatio: "32:5",
    mobileCompatible: true,
    tabletCompatible: true,
    description: "Standard mobile top/bottom banner",
  },
  {
    name: "Native Feed Ad",
    iabName: "Native",
    width: 360,
    height: 400,
    containerWidth: 380,
    containerHeight: 420,
    category: "native",
    aspectRatio: "16:10",
    mobileCompatible: true,
    tabletCompatible: true,
    description: "Responsive native ad that matches the article card style",
  },
];

export const POSITION_SIZE_CONFIG: Record<
  string,
  {
    desktop: { width: number; height: number };
    tablet: { width: number; height: number };
    mobile: { width: number; height: number };
    label: string;
  }
> = {
  "top-leaderboard": {
    desktop: { width: 728, height: 90 },
    tablet: { width: 468, height: 60 },
    mobile: { width: 320, height: 50 },
    label: "Desktop 728×90 / Tablet 468×60 / Mobile 320×50",
  },
  "sticky-footer": {
    desktop: { width: 970, height: 90 },
    tablet: { width: 468, height: 60 },
    mobile: { width: 320, height: 50 },
    label: "Desktop 970×90 / Tablet 468×60 / Mobile 320×50",
  },
  "in-feed-1": {
    desktop: { width: 360, height: 400 },
    tablet: { width: 320, height: 380 },
    mobile: { width: 320, height: 380 },
    label: "Native Responsive (360×400)",
  },
  "in-feed-2": {
    desktop: { width: 360, height: 400 },
    tablet: { width: 320, height: 380 },
    mobile: { width: 320, height: 380 },
    label: "Native Responsive (360×400)",
  },
  "in-feed-3": {
    desktop: { width: 360, height: 400 },
    tablet: { width: 320, height: 380 },
    mobile: { width: 320, height: 380 },
    label: "Native Responsive (360×400)",
  },
  "in-feed-4": {
    desktop: { width: 360, height: 400 },
    tablet: { width: 320, height: 380 },
    mobile: { width: 320, height: 380 },
    label: "Native Responsive (360×400)",
  },
  "in-feed-5": {
    desktop: { width: 360, height: 400 },
    tablet: { width: 320, height: 380 },
    mobile: { width: 320, height: 380 },
    label: "Native Responsive (360×400)",
  },
  "in-feed-x": {
    desktop: { width: 360, height: 400 },
    tablet: { width: 320, height: 380 },
    mobile: { width: 320, height: 380 },
    label: "Native Responsive (Repeating)",
  },
  "atf-rectangle": {
    desktop: { width: 336, height: 280 },
    tablet: { width: 300, height: 250 },
    mobile: { width: 300, height: 250 },
    label: "Desktop 336×280 / Mobile 300×250",
  },
  "in-content-1": {
    desktop: { width: 336, height: 280 },
    tablet: { width: 300, height: 250 },
    mobile: { width: 300, height: 250 },
    label: "Desktop 336×280 / Mobile 300×250",
  },
  "in-content-2": {
    desktop: { width: 336, height: 280 },
    tablet: { width: 300, height: 250 },
    mobile: { width: 300, height: 250 },
    label: "Desktop 336×280 / Mobile 300×250",
  },
  "mid-content": {
    desktop: { width: 828, height: 552 },
    tablet: { width: 634, height: 423 },
    mobile: { width: 320, height: 213 },
    label: "Desktop 828×552 / Mobile 320×213",
  },
  "sidebar-sticky": {
    desktop: { width: 300, height: 600 },
    tablet: { width: 300, height: 250 },
    mobile: { width: 300, height: 250 },
    label: "Desktop 300×600 / Mobile 300×250",
  },
  "between-sections-banner": {
    desktop: { width: 728, height: 90 },
    tablet: { width: 468, height: 60 },
    mobile: { width: 320, height: 50 },
    label: "Desktop 728×90 / Mobile 320×50",
  },
  "bottom-leaderboard": {
    desktop: { width: 728, height: 90 },
    tablet: { width: 468, height: 60 },
    mobile: { width: 320, height: 50 },
    label: "Desktop 728×90 / Mobile 320×50",
  },
  "related-overlay": {
    desktop: { width: 360, height: 400 },
    tablet: { width: 320, height: 380 },
    mobile: { width: 320, height: 380 },
    label: "Native Responsive (360×400)",
  },
};
