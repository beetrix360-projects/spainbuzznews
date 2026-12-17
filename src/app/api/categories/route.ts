import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { MANAGER_ROLES, requireRole } from "@/lib/auth/rbac";
import { connectDB } from "@/lib/db";
import { CategoryModel } from "@/lib/models/Category";
import { categories as seedCategories } from "@/data/categories";

const CategoryCreateSchema = z.object({
  slug: z.string().trim().min(1).max(80).regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(1).max(80),
  description: z.string().trim().max(300).optional().default(""),
  color: z.string().trim().regex(/^#[0-9a-fA-F]{3,8}$/).optional().default("#009eed"),
});

export async function GET() {
  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ categories: seedCategories });
    }
    const categories = await CategoryModel.find().sort({ name: 1 }).lean();
    return NextResponse.json({ categories });
  } catch (error) {
    console.error("GET /api/categories error:", error);
    return NextResponse.json({ error: "Failed to load categories" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const auth = await requireRole(MANAGER_ROLES);
  if (!auth.ok) return auth.error;

  try {
    const parsed = CategoryCreateSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid category payload" },
        { status: 400 },
      );
    }
    const body = parsed.data;
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json(
        { error: "Database is disabled; categories cannot be saved." },
        { status: 503 },
      );
    }

    const exists = await CategoryModel.findOne({ slug: body.slug }).lean();
    if (exists) {
      return NextResponse.json({ error: "Category slug already exists" }, { status: 409 });
    }

    const created = await CategoryModel.create(body);
    revalidateTag("categories", "max");
    revalidatePath("/");
    revalidatePath(`/category/${created.slug}`);
    return NextResponse.json({ category: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/categories error:", error);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
