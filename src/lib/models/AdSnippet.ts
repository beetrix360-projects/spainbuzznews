import { Schema, model, models, type InferSchemaType } from "mongoose";

export const PageTypes = ["homepage", "article", "category", "website"] as const;
export type PageType = (typeof PageTypes)[number];

export const AdPositions = [
  "top-leaderboard",
  "sticky-footer",
  "in-feed-1",
  "in-feed-2",
  "in-feed-3",
  "in-feed-4",
  "in-feed-5",
  "in-feed-x",
  "hero-in-feed",
  "atf-rectangle",
  "in-content-1",
  "in-content-2",
  "sidebar-sticky",
  "bottom-leaderboard",
  "mid-content",
  "section-g-image",
  "between-sections-banner",
  "related-overlay",
] as const;
export type AdPosition = (typeof AdPositions)[number];

export const ValidationStatuses = ["valid", "invalid", "warning"] as const;
export type ValidationStatus = (typeof ValidationStatuses)[number];

export const AdTypes = ["html", "image", "video", "vast"] as const;
export type AdType = (typeof AdTypes)[number];

export const TemplateTypes = [
  "programmatic",
  "direct_banner",
  "direct_video",
  "vast_preroll",
  "audio_ad",
  "native_feed",
  "legacy",
] as const;
export type TemplateType = (typeof TemplateTypes)[number];

const adSnippetSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    label: { type: String, default: "", trim: true, maxlength: 200 },
    type: { type: String, enum: AdTypes, default: "html" },
    templateType: { type: String, enum: TemplateTypes, default: "legacy" },
    creativeType: { type: String, default: "" },
    code: { type: String, default: "" },
    mediaUrl: { type: String, default: "" },
    url: { type: String, default: "" },
    vastTagUrl: { type: String, default: "" },
    clickThroughUrl: { type: String, default: "" },
    fallbackMediaUrl: { type: String, default: "" },
    width: { type: String, default: "" },
    height: { type: String, default: "" },
    padding: { type: String, default: "" },
    margin: { type: String, default: "" },
    responsiveRules: { type: Schema.Types.Mixed, default: {} },
    previewConfig: { type: Schema.Types.Mixed, default: {} },
    slotSizing: {
      desktop: {
        width: { type: Number, default: 728 },
        height: { type: Number, default: 90 },
        maxWidth: { type: String, default: "100%" },
        maxHeight: { type: String, default: "auto" },
      },
      tablet: {
        width: { type: Number, default: 468 },
        height: { type: Number, default: 60 },
        maxWidth: { type: String, default: "100%" },
        maxHeight: { type: String, default: "auto" },
      },
      mobile: {
        width: { type: Number, default: 320 },
        height: { type: Number, default: 50 },
        maxWidth: { type: String, default: "100%" },
        maxHeight: { type: String, default: "auto" },
      },
      responsive: { type: Boolean, default: true },
      scaleToFit: { type: Boolean, default: true },
    },
    appearance: {
      borderStyle: { type: String, default: "none" },
      borderWidth: { type: Number, default: 0 },
      borderColor: { type: String, default: "#1f2024" },
      backgroundColor: { type: String, default: "transparent" },
      borderRadius: { type: Number, default: 8 },
      boxShadow: { type: String, default: "none" },
      showLabel: { type: Boolean, default: true },
      labelText: { type: String, default: "Publicidad" },
      showInfoIcon: { type: Boolean, default: false },
      showCloseButton: { type: Boolean, default: true },
      closeButtonPosition: { type: String, default: "top-right" },
      objectFit: { type: String, default: "cover" },
      mediaScale: { type: Number, default: 1 },
      containerScale: { type: Number, default: 1 },
      padding: {
        top: { type: Number, default: 0 },
        right: { type: Number, default: 0 },
        bottom: { type: Number, default: 0 },
        left: { type: Number, default: 0 },
      },
      margin: {
        top: { type: Number, default: 0 },
        right: { type: Number, default: 0 },
        bottom: { type: Number, default: 0 },
        left: { type: Number, default: 0 },
      },
    },
    nativeContent: {
      title: { type: String, default: "" },
      excerpt: { type: String, default: "" },
      image: { type: String, default: "" },
      sponsorLabel: { type: String, default: "Patrocinado" },
      sponsorName: { type: String, default: "" },
      sponsorLogo: { type: String, default: "" },
      clickThroughUrl: { type: String, default: "" },
      category: { type: String, default: "" },
      readTime: { type: String, default: "" },
      author: { type: String, default: "" },
      layout: { type: String, enum: ["column", "row"], default: "column" },
    },
    trackingPixels: {
      impression: { type: String, default: "" },
      click: { type: String, default: "" },
    },
    analytics: {
      impressions: { type: Number, default: 0 },
      clicks: { type: Number, default: 0 },
      closes: { type: Number, default: 0 },
      ctr: { type: Number, default: 0 },
    },
    pageType: { type: String, required: true, enum: PageTypes, index: true },
    position: { type: String, required: true, enum: AdPositions, index: true },
    status: { type: Boolean, default: true },
    enabled: { type: Boolean, default: true },
    isArticleOverride: { type: Boolean, default: false, index: true },
    customCode: { type: Boolean, default: false },
    validationStatus: { type: String, enum: ValidationStatuses, default: "valid" },
    lastValidated: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

adSnippetSchema.index({ name: 1 }, { unique: true });

export type AdSnippetDoc = InferSchemaType<typeof adSnippetSchema>;

if (process.env.NODE_ENV === "development" && models.AdSnippet) {
  delete models.AdSnippet;
}

export const AdSnippet = models.AdSnippet || model("AdSnippet", adSnippetSchema);
