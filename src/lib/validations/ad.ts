import { z } from "zod";
import { AdPositions, AdTypes, PageTypes, TemplateTypes } from "@/lib/models/AdSnippet";

export const AdSnippetCreateSchema = z.object({
  name: z.string().min(1, "Ad name is required").max(120),
  label: z.string().max(200).optional().default(""),
  type: z.enum(AdTypes).optional().default("html"),
  code: z.string().optional().default(""),
  pageType: z.enum(PageTypes),
  position: z.enum(AdPositions),
  enabled: z.boolean().optional().default(true),
  status: z.boolean().optional().default(true),
  templateType: z.enum(TemplateTypes).optional().default("legacy"),
  creativeType: z.string().optional().default(""),
  mediaUrl: z.string().optional().default(""),
  url: z.string().optional().default(""),
  vastTagUrl: z.string().optional().default(""),
  clickThroughUrl: z.string().optional().default(""),
  fallbackMediaUrl: z.string().optional().default(""),
  width: z.string().optional().default(""),
  height: z.string().optional().default(""),
  slotSizing: z
    .object({
      desktop: z.object({
        width: z.number(),
        height: z.number(),
        maxWidth: z.string().optional(),
        maxHeight: z.string().optional(),
      }).optional(),
      tablet: z.object({
        width: z.number(),
        height: z.number(),
        maxWidth: z.string().optional(),
        maxHeight: z.string().optional(),
      }).optional(),
      mobile: z.object({
        width: z.number(),
        height: z.number(),
        maxWidth: z.string().optional(),
        maxHeight: z.string().optional(),
      }).optional(),
      responsive: z.boolean().optional(),
      scaleToFit: z.boolean().optional(),
    })
    .optional(),
  appearance: z
    .object({
      borderStyle: z.enum(["none", "solid", "dashed", "dotted"]).optional(),
      borderWidth: z.number().optional(),
      borderColor: z.string().optional(),
      backgroundColor: z.string().optional(),
      borderRadius: z.number().optional(),
      boxShadow: z.string().optional(),
      showLabel: z.boolean().optional(),
      labelText: z.string().optional(),
      showCloseButton: z.boolean().optional(),
      showInfoIcon: z.boolean().optional(),
      closeButtonPosition: z
        .enum(["top-right", "top-left", "bottom-right", "bottom-left"])
        .optional(),
      objectFit: z.enum(["cover", "contain", "fill", "none"]).optional(),
      mediaScale: z.number().positive().optional(),
      containerScale: z.number().positive().optional(),
      padding: z
        .object({
          top: z.number().optional(),
          right: z.number().optional(),
          bottom: z.number().optional(),
          left: z.number().optional(),
        })
        .optional(),
      margin: z
        .object({
          top: z.number().optional(),
          right: z.number().optional(),
          bottom: z.number().optional(),
          left: z.number().optional(),
        })
        .optional(),
    })
    .optional(),
  nativeContent: z
    .object({
      title: z.string().max(200).optional().default(""),
      excerpt: z.string().max(500).optional().default(""),
      image: z.string().optional().default(""),
      sponsorLabel: z.string().max(100).optional().default("Patrocinado"),
      sponsorName: z.string().max(100).optional().default(""),
      clickThroughUrl: z.string().optional().default(""),
      category: z.string().max(100).optional().default(""),
      layout: z.enum(["column", "row"]).optional().default("column"),
    })
    .optional(),
  trackingPixels: z
    .object({
      impression: z.string().optional().default(""),
      click: z.string().optional().default(""),
    })
    .optional(),
  isArticleOverride: z.boolean().optional().default(false),
});

export const AdSnippetUpdateSchema = AdSnippetCreateSchema.partial();
