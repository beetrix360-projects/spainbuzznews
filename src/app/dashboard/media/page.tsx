"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Copy,
  FileImage,
  FileVideo,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useDashboard } from "@/components/dashboard/DashboardStore";

type MediaItem = {
  id: string;
  filename: string;
  mimeType: string;
  size?: number;
  uploadedAt?: string;
  url: string;
  sourcePath?: string;
  source?: "upload" | "post";
  articleTitle?: string;
  category?: string;
};

const MAX_FILE_SIZE = 100 * 1024 * 1024;
const ACCEPTED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function DashboardMediaPage() {
  const { posts } = useDashboard();
  const fileInput = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [queuedFiles, setQueuedFiles] = useState<File[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isDragActive, setIsDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const loadMedia = useCallback(async () => {
    try {
      const response = await fetch("/api/media");
      const data = (await response.json()) as { items?: MediaItem[]; error?: string };
      if (!response.ok) throw new Error(data.error ?? "Failed to load media.");
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load media.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function fetchMedia() {
      try {
        const response = await fetch("/api/media");
        const data = (await response.json()) as { items?: MediaItem[]; error?: string };
        if (!response.ok) throw new Error(data.error ?? "Failed to load media.");
        if (active) setItems(Array.isArray(data.items) ? data.items : []);
      } catch (error) {
        if (active) {
          toast.error(error instanceof Error ? error.message : "Failed to load media.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void fetchMedia();
    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    const seenImages = new Set(
      items.flatMap((item) => [item.url, item.sourcePath].filter((value): value is string => Boolean(value))),
    );
    const postImages: MediaItem[] = [];

    for (const post of posts) {
      if (!post.image || seenImages.has(post.image)) continue;
      seenImages.add(post.image);
      const extension = post.image.split("?")[0].split(".").pop()?.toLowerCase();
      const mimeType =
        extension === "png"
          ? "image/png"
          : extension === "gif"
            ? "image/gif"
            : extension === "webp"
              ? "image/webp"
              : "image/jpeg";
      postImages.push({
        id: `post:${post.image}`,
        filename: post.image.split("/").pop() || post.title,
        mimeType,
        url: post.image,
        source: "post",
        articleTitle: post.title,
        category: post.categoryName,
      });
    }

    const allItems = [
      ...items.map((item) => ({ ...item, source: "upload" as const })),
      ...postImages,
    ];
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return allItems;
    return allItems.filter((item) =>
      [item.filename, item.articleTitle, item.category]
        .some((value) => value?.toLowerCase().includes(normalizedQuery)),
    );
  }, [items, posts, query]);

  const addFilesToQueue = (files: File[]) => {
    const accepted: File[] = [];
    for (const file of files) {
      if (!ACCEPTED_TYPES.has(file.type)) {
        toast.error(`${file.name}: Unsupported file type.`);
      } else if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name}: Files must be 100 MB or smaller.`);
      } else {
        accepted.push(file);
      }
    }

    if (accepted.length > 0) {
      setQueuedFiles((current) => [
        ...current,
        ...accepted.filter(
          (file) =>
            !current.some(
              (queued) =>
                queued.name === file.name &&
                queued.size === file.size &&
                queued.lastModified === file.lastModified,
            ),
        ),
      ]);
    }
  };

  const handleFileInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    addFilesToQueue(Array.from(event.target.files ?? []));
    event.target.value = "";
  };

  const handleUpload = async () => {
    if (queuedFiles.length === 0) return;

    const failedFiles: File[] = [];
    let uploadedCount = 0;
    let firstError = "";
    setUploading(true);
    setUploadProgress(0);

    for (const [index, file] of queuedFiles.entries()) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await fetch("/api/media", { method: "POST", body: formData });
        const data = (await response.json()) as { error?: string };
        if (!response.ok) {
          failedFiles.push(file);
          firstError ||= `${file.name}: ${data.error ?? "Upload failed."}`;
        } else {
          uploadedCount += 1;
        }
      } catch {
        failedFiles.push(file);
        firstError ||= `${file.name}: Could not connect to the server.`;
      }

      setUploadProgress(index + 1);
    }

    setQueuedFiles(failedFiles);
    setUploading(false);
    if (uploadedCount > 0) {
      toast.success(`${uploadedCount} file${uploadedCount === 1 ? "" : "s"} uploaded successfully.`);
      await loadMedia();
    }
    if (firstError) toast.error(firstError);
    if (failedFiles.length === 0) setIsUploadOpen(false);
  };

  const copyPath = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Media URL copied to clipboard.");
    } catch {
      toast.error("Failed to copy media URL.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Media Library</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Browse images used in posts and manage your uploaded images and videos.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsUploadOpen(true)}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#009eed] px-5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,158,237,0.25)] transition hover:bg-[#008bd1] sm:w-auto"
        >
          <Upload className="h-4 w-4" />
          Upload New File
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search media by filename..."
            aria-label="Search media by filename"
            className="h-10 w-full rounded-lg border border-[#1f2024] bg-[#0b0b0d] pl-9 pr-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#009eed]"
          />
        </div>
        <span className="text-xs text-zinc-400">{filteredItems.length} files</span>
      </div>

      {loading ? (
        <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-10 text-center text-sm text-zinc-400">
          Loading media...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#2a2d32] bg-[#0b0b0d] px-6 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#009eed]/10 text-[#009eed]">
            <Upload className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm font-semibold text-white">
            {query ? "No matching media found" : "Your media library is empty"}
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Select Upload New File to add images and videos.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filteredItems.map((item) => {
            const isVideo = item.mimeType.startsWith("video/");
            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-xl border border-[#1f2024] bg-[#0b0b0d]"
              >
                <div className="flex aspect-video items-center justify-center overflow-hidden bg-black">
                  {isVideo ? (
                    <video
                      src={item.url}
                      controls
                      preload="metadata"
                      className="h-full w-full object-contain"
                      aria-label={item.filename}
                    />
                  ) : (
                    <Image
                      src={item.url}
                      alt={item.articleTitle ?? item.filename}
                      width={640}
                      height={360}
                      loading="lazy"
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>
                <div className="space-y-3 p-3">
                  <div className="flex min-w-0 items-center gap-2">
                    {isVideo ? (
                      <FileVideo className="h-4 w-4 shrink-0 text-[#009eed]" />
                    ) : (
                      <FileImage className="h-4 w-4 shrink-0 text-[#009eed]" />
                    )}
                    <p className="truncate text-sm font-medium text-white" title={item.filename}>
                      {item.source === "post" ? item.articleTitle : item.filename}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                    <span>
                      {item.source === "post"
                        ? item.category ?? "Article image"
                        : formatFileSize(item.size ?? 0)}
                    </span>
                    {item.uploadedAt && (
                      <time dateTime={item.uploadedAt}>
                        {new Date(item.uploadedAt).toLocaleDateString()}
                      </time>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyPath(item.url)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1f2024] bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-[#009eed] hover:text-white"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy media URL
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {isUploadOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !uploading) setIsUploadOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="media-upload-title"
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#252a30] bg-[#0b0d10] shadow-2xl"
          >
            <header className="flex items-start justify-between border-b border-[#1f2024] px-6 py-5">
              <div>
                <h2 id="media-upload-title" className="text-lg font-bold text-white">
                  Upload Media
                </h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Add images and videos to your media library.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsUploadOpen(false)}
                disabled={uploading}
                aria-label="Close upload dialog"
                className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="space-y-5 p-6">
              <input
                ref={fileInput}
                type="file"
                accept="image/jpeg,image/png,image/gif,image/webp,video/mp4,video/webm,video/quicktime"
                multiple
                onChange={handleFileInput}
                className="sr-only"
                aria-label="Choose image or video files"
              />
              <div
                role="button"
                tabIndex={0}
                onClick={() => !uploading && fileInput.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    if (!uploading) fileInput.current?.click();
                  }
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  if (!uploading) setIsDragActive(true);
                }}
                onDragLeave={(event) => {
                  if (event.currentTarget === event.target) setIsDragActive(false);
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  setIsDragActive(false);
                  if (!uploading) addFilesToQueue(Array.from(event.dataTransfer.files));
                }}
                className={`relative flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition ${
                  isDragActive
                    ? "border-[#009eed] bg-[#009eed]/10"
                    : "border-[#303640] bg-[#101317] hover:border-[#009eed] hover:bg-[#009eed]/5"
                } ${uploading ? "cursor-not-allowed opacity-60" : ""}`}
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#009eed]/10 text-[#009eed]">
                  <Upload className="h-8 w-8" />
                </div>
                <p className="text-base font-semibold text-white">
                  {isDragActive ? "Drop your files here" : "Drag & drop files here"}
                </p>
                <p className="mt-1 text-sm text-zinc-400">or click to browse from your device</p>
                <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs text-zinc-400">
                  <span className="rounded-full border border-[#303640] px-3 py-1">JPG, PNG, GIF, WebP</span>
                  <span className="rounded-full border border-[#303640] px-3 py-1">MP4, WebM, MOV</span>
                  <span className="rounded-full border border-[#303640] px-3 py-1">Up to 100 MB each</span>
                </div>
              </div>

              {queuedFiles.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">
                      Files in queue ({queuedFiles.length})
                    </h3>
                    {!uploading && (
                      <button
                        type="button"
                        onClick={() => setQueuedFiles([])}
                        className="text-xs text-zinc-400 transition hover:text-white"
                      >
                        Clear all
                      </button>
                    )}
                  </div>
                  <ul className="max-h-48 space-y-2 overflow-y-auto">
                    {queuedFiles.map((file, index) => (
                      <li
                        key={`${file.name}-${file.size}-${file.lastModified}`}
                        className="flex items-center gap-3 rounded-lg border border-[#22272d] bg-[#111418] px-3 py-2.5"
                      >
                        {file.type.startsWith("video/") ? (
                          <FileVideo className="h-4 w-4 shrink-0 text-[#009eed]" />
                        ) : (
                          <FileImage className="h-4 w-4 shrink-0 text-[#009eed]" />
                        )}
                        <span className="min-w-0 flex-1 truncate text-sm text-zinc-200">
                          {file.name}
                        </span>
                        <span className="shrink-0 text-xs text-zinc-500">
                          {formatFileSize(file.size)}
                        </span>
                        {!uploading && (
                          <button
                            type="button"
                            onClick={() =>
                              setQueuedFiles((current) => current.filter((_, i) => i !== index))
                            }
                            aria-label={`Remove ${file.name}`}
                            className="rounded p-1 text-zinc-500 transition hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {uploading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Uploading files to MongoDB...</span>
                    <span>{uploadProgress}/{queuedFiles.length}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-[#009eed] transition-all"
                      style={{ width: `${queuedFiles.length ? (uploadProgress / queuedFiles.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#1f2024] pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  disabled={uploading}
                  className="rounded-lg border border-[#303640] px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-800 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleUpload()}
                  disabled={uploading || queuedFiles.length === 0}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#009eed] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#008bd1] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Upload className="h-4 w-4" />
                  {uploading ? "Uploading..." : "Start Upload"}
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
