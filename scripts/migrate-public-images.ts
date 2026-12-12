import dotenv from "dotenv";
import { createReadStream } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db";
import { MediaModel } from "../src/lib/models/Media";

dotenv.config({ path: ".env.local" });

const imageMimeTypes: Record<string, string> = {
  ".gif": "image/gif",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

async function findImages(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return findImages(entryPath);
      if (entry.isFile() && imageMimeTypes[path.extname(entry.name).toLowerCase()]) {
        return [entryPath];
      }
      return [];
    }),
  );
  return nested.flat();
}

async function main() {
  const publicDir = path.resolve(process.cwd(), "public");
  const images = await findImages(publicDir);

  if (process.argv.includes("--dry-run")) {
    console.log(`Found ${images.length} local images to migrate.`);
    return;
  }

  const conn = await connectDB();
  if (!conn?.connection.db) {
    throw new Error("MongoDB is disabled. Set USE_DATABASE=true in .env.local.");
  }

  const bucket = new conn.mongo.GridFSBucket(conn.connection.db, {
    bucketName: "darpanMedia",
  });
  let uploaded = 0;
  let skipped = 0;

  try {
    for (const filePath of images) {
      const sourcePath = `/${path.relative(publicDir, filePath).split(path.sep).join("/")}`;
      const existing = await MediaModel.findOne({ sourcePath }).lean();
      if (existing) {
        skipped += 1;
        continue;
      }

      const fileStats = await stat(filePath);
      const extension = path.extname(filePath).toLowerCase();
      const filename = path.basename(filePath);
      const fileId = new conn.Types.ObjectId();
      const uploadStream = bucket.openUploadStream(filename, {
        id: fileId,
        metadata: { contentType: imageMimeTypes[extension], sourcePath },
      });

      await pipeline(createReadStream(filePath), uploadStream);
      try {
        await MediaModel.create({
          fileId,
          filename,
          mimeType: imageMimeTypes[extension],
          size: fileStats.size,
          uploadedBy: "public-assets-migration",
          sourcePath,
        });
      } catch (error) {
        await bucket.delete(fileId);
        throw error;
      }

      uploaded += 1;
      if (uploaded % 25 === 0) {
        console.log(`Uploaded ${uploaded}/${images.length - skipped} images.`);
      }
    }

    console.log(`Migration complete. Uploaded ${uploaded}; skipped ${skipped} already stored.`);
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((error) => {
  console.error("Image migration failed:", error);
  process.exitCode = 1;
});
