import Link from "next/link";
import { getAuthor } from "@/data/authors";

export function PostMeta({
  author,
  date,
  comments,
  views,
  compact = false,
}: {
  author: string;
  date: string;
  comments?: number;
  views?: number;
  compact?: boolean;
}) {
  const resolved = getAuthor(author);
  return (
    <div className="post-meta">
      <span>
        <i aria-hidden="true">&#128100;</i>
        <Link href={`/author/${author}`}>{resolved.name}</Link>
      </span>
      <span>
        <i aria-hidden="true">&#128197;</i>
        {date}
      </span>
      {!compact && typeof comments === "number" && (
        <span>
          <i aria-hidden="true">&#128172;</i>
          {comments} comentarios
        </span>
      )}
      {!compact && typeof views === "number" && (
        <span>
          <i aria-hidden="true">&#128065;</i>
          {views.toLocaleString("es-ES")} lecturas
        </span>
      )}
    </div>
  );
}
