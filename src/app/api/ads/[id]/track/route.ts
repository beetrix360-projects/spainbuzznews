import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { AdSnippet } from "@/lib/models/AdSnippet";

const TrackSchema = z.object({
  event: z.enum(["impression", "click", "close"]),
});

const FIELD_BY_EVENT = {
  impression: "analytics.impressions",
  click: "analytics.clicks",
  close: "analytics.closes",
} as const;

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^[\da-f]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid ad id" }, { status: 400 });
  }

  try {
    const body = await req.json();
    const parsed = TrackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid tracking event" }, { status: 400 });
    }

    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ ok: true, tracked: false });
    }

    const field = FIELD_BY_EVENT[parsed.data.event];
    const updated = await AdSnippet.findByIdAndUpdate(
      id,
      { $inc: { [field]: 1 } },
      { new: true },
    )
      .select("analytics")
      .lean();

    if (!updated) {
      return NextResponse.json({ error: "Ad not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, analytics: updated.analytics });
  } catch (error) {
    console.error("POST /api/ads/[id]/track error:", error);
    return NextResponse.json({ error: "Failed to track ad event" }, { status: 500 });
  }
}
