import { NextResponse } from "next/server";
import { Types } from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { AdSnippet } from "@/lib/models/AdSnippet";
import { AdSnippetUpdateSchema } from "@/lib/validations/ad";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const conn = await connectDB();
    if (!conn) return NextResponse.json({ error: "Database disabled" }, { status: 503 });

    const { id } = await params;
    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid ad id" }, { status: 400 });
    }

    const item = await AdSnippet.findById(id).lean();
    if (!item) return NextResponse.json({ error: "Ad not found" }, { status: 404 });

    return NextResponse.json({ item });
  } catch (error) {
    console.error("GET /api/ads/[id] error:", error);
    return NextResponse.json({ error: "Failed to load ad" }, { status: 500 });
  }
}

async function handleUpdate(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await connectDB();
    if (!conn) return NextResponse.json({ error: "Database disabled" }, { status: 503 });

    const { id } = await params;
    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid ad id" }, { status: 400 });
    }

    const parsed = AdSnippetUpdateSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Validation error" },
        { status: 400 },
      );
    }

    const updated = await AdSnippet.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true },
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Ad not found" }, { status: 404 });
    }

    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error("PUT/PATCH /api/ads/[id] error:", error);
    return NextResponse.json({ error: "Failed to update ad" }, { status: 500 });
  }
}

export const PUT = handleUpdate;
export const PATCH = handleUpdate;

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await connectDB();
    if (!conn) return NextResponse.json({ error: "Database disabled" }, { status: 503 });

    const { id } = await params;
    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid ad id" }, { status: 400 });
    }

    const deleted = await AdSnippet.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Ad not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    console.error("DELETE /api/ads/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete ad" }, { status: 500 });
  }
}
