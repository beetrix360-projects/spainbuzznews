import { cacheTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { ArticleModel } from "@/lib/models/Article";
import { CategoryModel } from "@/lib/models/Category";
import {
  articles as seedArticles,
  getArticle as getSeedArticle,
  getArticlesByAuthor as getSeedByAuthor,
  getArticlesByCategory as getSeedByCategory,
  getArticlesByTag as getSeedByTag,
  getPopularArticles as getSeedPopular,
  getRelatedArticles as getSeedRelated,
  type Article,
  type ArticleBlock,
} from "@/data/articles";
import {
  categories as seedCategories,
  type Category,
} from "@/data/categories";

function serializeArticle(doc: Record<string, unknown>): Article {
  return {
    slug: String(doc.slug ?? ""),
    title: String(doc.title ?? ""),
    excerpt: String(doc.excerpt ?? ""),
    category: String(doc.category ?? ""),
    categoryName: String(doc.categoryName ?? ""),
    categoryColor: String(doc.categoryColor ?? "#009eed"),
    author: String(doc.author ?? "admin"),
    date: String(doc.date ?? ""),
    image: String(doc.image ?? ""),
    readMinutes: Number(doc.readMinutes ?? 4),
    views: Number(doc.views ?? 0),
    comments: Number(doc.comments ?? 0),
    tags: Array.isArray(doc.tags) ? doc.tags.map(String) : ["actualidad"],
    body: Array.isArray(doc.body) ? (doc.body as ArticleBlock[]) : [],
    video: doc.video ? String(doc.video) : undefined,
  };
}

function serializeCategory(doc: Record<string, unknown>): Category {
  return {
    slug: String(doc.slug ?? ""),
    name: String(doc.name ?? ""),
    color: String(doc.color ?? "#009eed"),
    count: Number(doc.count ?? 0),
    parent: doc.parent ? String(doc.parent) : undefined,
    description: String(doc.description ?? ""),
  };
}

export async function getAllArticles(): Promise<Article[]> {
  "use cache";
  cacheTag("articles");
  try {
    const conn = await connectDB();
    if (!conn) return seedArticles;
    const docs = await ArticleModel.find({ status: "published" })
      .sort({ createdAt: -1 })
      .lean<Record<string, unknown>[]>();
    return docs.length > 0 ? docs.map(serializeArticle) : seedArticles;
  } catch {
    return seedArticles;
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  "use cache";
  cacheTag("articles", `article-${slug}`);
  try {
    const conn = await connectDB();
    if (!conn) return getSeedArticle(slug);
    const doc = await ArticleModel.findOne({ slug, status: "published" }).lean<
      Record<string, unknown>
    >();
    return doc ? serializeArticle(doc) : undefined;
  } catch {
    return getSeedArticle(slug);
  }
}

export async function getAllCategories(): Promise<Category[]> {
  "use cache";
  cacheTag("categories");
  try {
    const conn = await connectDB();
    if (!conn) return seedCategories;
    const docs = await CategoryModel.find().lean<Record<string, unknown>[]>();
    return docs.length > 0 ? docs.map(serializeCategory) : seedCategories;
  } catch {
    return seedCategories;
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  "use cache";
  cacheTag("categories", `category-${slug}`);
  try {
    const conn = await connectDB();
    if (!conn) return seedCategories.find((c) => c.slug === slug);
    const doc = await CategoryModel.findOne({ slug }).lean<Record<string, unknown>>();
    return doc ? serializeCategory(doc) : seedCategories.find((c) => c.slug === slug);
  } catch {
    return seedCategories.find((c) => c.slug === slug);
  }
}

export async function getArticlesForCategory(slug: string): Promise<Article[]> {
  "use cache";
  cacheTag("articles", `category-${slug}`);
  try {
    const conn = await connectDB();
    if (!conn) {
      return slug === "trending" ? getSeedPopular(12) : getSeedByCategory(slug);
    }
    if (slug === "trending") {
      const docs = await ArticleModel.find({ status: "published" })
        .sort({ views: -1 })
        .limit(12)
        .lean<Record<string, unknown>[]>();
      return docs.map(serializeArticle);
    }
    const docs = await ArticleModel.find({ category: slug, status: "published" })
      .sort({ createdAt: -1 })
      .lean<Record<string, unknown>[]>();
    return docs.map(serializeArticle);
  } catch {
    return slug === "trending" ? getSeedPopular(12) : getSeedByCategory(slug);
  }
}

export async function getArticlesForAuthor(authorSlug: string): Promise<Article[]> {
  "use cache";
  cacheTag("articles", `author-${authorSlug}`);
  try {
    const conn = await connectDB();
    if (!conn) return getSeedByAuthor(authorSlug);
    const docs = await ArticleModel.find({ author: authorSlug, status: "published" })
      .sort({ createdAt: -1 })
      .lean<Record<string, unknown>[]>();
    return docs.map(serializeArticle);
  } catch {
    return getSeedByAuthor(authorSlug);
  }
}

export async function getArticlesForTag(tag: string): Promise<Article[]> {
  "use cache";
  cacheTag("articles", `tag-${tag}`);
  try {
    const conn = await connectDB();
    if (!conn) return getSeedByTag(tag);
    const docs = await ArticleModel.find({ tags: tag, status: "published" })
      .sort({ createdAt: -1 })
      .lean<Record<string, unknown>[]>();
    return docs.map(serializeArticle);
  } catch {
    return getSeedByTag(tag);
  }
}

export async function getPopularArticlesFromDB(limit = 6): Promise<Article[]> {
  "use cache";
  cacheTag("articles");
  try {
    const conn = await connectDB();
    if (!conn) return getSeedPopular(limit);
    const docs = await ArticleModel.find({ status: "published" })
      .sort({ views: -1 })
      .limit(limit)
      .lean<Record<string, unknown>[]>();
    return docs.length > 0 ? docs.map(serializeArticle) : getSeedPopular(limit);
  } catch {
    return getSeedPopular(limit);
  }
}

export async function getRelatedArticlesFromDB(
  article: Article,
  limit = 3,
): Promise<Article[]> {
  "use cache";
  cacheTag("articles");
  try {
    const conn = await connectDB();
    if (!conn) return getSeedRelated(article, limit);
    const sameCategory = await ArticleModel.find({
      slug: { $ne: article.slug },
      category: article.category,
      status: "published",
    })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean<Record<string, unknown>[]>();

    if (sameCategory.length >= limit) {
      return sameCategory.map(serializeArticle);
    }

    const excludeSlugs = [
      article.slug,
      ...sameCategory.map((doc) => String(doc.slug)),
    ];
    const rest = await ArticleModel.find({
      slug: { $nin: excludeSlugs },
      status: "published",
    })
      .sort({ createdAt: -1 })
      .limit(limit - sameCategory.length)
      .lean<Record<string, unknown>[]>();

    return [...sameCategory, ...rest].map(serializeArticle);
  } catch {
    return getSeedRelated(article, limit);
  }
}
