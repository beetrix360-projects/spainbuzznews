import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ArticleModel } from "@/lib/models/Article";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!slug) {
    return NextResponse.json({ error: "Slug is required" }, { status: 400 });
  }

  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ views: null });
    }

    const updated = await ArticleModel.findOneAndUpdate(
      { slug },
      { $inc: { views: 1 } },
      { new: true },
    )
      .select("views")
      .lean<{ views?: number }>();

    if (!updated) {
      return NextResponse.json({ views: null });
    }

    return NextResponse.json(
      { views: updated.views ?? 0 },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("POST /api/articles/[slug]/view error:", error);
    return NextResponse.json({ error: "Failed to update view count" }, { status: 500 });
  }
}
