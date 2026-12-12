import { NextResponse } from "next/server";
import { Types } from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { AdSnippet } from "@/lib/models/AdSnippet";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await connectDB();
    if (!conn) return NextResponse.json({ error: "Database disabled" }, { status: 503 });

    const { ids, action } = (await req.json()) as {
      ids?: string[];
      action?: "enable" | "disable" | "delete";
    };

    if (!Array.isArray(ids) || ids.length === 0 || !action) {
      return NextResponse.json({ error: "Invalid bulk request" }, { status: 400 });
    }

    const objectIds = ids.filter((id) => Types.ObjectId.isValid(id));
    if (objectIds.length === 0) {
      return NextResponse.json({ error: "No valid ad ids" }, { status: 400 });
    }

    if (action === "delete") {
      await AdSnippet.deleteMany({ _id: { $in: objectIds } });
    } else {
      await AdSnippet.updateMany(
        { _id: { $in: objectIds } },
        { $set: { enabled: action === "enable", status: action === "enable" } },
      );
    }

    return NextResponse.json({ ok: true, count: objectIds.length });
  } catch (error) {
    console.error("POST /api/ads/bulk error:", error);
    return NextResponse.json({ error: "Bulk action failed" }, { status: 500 });
  }
}
