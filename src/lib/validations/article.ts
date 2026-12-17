import { z } from "zod";

const ArticleBlockSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("paragraph"),
    text: z.string(),
  }),
  z.object({
    type: z.literal("heading"),
    text: z.string(),
    level: z.union([z.literal(2), z.literal(3)]).optional(),
  }),
  z.object({
    type: z.literal("quote"),
    text: z.string(),
  }),
  z.object({
    type: z.literal("list"),
    items: z.array(z.string()),
  }),
  z.object({
    type: z.literal("image"),
    src: z.string(),
    alt: z.string(),
    caption: z.string().optional(),
    wrap: z.boolean().optional(),
  }),
]);

export const ArticleCreateSchema = z.object({
  slug: z.string().trim().min(1).max(200),
  title: z.string().trim().min(1).max(300),
  excerpt: z.string().trim().min(1).max(1000),
  category: z.string().trim().min(1).max(100),
  categoryName: z.string().trim().min(1).max(100),
  categoryColor: z.string().trim().min(1).max(30),
  author: z.string().trim().min(1).max(100).optional().default("admin"),
  date: z.string().trim().min(1).max(80),
  image: z.string().trim().min(1).max(500),
  readMinutes: z.number().int().min(1).max(120).optional().default(4),
  views: z.number().int().min(0).optional().default(0),
  comments: z.number().int().min(0).optional().default(0),
  tags: z.array(z.string().trim().max(60)).optional().default([]),
  body: z.array(ArticleBlockSchema).optional().default([]),
  video: z.string().trim().max(500).optional(),
  status: z.enum(["draft", "published"]).optional().default("published"),
});

export const ArticleUpdateSchema = ArticleCreateSchema.partial();
