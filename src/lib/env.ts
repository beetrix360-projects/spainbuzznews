import { z } from "zod";

const MONGO_DB_NAME_RE = /^[^\/\\. "$*<>:|?]+$/;

function validateMongoUri(uri: string): string {
  if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
    return "MONGO_URI must start with mongodb:// or mongodb+srv://";
  }
  const afterScheme = uri.replace(/^mongodb(\+srv)?:\/\//, "");
  const noCreds = afterScheme.includes("@") ? afterScheme.split("@").pop()! : afterScheme;
  const slashIdx = noCreds.indexOf("/");
  if (slashIdx === -1) {
    return "MONGO_URI is missing a database name (expected format: mongodb+srv://host/<dbname>)";
  }
  const pathAndQuery = noCreds.slice(slashIdx + 1);
  const dbName = pathAndQuery.split("?")[0] ?? "";
  if (!dbName) {
    return "MONGO_URI is missing a database name (expected format: mongodb+srv://host/<dbname>)";
  }
  if (!MONGO_DB_NAME_RE.test(dbName)) {
    return `MONGO_URI database name "${dbName}" is invalid`;
  }
  return "";
}

const EnvSchema = z.object({
  USE_DATABASE: z.enum(["true", "false"]).default("true"),
  MONGO_URI: z.string().min(1, "MONGO_URI is missing"),
  NEXTAUTH_SECRET: z.string().min(1).optional(),
  NEXTAUTH_URL: z.string().url().optional(),
});

export function getEnv() {
  const parsed = EnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join(", ");
    throw new Error(message);
  }

  if (parsed.data.USE_DATABASE === "true") {
    const mongoError = validateMongoUri(parsed.data.MONGO_URI);
    if (mongoError) {
      throw new Error(mongoError);
    }
  }

  return parsed.data;
}
