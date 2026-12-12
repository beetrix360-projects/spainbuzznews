import { NextResponse } from "next/server";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { MediaModel } from "@/lib/models/Media";

export const maxDuration = 60;

const MAX_FILE_SIZE = 100 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ error: "Database disabled" }, { status: 503 });
    }

    const items = await MediaModel.find().sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      items: items.map((item) => ({
        id: item.fileId.toString(),
        filename: item.filename,
        mimeType: item.mimeType,
        size: item.size,
        uploadedAt: item.createdAt,
        url: `/api/media/${item.fileId.toString()}`,
        sourcePath: item.sourcePath,
      })),
    });
  } catch (error) {
    console.error("GET /api/media error:", error);
    return NextResponse.json({ error: "Failed to load media" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "Choose an image or video to upload." }, { status: 400 });
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Supported files are JPG, PNG, GIF, WebP, MP4, WebM, and MOV." },
        { status: 415 },
      );
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "Files must be 100 MB or smaller." }, { status: 413 });
    }

    const conn = await connectDB();
    if (!conn?.connection.db) {
      return NextResponse.json({ error: "Database disabled" }, { status: 503 });
    }

    const safeFilename =
      file.name.replace(/[^\w.-]+/g, "_").slice(0, 120) || "upload";
    const fileId = new conn.Types.ObjectId();
    const bucket = new conn.mongo.GridFSBucket(conn.connection.db, {
      bucketName: "darpanMedia",
    });
    const uploadStream = bucket.openUploadStream(safeFilename, {
      id: fileId,
      metadata: {
        contentType: file.type,
        uploadedBy: session.user?.email ?? "",
      },
    });
    const reader = file.stream().getReader();
    const source = Readable.from(
      (async function* () {
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) return;
            yield value;
          }
        } finally {
          reader.releaseLock();
        }
      })(),
    );
    await pipeline(source, uploadStream);

    try {
      await MediaModel.create({
        fileId,
        filename: safeFilename,
        mimeType: file.type,
        size: file.size,
        uploadedBy: session.user?.email ?? "",
      });
    } catch (error) {
      await bucket.delete(fileId);
      throw error;
    }

    return NextResponse.json(
      {
        item: {
          id: fileId.toString(),
          filename: safeFilename,
          mimeType: file.type,
          size: file.size,
          url: `/api/media/${fileId.toString()}`,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/media error:", error);
    return NextResponse.json({ error: "Failed to upload media" }, { status: 500 });
  }
}
