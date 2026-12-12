"use client";

import Link from "next/link";
import { useDashboard } from "@/components/dashboard/DashboardStore";
import { PostForm } from "@/components/dashboard/PostForm";

export function EditPostClient({ slug }: { slug: string }) {
  const { posts } = useDashboard();
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-8 text-center space-y-3">
        <h2 className="!m-0 !text-lg !font-semibold !text-white">Post not found</h2>
        <p className="text-sm text-zinc-400">
          No post found with slug <code className="text-zinc-200">{slug}</code>.
        </p>
        <Link href="/dashboard/posts" className="inline-block text-sm text-[#009eed] hover:underline">
          Back to posts list
        </Link>
      </div>
    );
  }

  return <PostForm initialPost={post} />;
}
