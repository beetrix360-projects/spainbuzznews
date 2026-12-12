import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { ArticleModel } from "@/lib/models/Article";
import { getArticle } from "@/data/articles";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  try {
    const conn = await connectDB();
    if (!conn) {
      const article = getArticle(slug);
      if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json({ article });
    }

    const article = await ArticleModel.findOne({ slug }).lean();
    if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ article });
  } catch (error) {
    console.error("GET /api/articles/[slug] error:", error);
    return NextResponse.json({ error: "Failed to fetch article" }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  try {
    const updates = await req.json();
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ article: { slug, ...updates }, mode: "local" });
    }

    const updated = await ArticleModel.findOneAndUpdate(
      { slug },
      { $set: updates },
      { new: true },
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    revalidateTag("articles", "max");
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/${slug}`);
    revalidatePath(`/category/${(updated as { category?: string }).category ?? "world"}`);

    return NextResponse.json({ article: updated });
  } catch (error) {
    console.error("PATCH /api/articles/[slug] error:", error);
    return NextResponse.json({ error: "Failed to update article" }, { status: 500 });
  }
}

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

    const deleted = await ArticleModel.findOneAndDelete({ slug }).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    revalidateTag("articles", "max");
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/${slug}`);
    revalidatePath(`/category/${(deleted as { category?: string }).category ?? "world"}`);

    return NextResponse.json({ deleted: true, slug });
  } catch (error) {
    console.error("DELETE /api/articles/[slug] error:", error);
    return NextResponse.json({ error: "Failed to delete article" }, { status: 500 });
  }
}
