import { NextResponse } from "next/server";
import { z } from "zod";
import { ADMIN_ONLY_ROLES, requireRole } from "@/lib/auth/rbac";
import { connectDB } from "@/lib/db";
import { SettingModel } from "@/lib/models/Setting";

const SettingsPatchSchema = z
  .object({
    siteTitle: z.string().trim().min(1).max(160).optional(),
    siteDescription: z.string().trim().max(500).optional(),
    breakingTickerEnabled: z.boolean().optional(),
    commentsEnabled: z.boolean().optional(),
    articlesPerPage: z.number().int().min(1).max(100).optional(),
  })
  .strict();

const defaultSettings = {
  siteTitle: "SpainBuzzToday | Noticias y actualidad en español",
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
  const auth = await requireRole(ADMIN_ONLY_ROLES);
  if (!auth.ok) return auth.error;

  try {
    const parsed = SettingsPatchSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid settings payload" },
        { status: 400 },
      );
    }
    const updates = parsed.data;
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
