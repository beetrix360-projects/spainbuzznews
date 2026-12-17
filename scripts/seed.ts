import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db";
import { ArticleModel } from "../src/lib/models/Article";
import { CategoryModel } from "../src/lib/models/Category";
import { SettingModel } from "../src/lib/models/Setting";
import { UserModel } from "../src/lib/models/User";
import { articles } from "../src/data/articles";
import { categories } from "../src/data/categories";

async function main() {
  const conn = await connectDB();
  if (!conn) {
    throw new Error("USE_DATABASE is false. Set USE_DATABASE=true in .env.local to seed.");
  }

  console.log("Connected to MongoDB:", conn.connection.name);

  for (const cat of categories) {
    await CategoryModel.updateOne(
      { slug: cat.slug },
      { $set: cat },
      { upsert: true },
    );
  }
  console.log(`Upserted ${categories.length} categories.`);

  for (const article of articles) {
    await ArticleModel.updateOne(
      { slug: article.slug },
      { $set: { ...article, status: "published" } },
      { upsert: true },
    );
  }
  console.log(`Upserted ${articles.length} articles.`);

  await SettingModel.updateOne(
    { key: "portal" },
    {
      $setOnInsert: {
        key: "portal",
        siteTitle: "SpainBuzzToday | Noticias y actualidad en español",
        siteDescription:
          "Portal de noticias de actualidad: mundo, política, negocios, deportes, salud, espectáculos, ciencia y estilo de vida.",
        breakingTickerEnabled: true,
        commentsEnabled: true,
        articlesPerPage: 12,
      },
    },
    { upsert: true },
  );
  console.log("Portal settings ready.");

  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@darpan.local";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "DarpanAdmin2026!";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await UserModel.updateOne(
    { email: adminEmail },
    {
      $setOnInsert: {
        name: "Redacción SpainBuzzToday",
        email: adminEmail,
        passwordHash,
        role: "admin",
        active: true,
      },
    },
    { upsert: true },
  );
  console.log(`Admin user ready (${adminEmail}).`);

  await mongoose.disconnect();
  console.log("Seed complete.");
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
