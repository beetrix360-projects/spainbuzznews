import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { MediaModel } from "@/lib/models/Media";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const sourcePath = `/${path.join("/")}`;

  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ error: "Database disabled" }, { status: 503 });
    }

    const media = await MediaModel.findOne({ sourcePath }).lean();
    if (!media) {
      return NextResponse.json({ error: "Image not found in database" }, { status: 404 });
    }

    return NextResponse.redirect(
      new URL(`/api/media/${media.fileId.toString()}`, request.url),
    );
  } catch (error) {
    console.error("GET /api/media/path/[...path] error:", error);
    return NextResponse.json({ error: "Failed to load image" }, { status: 500 });
  }
}
