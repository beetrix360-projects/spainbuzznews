import mongoose, { Schema, type InferSchemaType } from "mongoose";

const MediaSchema = new Schema(
  {
    fileId: { type: Schema.Types.ObjectId, required: true, unique: true },
    filename: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    uploadedBy: { type: String, default: "" },
    sourcePath: { type: String, unique: true, sparse: true },
  },
  { timestamps: true },
);

export type MediaDoc = InferSchemaType<typeof MediaSchema>;

export const MediaModel =
  mongoose.models.Media || mongoose.model("Media", MediaSchema);
