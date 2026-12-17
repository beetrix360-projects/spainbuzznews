import mongoose from "mongoose";
import { getEnv } from "@/lib/env";

type Cached = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  lastFailedAt: number;
  lastError: unknown;
};

declare global {
  var _mongoose: Cached | undefined;
}

const FAILURE_COOLDOWN_MS = 15_000;

const cached: Cached = global._mongoose ?? {
  conn: null,
  promise: null,
  lastFailedAt: 0,
  lastError: null,
};
global._mongoose = cached;

export async function connectDB() {
  const { MONGO_URI, USE_DATABASE } = getEnv();

  if (USE_DATABASE === "false") {
    return null;
  }

  if (cached.conn) return cached.conn;

  if (
    cached.lastError &&
    Date.now() - cached.lastFailedAt < FAILURE_COOLDOWN_MS
  ) {
    throw cached.lastError;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGO_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      socketTimeoutMS: 10000,
    });
  }

  try {
    cached.conn = await cached.promise;
    cached.lastFailedAt = 0;
    cached.lastError = null;
  } catch (err) {
    cached.promise = null;
    cached.lastFailedAt = Date.now();
    cached.lastError = err;
    throw err;
  }
  return cached.conn;
}
