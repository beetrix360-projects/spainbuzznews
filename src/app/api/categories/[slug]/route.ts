import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { CategoryModel } from "@/lib/models/Category";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ deleted: true, slug, mode: "local" });
    }

    const deleted = await CategoryModel.findOneAndDelete({ slug }).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }
    revalidateTag("categories", "max");
    revalidatePath("/");
    revalidatePath(`/category/${slug}`);
    return NextResponse.json({ deleted: true, slug });
  } catch (error) {
    console.error("DELETE /api/categories/[slug] error:", error);
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 });
  }
}
