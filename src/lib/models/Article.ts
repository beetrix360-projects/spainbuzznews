import mongoose, { Schema, type InferSchemaType } from "mongoose";

const ArticleBlockSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["paragraph", "heading", "quote", "list", "image"],
      required: true,
    },
    text: { type: String },
    level: { type: Number, enum: [2, 3] },
    items: [{ type: String }],
    src: { type: String },
    alt: { type: String },
    caption: { type: String },
    wrap: { type: Boolean, default: true },
  },
  { _id: false },
);

const ArticleSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    category: { type: String, required: true, index: true },
    categoryName: { type: String, required: true },
    categoryColor: { type: String, required: true },
    author: { type: String, required: true, default: "admin" },
    date: { type: String, required: true },
    image: { type: String, required: true },
    readMinutes: { type: Number, default: 4 },
    views: { type: Number, default: 0 },
    comments: { type: Number, default: 0 },
    tags: [{ type: String }],
    body: [ArticleBlockSchema],
    video: { type: String },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "published",
      index: true,
    },
  },
  { timestamps: true },
);

export type ArticleDoc = InferSchemaType<typeof ArticleSchema>;

export const ArticleModel =
  mongoose.models.Article || mongoose.model("Article", ArticleSchema);
