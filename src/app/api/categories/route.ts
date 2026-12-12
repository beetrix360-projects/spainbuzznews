import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { CategoryModel } from "@/lib/models/Category";
import { categories as seedCategories } from "@/data/categories";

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
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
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
