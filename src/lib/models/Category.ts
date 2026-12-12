import mongoose, { Schema, type InferSchemaType } from "mongoose";

const CategorySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    color: { type: String, required: true, default: "#009eed" },
    count: { type: Number, default: 0 },
    parent: { type: String },
    description: { type: String, default: "" },
  },
  { timestamps: true },
);

export type CategoryDoc = InferSchemaType<typeof CategorySchema>;

export const CategoryModel =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);
