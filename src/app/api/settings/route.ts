import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { SettingModel } from "@/lib/models/Setting";

const defaultSettings = {
  siteTitle: "Darpan | Noticias y actualidad en español",
  siteDescription:
    "Portal de noticias de actualidad: mundo, política, negocios, deportes, salud, espectáculos, ciencia y estilo de vida.",
  breakingTickerEnabled: true,
  commentsEnabled: true,
  articlesPerPage: 12,
};

export async function GET() {
  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ settings: defaultSettings });
    }

    const doc = await SettingModel.findOne({ key: "portal" }).lean();
    return NextResponse.json({ settings: doc ?? defaultSettings });
  } catch (error) {
    console.error("GET /api/settings error:", error);
    return NextResponse.json({ error: "Failed to load settings" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const updates = await req.json();
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ settings: { ...defaultSettings, ...updates }, mode: "local" });
    }

    const updated = await SettingModel.findOneAndUpdate(
      { key: "portal" },
      { $set: updates },
      { new: true, upsert: true },
    ).lean();

    return NextResponse.json({ settings: updated });
  } catch (error) {
    console.error("PATCH /api/settings error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
