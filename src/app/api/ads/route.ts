import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { AdSnippet } from "@/lib/models/AdSnippet";
import { AdSnippetCreateSchema } from "@/lib/validations/ad";

export async function GET(req: Request) {
  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ items: [] });
    }

    const { searchParams } = new URL(req.url);
    const pageType = searchParams.get("pageType");
    const position = searchParams.get("position");
    const activeOnly = searchParams.get("activeOnly") === "true";

    const query: Record<string, unknown> = {
      isArticleOverride: { $ne: true },
    };
    if (pageType) query.pageType = pageType;
    if (position) query.position = position;
    if (activeOnly) query.enabled = true;

    const items = await AdSnippet.find(query)
      .sort({ pageType: 1, position: 1, name: 1 })
      .lean();

    return NextResponse.json({ items });
  } catch (error) {
    console.error("GET /api/ads error:", error);
    return NextResponse.json({ error: "Failed to load ads" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ error: "Database disabled" }, { status: 503 });
    }

    const parsed = AdSnippetCreateSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Validation error" },
        { status: 400 },
      );
    }

    const exists = await AdSnippet.findOne({ name: parsed.data.name }).lean();
    if (exists) {
      return NextResponse.json(
        { error: "An ad with this name already exists" },
        { status: 409 },
      );
    }

    const created = await AdSnippet.create(parsed.data);
    return NextResponse.json({ item: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/ads error:", error);
    return NextResponse.json({ error: "Failed to create ad" }, { status: 500 });
  }
}
