"use client";

import { useEffect, useRef, useState } from "react";
import { PostMeta } from "@/components/shared/PostMeta";

export function LivePostMeta({
  slug,
  author,
  date,
  initialViews,
}: {
  slug: string;
  author: string;
  date: string;
  initialViews?: number;
}) {
  const [views, setViews] = useState<number | undefined>(initialViews);
  const trackedSlugRef = useRef<string | null>(null);

  useEffect(() => {
    if (!slug || trackedSlugRef.current === slug) return;
    if (typeof navigator !== "undefined" && navigator.webdriver) return;
    trackedSlugRef.current = slug;

    let active = true;
    fetch(`/api/articles/${encodeURIComponent(slug)}/view`, {
      method: "POST",
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && typeof data?.views === "number") {
          setViews(data.views);
        }
      })
      .catch((error) => {
        console.error("Failed to record article view:", error);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return <PostMeta author={author} date={date} views={views} />;
}
