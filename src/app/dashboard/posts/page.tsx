"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowUpDown, ExternalLink, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Article } from "@/data/articles";
import { useDashboard } from "@/components/dashboard/DashboardStore";

export default function DashboardPostsPage() {
  const { posts, categories, deletePost } = useDashboard();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sorting, setSorting] = useState<SortingState>([]);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLocaleLowerCase("es");
    return posts.filter((post) => {
      if (categoryFilter !== "all" && post.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        post.title.toLocaleLowerCase("es").includes(q) ||
        post.categoryName.toLocaleLowerCase("es").includes(q) ||
        post.slug.toLocaleLowerCase("es").includes(q)
      );
    });
  }, [posts, search, categoryFilter]);

  const columns = useMemo<ColumnDef<Article>[]>(
    () => [
      {
        accessorKey: "title",
        header: ({ column }) => (
          <button
            type="button"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="inline-flex items-center gap-1 text-xs font-medium uppercase text-zinc-400 hover:text-white cursor-pointer"
          >
            Title
            <ArrowUpDown className="h-3.5 w-3.5" />
          </button>
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-3 min-w-[240px]">
            <img
              src={row.original.image}
              alt={row.original.title}
              className="h-10 w-14 rounded object-cover shrink-0 bg-zinc-900"
            />
            <div className="min-w-0">
              <div className="font-medium text-white truncate max-w-sm">{row.original.title}</div>
              <div className="text-xs text-zinc-500 truncate max-w-sm">/{row.original.slug}</div>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "categoryName",
        header: "Category",
        cell: ({ row }) => (
          <span
            style={{ backgroundColor: row.original.categoryColor }}
            className="inline-block rounded px-2 py-0.5 text-[11px] font-semibold uppercase text-white whitespace-nowrap"
          >
            {row.original.categoryName}
          </span>
        ),
      },
      {
        accessorKey: "date",
        header: "Date",
        cell: ({ row }) => (
          <span className="text-zinc-400 whitespace-nowrap text-xs">{row.original.date}</span>
        ),
      },
      {
        accessorKey: "views",
        header: ({ column }) => (
          <button
            type="button"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="inline-flex items-center gap-1 text-xs font-medium uppercase text-zinc-400 hover:text-white cursor-pointer"
          >
            Views
            <ArrowUpDown className="h-3.5 w-3.5" />
          </button>
        ),
        cell: ({ row }) => (
          <span className="text-zinc-300">{row.original.views.toLocaleString("en-US")}</span>
        ),
      },
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        cell: ({ row }) => (
          <div className="flex items-center justify-end gap-1.5">
            <Link
              href={`/dashboard/posts/${row.original.slug}`}
              className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              title="Edit post"
            >
              <Pencil className="h-4 w-4" />
            </Link>
            <Link
              href={`/${row.original.slug}`}
              className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-[#009eed]"
              title="View on site"
            >
              <ExternalLink className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => {
                deletePost(row.original.slug);
                toast.success("Post deleted from local state.");
              }}
              className="rounded p-1.5 text-zinc-400 hover:bg-red-950/60 hover:text-red-400 cursor-pointer"
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ),
      },
    ],
    [deletePost],
  );

  const table = useReactTable({
    data: filteredPosts,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize: 10 },
    },
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                table.setPageIndex(0);
              }}
              placeholder="Search by title or slug…"
              className="w-full rounded-lg border border-[#1f2024] bg-[#0b0b0d] pl-9 pr-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              table.setPageIndex(0);
            }}
            className="rounded-lg border border-[#1f2024] bg-[#0b0b0d] px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
          >
            <option value="all">All categories</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <Link
          href="/dashboard/posts/new"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#009eed] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0086c9] transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Create post</span>
        </Link>
      </div>

      <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900/70 text-xs uppercase text-zinc-400 border-b border-[#1f2024]">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-4 py-3 font-medium">
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-[#1f2024]">
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-10 text-center text-zinc-400">
                    No posts found matching these filters.
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-zinc-900/40">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#1f2024] px-4 py-3 text-xs text-zinc-400">
          <span>
            Showing {table.getRowModel().rows.length} of {filteredPosts.length} posts
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="rounded border border-[#1f2024] bg-zinc-900 px-3 py-1.5 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span>
              Page {table.getState().pagination.pageIndex + 1} of {Math.max(1, table.getPageCount())}
            </span>
            <button
              type="button"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="rounded border border-[#1f2024] bg-zinc-900 px-3 py-1.5 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
