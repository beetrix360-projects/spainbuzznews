"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlignLeft,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Heading2,
  Image as ImageIcon,
  List,
  Quote,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import type { Article, ArticleBlock } from "@/data/articles";
import { authors } from "@/data/authors";
import { useDashboard } from "./DashboardStore";

type EditableBlock = {
  id: string;
  block: ArticleBlock;
};

let nextBlockId = 1;
const makeBlockId = () => `blk-${Date.now()}-${nextBlockId++}`;

function slugifyEs(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function getWordCount(blocks: ArticleBlock[]): number {
  return blocks
    .map((b) => {
      if (b.type === "paragraph" || b.type === "heading" || b.type === "quote") return b.text;
      if (b.type === "list") return b.items.join(" ");
      return b.caption ?? "";
    })
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function sanitizeBlocks(items: EditableBlock[], fallbackTitle: string): ArticleBlock[] {
  const cleaned: ArticleBlock[] = [];
  for (const { block } of items) {
    if (block.type === "paragraph" || block.type === "heading" || block.type === "quote") {
      if (block.text.trim()) {
        cleaned.push({ ...block, text: block.text.trim() });
      }
    } else if (block.type === "image") {
      if (block.src.trim()) {
        cleaned.push({
          type: "image",
          src: block.src.trim(),
          alt: block.alt.trim() || fallbackTitle,
          caption: block.caption?.trim() || undefined,
          wrap: block.wrap !== false,
        });
      }
    } else if (block.type === "list") {
      const listItems = block.items.map((item) => item.trim()).filter(Boolean);
      if (listItems.length > 0) {
        cleaned.push({ type: "list", items: listItems });
      }
    }
  }
  return cleaned;
}

export function PostForm({ initialPost }: { initialPost?: Article }) {
  const router = useRouter();
  const { categories, addPost, updatePost } = useDashboard();
  const isEditing = Boolean(initialPost);

  const [title, setTitle] = useState(initialPost?.title ?? "");
  const [slug, setSlug] = useState(initialPost?.slug ?? "");
  const [categorySlug, setCategorySlug] = useState(
    initialPost?.category ?? categories[0]?.slug ?? "world",
  );
  const [authorSlug, setAuthorSlug] = useState(
    initialPost?.author ?? authors[0]?.slug ?? "admin",
  );
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? "");
  const [image, setImage] = useState(initialPost?.image ?? "/assets/uploads/2018/12/20.jpg");
  const [tagsText, setTagsText] = useState(initialPost?.tags.join(", ") ?? "actualidad");
  const [uploadingTarget, setUploadingTarget] = useState<string | null>(null);

  const [blocks, setBlocks] = useState<EditableBlock[]>(() => {
    if (initialPost?.body?.length) {
      return initialPost.body.map((block) => ({
        id: makeBlockId(),
        block:
          block.type === "image"
            ? { ...block, wrap: block.wrap !== false }
            : block,
      }));
    }
    return [
      { id: makeBlockId(), block: { type: "heading", text: "", level: 2 } },
      { id: makeBlockId(), block: { type: "paragraph", text: "" } },
    ];
  });

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!isEditing) {
      setSlug(slugifyEs(value));
    }
  };

  const addBlock = (block: ArticleBlock) => {
    setBlocks((prev) => [...prev, { id: makeBlockId(), block }]);
  };

  const updateBlock = (id: string, updater: (prev: ArticleBlock) => ArticleBlock) => {
    setBlocks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, block: updater(item.block) } : item)),
    );
  };

  const moveBlock = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= blocks.length) return;
    setBlocks((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUploadImage = async (
    event: ChangeEvent<HTMLInputElement>,
    targetId: "featured" | string,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploadingTarget(targetId);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/media", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok || !data?.item?.url) {
        toast.error(data?.error ?? "Image upload failed.");
        return;
      }

      if (targetId === "featured") {
        setImage(data.item.url);
      } else {
        updateBlock(targetId, (prev) =>
          prev.type === "image" ? { ...prev, src: data.item.url } : prev,
        );
      }
      toast.success("Image uploaded.");
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Failed to upload image.");
    } finally {
      setUploadingTarget(null);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      toast.error("Title is required.");
      return;
    }

    const finalSlug = slug.trim() || slugifyEs(title);
    const selectedCategory = categories.find((c) => c.slug === categorySlug) ?? categories[0];
    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const parsedBody = sanitizeBlocks(blocks, title.trim());

    if (isEditing && initialPost) {
      await updatePost(initialPost.slug, {
        title: title.trim(),
        slug: finalSlug,
        excerpt: excerpt.trim() || `${title.trim()}.`,
        category: selectedCategory.slug,
        categoryName: selectedCategory.name,
        categoryColor: selectedCategory.color,
        author: authorSlug,
        image: image.trim() || initialPost.image,
        tags: tags.length ? tags : ["actualidad"],
        body: parsedBody.length ? parsedBody : initialPost.body,
      });
      toast.success("Post updated in MongoDB.");
      router.push("/dashboard/posts");
      return;
    }

    const finalBody: ArticleBlock[] =
      parsedBody.length > 0
        ? parsedBody
        : [{ type: "paragraph", text: `${title.trim()} — full story.` }];

    const newArticle: Article = {
      slug: finalSlug,
      title: title.trim(),
      excerpt: excerpt.trim() || `${title.trim()}. Última actualización de la redacción.`,
      category: selectedCategory.slug,
      categoryName: selectedCategory.name,
      categoryColor: selectedCategory.color,
      author: authorSlug,
      date: new Intl.DateTimeFormat("es-ES", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date()),
      image: image.trim() || "/assets/uploads/2018/12/20.jpg",
      readMinutes: Math.max(2, Math.ceil(getWordCount(finalBody) / 180)),
      views: 0,
      comments: 0,
      tags: tags.length ? tags : ["actualidad"],
      body: finalBody,
    };

    const saved = await addPost(newArticle);
    if (!saved) return;
    toast.success("Post published to MongoDB.");
    router.push("/dashboard/posts");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/posts"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to posts</span>
        </Link>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#009eed] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0086c9] transition-colors cursor-pointer"
        >
          <Save className="h-4 w-4" />
          <span>{isEditing ? "Save changes" : "Publish post"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="space-y-5 rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                Title *
              </label>
              <input
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Enter post headline…"
                required
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                Slug (URL)
              </label>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="post-url-slug"
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-300 placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                Excerpt / Summary
              </label>
              <textarea
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Short summary for cards and SEO…"
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="!m-0 !text-sm !font-semibold !text-white">
                  Article Content Blocks
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Add as many headings, descriptions, images (with or without text wrap), quotes,
                  and lists as you need.
                </p>
              </div>
              <span className="text-xs text-zinc-500">{blocks.length} blocks</span>
            </div>

            <div className="space-y-4">
              {blocks.map(({ id, block }, index) => (
                <div
                  key={id}
                  className="rounded-lg border border-[#1f2024] bg-zinc-950/70 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#1f2024] pb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#009eed]">
                      {block.type === "heading" && (
                        <>
                          <Heading2 className="h-3.5 w-3.5" />
                          Heading
                        </>
                      )}
                      {block.type === "paragraph" && (
                        <>
                          <AlignLeft className="h-3.5 w-3.5" />
                          Description
                        </>
                      )}
                      {block.type === "image" && (
                        <>
                          <ImageIcon className="h-3.5 w-3.5" />
                          Image ({block.wrap === false ? "Without wrap" : "Wrap text"})
                        </>
                      )}
                      {block.type === "quote" && (
                        <>
                          <Quote className="h-3.5 w-3.5" />
                          Quote
                        </>
                      )}
                      {block.type === "list" && (
                        <>
                          <List className="h-3.5 w-3.5" />
                          List
                        </>
                      )}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveBlock(index, -1)}
                        disabled={index === 0}
                        title="Move up"
                        className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveBlock(index, 1)}
                        disabled={index === blocks.length - 1}
                        title="Move down"
                        className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeBlock(id)}
                        title="Remove block"
                        className="rounded p-1 text-zinc-400 hover:bg-red-950/60 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {block.type === "heading" && (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <select
                        value={block.level ?? 2}
                        onChange={(e) =>
                          updateBlock(id, (prev) =>
                            prev.type === "heading"
                              ? { ...prev, level: Number(e.target.value) as 2 | 3 }
                              : prev,
                          )
                        }
                        className="sm:w-28 rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
                      >
                        <option value={2}>H2</option>
                        <option value={3}>H3</option>
                      </select>
                      <input
                        value={block.text}
                        onChange={(e) =>
                          updateBlock(id, (prev) =>
                            prev.type === "heading" ? { ...prev, text: e.target.value } : prev,
                          )
                        }
                        placeholder="Enter section heading…"
                        className="flex-1 rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
                      />
                    </div>
                  )}

                  {block.type === "paragraph" && (
                    <textarea
                      rows={4}
                      value={block.text}
                      onChange={(e) =>
                        updateBlock(id, (prev) =>
                          prev.type === "paragraph" ? { ...prev, text: e.target.value } : prev,
                        )
                      }
                      placeholder="Write paragraph / description text…"
                      className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
                    />
                  )}

                  {block.type === "quote" && (
                    <textarea
                      rows={2}
                      value={block.text}
                      onChange={(e) =>
                        updateBlock(id, (prev) =>
                          prev.type === "quote" ? { ...prev, text: e.target.value } : prev,
                        )
                      }
                      placeholder="Enter quote text…"
                      className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm italic text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
                    />
                  )}

                  {block.type === "list" && (
                    <textarea
                      rows={4}
                      value={block.items.join("\n")}
                      onChange={(e) =>
                        updateBlock(id, (prev) =>
                          prev.type === "list"
                            ? { ...prev, items: e.target.value.split("\n") }
                            : prev,
                        )
                      }
                      placeholder="One bullet item per line…"
                      className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
                    />
                  )}

                  {block.type === "image" && (
                    <div className="space-y-3">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          value={block.src}
                          onChange={(e) =>
                            updateBlock(id, (prev) =>
                              prev.type === "image" ? { ...prev, src: e.target.value } : prev,
                            )
                          }
                          placeholder="/assets/uploads/2018/12/blog-detail1.jpg or upload…"
                          className="flex-1 rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
                        />
                        <label className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1f2024] bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white hover:border-[#009eed] cursor-pointer shrink-0">
                          <Upload className="h-3.5 w-3.5" />
                          <span>{uploadingTarget === id ? "Uploading…" : "Upload"}</span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/gif,image/webp"
                            className="hidden"
                            onChange={(e) => handleUploadImage(e, id)}
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          value={block.alt}
                          onChange={(e) =>
                            updateBlock(id, (prev) =>
                              prev.type === "image" ? { ...prev, alt: e.target.value } : prev,
                            )
                          }
                          placeholder="Image alt text"
                          className="rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
                        />
                        <input
                          value={block.caption ?? ""}
                          onChange={(e) =>
                            updateBlock(id, (prev) =>
                              prev.type === "image" ? { ...prev, caption: e.target.value } : prev,
                            )
                          }
                          placeholder="Optional image caption"
                          className="rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <span className="text-xs text-zinc-400">Image layout:</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateBlock(id, (prev) =>
                              prev.type === "image" ? { ...prev, wrap: true } : prev,
                            )
                          }
                          className={`rounded-md px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                            block.wrap !== false
                              ? "border-[#009eed] bg-[#009eed]/15 text-[#009eed]"
                              : "border-[#1f2024] bg-zinc-900 text-zinc-400 hover:text-white"
                          }`}
                        >
                          Wrap text (float left)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateBlock(id, (prev) =>
                              prev.type === "image" ? { ...prev, wrap: false } : prev,
                            )
                          }
                          className={`rounded-md px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                            block.wrap === false
                              ? "border-[#009eed] bg-[#009eed]/15 text-[#009eed]"
                              : "border-[#1f2024] bg-zinc-900 text-zinc-400 hover:text-white"
                          }`}
                        >
                          Without wrap (full width)
                        </button>
                      </div>

                      {block.src && (
                        <div className="overflow-hidden rounded-lg border border-[#1f2024] bg-zinc-900 max-h-48">
                          <img
                            src={block.src}
                            alt={block.alt || "Preview"}
                            className="h-full max-h-48 w-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#1f2024]">
              <span className="text-xs text-zinc-400 mr-1">Add block:</span>
              <button
                type="button"
                onClick={() => addBlock({ type: "heading", text: "", level: 2 })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1f2024] bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:border-[#009eed] cursor-pointer"
              >
                <Heading2 className="h-3.5 w-3.5 text-[#009eed]" />
                + Heading
              </button>
              <button
                type="button"
                onClick={() => addBlock({ type: "paragraph", text: "" })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1f2024] bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:border-[#009eed] cursor-pointer"
              >
                <AlignLeft className="h-3.5 w-3.5 text-[#009eed]" />
                + Description
              </button>
              <button
                type="button"
                onClick={() =>
                  addBlock({
                    type: "image",
                    src: "",
                    alt: "",
                    caption: "",
                    wrap: true,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1f2024] bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:border-[#009eed] cursor-pointer"
              >
                <ImageIcon className="h-3.5 w-3.5 text-[#009eed]" />
                + Image
              </button>
              <button
                type="button"
                onClick={() => addBlock({ type: "quote", text: "" })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1f2024] bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:border-[#009eed] cursor-pointer"
              >
                <Quote className="h-3.5 w-3.5 text-[#009eed]" />
                + Quote
              </button>
              <button
                type="button"
                onClick={() => addBlock({ type: "list", items: [""] })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1f2024] bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:border-[#009eed] cursor-pointer"
              >
                <List className="h-3.5 w-3.5 text-[#009eed]" />
                + List
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5 space-y-4">
            <h2 className="!m-0 !text-sm !font-semibold !text-white">Classification</h2>

            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Category</label>
              <select
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Author</label>
              <select
                value={authorSlug}
                onChange={(e) => setAuthorSlug(e.target.value)}
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              >
                {authors.map((author) => (
                  <option key={author.slug} value={author.slug}>
                    {author.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Tags (comma separated)</label>
              <input
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="news, politics"
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5 space-y-4">
            <h2 className="!m-0 !text-sm !font-semibold !text-white">Main / Featured Image</h2>
            <div className="space-y-2">
              <label className="block text-xs text-zinc-400">Image path or URL</label>
              <div className="flex gap-2">
                <input
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="/assets/uploads/2018/12/20.jpg"
                  className="flex-1 min-w-0 rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
                />
                <label className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1f2024] bg-zinc-900 px-3 py-2 text-xs font-medium text-white hover:border-[#009eed] cursor-pointer shrink-0">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadingTarget === "featured" ? "…" : "Upload"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    className="hidden"
                    onChange={(e) => handleUploadImage(e, "featured")}
                  />
                </label>
              </div>
            </div>
            {image && (
              <div className="overflow-hidden rounded-lg border border-[#1f2024] bg-zinc-950 aspect-[16/10]">
                <img src={image} alt="Preview" className="h-full w-full object-cover" />
              </div>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
