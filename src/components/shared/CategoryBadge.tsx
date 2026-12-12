import Link from "next/link";
import { getCategory } from "@/data/categories";

export function CategoryBadge({ slug, name, color }: { slug: string; name?: string; color?: string }) {
  const category = getCategory(slug);
  return (
    <Link
      href={`/category/${slug}`}
      className="category-badge"
      style={{ background: color ?? category.color }}
    >
      {name ?? category.name}
    </Link>
  );
}
