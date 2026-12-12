import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { MediaModel } from "@/lib/models/Media";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^[\da-f]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }

  try {
    const conn = await connectDB();
    if (!conn?.connection.db) {
      return NextResponse.json({ error: "Database disabled" }, { status: 503 });
    }

    const fileId = new conn.Types.ObjectId(id);
    const media = await MediaModel.findOne({ fileId }).lean();
    if (!media) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    const bucket = new conn.mongo.GridFSBucket(conn.connection.db, {
      bucketName: "darpanMedia",
    });
    const downloadStream = bucket.openDownloadStream(fileId);
    const responseStream = new ReadableStream<Uint8Array>({
      start(controller) {
        downloadStream.on("data", (chunk: Buffer) => controller.enqueue(new Uint8Array(chunk)));
        downloadStream.on("end", () => controller.close());
        downloadStream.on("error", (error: Error) => controller.error(error));
      },
      cancel() {
        downloadStream.destroy();
      },
    });

    return new NextResponse(responseStream, {
      headers: {
        "Content-Type": media.mimeType,
        "Content-Length": String(media.size),
        "Content-Disposition": `inline; filename="${media.filename.replace(/["\\]/g, "_")}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("GET /api/media/[id] error:", error);
    return NextResponse.json({ error: "Failed to retrieve media" }, { status: 500 });
  }
}
