import mongoose, { Schema, type InferSchemaType } from "mongoose";

const SettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "portal" },
    siteTitle: { type: String, required: true },
    siteDescription: { type: String, required: true },
    breakingTickerEnabled: { type: Boolean, default: true },
    commentsEnabled: { type: Boolean, default: true },
    articlesPerPage: { type: Number, default: 12 },
  },
  { timestamps: true },
);

export type SettingDoc = InferSchemaType<typeof SettingSchema>;

export const SettingModel =
  mongoose.models.Setting || mongoose.model("Setting", SettingSchema);
