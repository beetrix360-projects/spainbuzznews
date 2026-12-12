import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { ArticleModel } from "@/lib/models/Article";
import { articles as seedArticles, searchArticles } from "@/data/articles";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() ?? "";

  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ articles: q ? searchArticles(q) : seedArticles });
    }

    const filter: Record<string, unknown> = {};
    if (q) {
      const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [
        { title: regex },
        { excerpt: regex },
        { categoryName: regex },
        { tags: regex },
      ];
    }

    const articles = await ArticleModel.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ articles });
  } catch (error) {
    console.error("GET /api/articles error:", error);
    return NextResponse.json({ error: "Failed to load articles" }, { status: 500 });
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
        { error: "Database is disabled; posts cannot be saved." },
        { status: 503 },
      );
    }

    const exists = await ArticleModel.findOne({ slug: body.slug }).lean();
    if (exists) {
      return NextResponse.json({ error: "An article with this slug already exists" }, { status: 409 });
    }

    const created = await ArticleModel.create({
      ...body,
      status: body.status ?? "published",
    });

    revalidateTag("articles", "max");
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/${created.slug}`);
    revalidatePath(`/category/${created.category}`);

    return NextResponse.json({ article: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/articles error:", error);
    return NextResponse.json({ error: "Failed to create article" }, { status: 500 });
  }
}
