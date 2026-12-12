import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import fs from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db";
import { MediaModel } from "../src/lib/models/Media";

const MIME_MAP: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".gif": "image/gif",
  ".webp": "image/webp",
};

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

async function main() {
  const conn = await connectDB();
  if (!conn?.connection.db) {
    throw new Error("USE_DATABASE is false or MongoDB connection failed.");
  }

  const publicRoot = path.resolve(process.cwd(), "public");
  const targetDirs = [
    path.join(publicRoot, "assets", "uploads"),
    path.join(publicRoot, "images", "uploads"),
  ];

  const allFiles = targetDirs.flatMap(walkFiles);
  const bucket = new conn.mongo.GridFSBucket(conn.connection.db, {
    bucketName: "darpanMedia",
  });

  const existing = await MediaModel.find({ sourcePath: { $exists: true } })
    .select("sourcePath")
    .lean<{ sourcePath?: string }[]>();
  const existingPaths = new Set(existing.map((doc) => doc.sourcePath).filter(Boolean));

  let uploaded = 0;
  let skipped = 0;

  const toUpload: { filePath: string; mimeType: string; sourcePath: string }[] = [];
  for (const filePath of allFiles) {
    const ext = path.extname(filePath).toLowerCase();
    const mimeType = MIME_MAP[ext];
    if (!mimeType) {
      skipped += 1;
      continue;
    }
    const rel = path.relative(publicRoot, filePath).split(path.sep).join("/");
    const sourcePath = `/${rel}`;
    if (existingPaths.has(sourcePath)) {
      skipped += 1;
      continue;
    }
    toUpload.push({ filePath, mimeType, sourcePath });
  }

  console.log(`Found ${toUpload.length} new images to upload (${skipped} skipped)...`);

  const CONCURRENCY = 10;
  for (let i = 0; i < toUpload.length; i += CONCURRENCY) {
    const batch = toUpload.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async ({ filePath, mimeType, sourcePath }) => {
        const stat = fs.statSync(filePath);
        const filename = path.basename(filePath);
        const fileId = new conn.Types.ObjectId();

        const uploadStream = bucket.openUploadStream(filename, {
          id: fileId,
          metadata: {
            contentType: mimeType,
            uploadedBy: "seed",
            sourcePath,
          },
        });

        await pipeline(fs.createReadStream(filePath), uploadStream);

        try {
          await MediaModel.create({
            fileId,
            filename,
            mimeType,
            size: stat.size,
            uploadedBy: "seed",
            sourcePath,
          });
          uploaded += 1;
        } catch (err) {
          await bucket.delete(fileId).catch(() => undefined);
          throw err;
        }
      }),
    );
    console.log(`Uploaded ${uploaded}/${toUpload.length} files...`);
  }

  console.log(`Media seed complete. Uploaded: ${uploaded}, Skipped: ${skipped}`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("Media seed failed:", err);
  process.exit(1);
});
