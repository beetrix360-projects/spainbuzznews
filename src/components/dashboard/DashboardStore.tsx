"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { articles as seedArticles, type Article } from "@/data/articles";
import { categories as seedCategories, type Category } from "@/data/categories";

export type DashboardSettings = {
  siteTitle: string;
  siteDescription: string;
  breakingTickerEnabled: boolean;
  commentsEnabled: boolean;
  articlesPerPage: number;
};

type DashboardContextValue = {
  posts: Article[];
  categories: Category[];
  settings: DashboardSettings;
  loading: boolean;
  addPost: (post: Article) => Promise<boolean>;
  updatePost: (slug: string, updated: Partial<Article>) => Promise<void>;
  deletePost: (slug: string) => Promise<void>;
  addCategory: (category: Category) => Promise<boolean>;
  updateCategory: (slug: string, updated: Partial<Category>) => void;
  deleteCategory: (slug: string) => Promise<void>;
  updateSettings: (updated: Partial<DashboardSettings>) => Promise<void>;
};

const DashboardContext = createContext<DashboardContextValue | null>(null);

const initialSettings: DashboardSettings = {
  siteTitle: "SpainBuzzToday | Noticias y actualidad en español",
  siteDescription:
    "Portal de noticias de actualidad: mundo, política, negocios, deportes, salud, espectáculos, ciencia y estilo de vida.",
  breakingTickerEnabled: true,
  commentsEnabled: true,
  articlesPerPage: 12,
};

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Article[]>(seedArticles);
  const [categories, setCategories] = useState<Category[]>(seedCategories);
  const [settings, setSettings] = useState<DashboardSettings>(initialSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [postsRes, catsRes, settingsRes] = await Promise.all([
          fetch("/api/articles"),
          fetch("/api/categories"),
          fetch("/api/settings"),
        ]);
        if (!active) return;
        if (postsRes.ok) {
          const data = await postsRes.json();
          if (Array.isArray(data.articles) && data.articles.length > 0) {
            setPosts(data.articles);
          }
        }
        if (catsRes.ok) {
          const data = await catsRes.json();
          if (Array.isArray(data.categories) && data.categories.length > 0) {
            setCategories(data.categories);
          }
        }
        if (settingsRes.ok) {
          const data = await settingsRes.json();
          if (data.settings) {
            setSettings((prev) => ({ ...prev, ...data.settings }));
          }
        }
      } catch (err) {
        console.error("Failed to hydrate dashboard from API:", err);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const addPost = async (post: Article): Promise<boolean> => {
    let res: Response;
    try {
      res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(post),
      });
    } catch (error) {
      console.error("Failed to create post in database:", error);
      toast.error("Failed to create post in database");
      return false;
    }
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      toast.error(err.error ?? "Failed to create post in database");
      return false;
    }
    const data = await res.json();
    setPosts((current) => [data.article ?? post, ...current]);
    return true;
  };

  const updatePost = async (slug: string, updated: Partial<Article>) => {
    const res = await fetch(`/api/articles/${encodeURIComponent(slug)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      toast.error(err.error ?? "Failed to update post in database");
      return;
    }
    setPosts((current) =>
      current.map((item) => (item.slug === slug ? { ...item, ...updated } : item)),
    );
  };

  const deletePost = async (slug: string) => {
    const res = await fetch(`/api/articles/${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      toast.error(err.error ?? "Failed to delete post from database");
      return;
    }
    setPosts((current) => current.filter((item) => item.slug !== slug));
  };

  const addCategory = async (category: Category): Promise<boolean> => {
    let res: Response;
    try {
      res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(category),
      });
    } catch (error) {
      console.error("Failed to create category in database:", error);
      toast.error("Failed to create category in database");
      return false;
    }
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      toast.error(err.error ?? "Failed to create category in database");
      return false;
    }
    const data = await res.json();
    setCategories((current) => [data.category ?? category, ...current]);
    return true;
  };

  const updateCategory = (slug: string, updated: Partial<Category>) => {
    setCategories((current) =>
      current.map((item) => (item.slug === slug ? { ...item, ...updated } : item)),
    );
  };

  const deleteCategory = async (slug: string) => {
    const res = await fetch(`/api/categories/${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      toast.error(err.error ?? "Failed to delete category from database");
      return;
    }
    setCategories((current) => current.filter((item) => item.slug !== slug));
  };

  const updateSettings = async (updated: Partial<DashboardSettings>) => {
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      toast.error(err.error ?? "Failed to save settings to database");
      return;
    }
    setSettings((current) => ({ ...current, ...updated }));
  };

  return (
    <DashboardContext.Provider
      value={{
        posts,
        categories,
        settings,
        loading,
        addPost,
        updatePost,
        deletePost,
        addCategory,
        updateCategory,
        deleteCategory,
        updateSettings,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error("useDashboard must be used within DashboardProvider");
  }
  return ctx;
}
