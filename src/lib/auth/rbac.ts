import { NextResponse } from "next/server";
import { getServerSession, type Session } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { connectDB } from "@/lib/db";
import { UserModel } from "@/lib/models/User";

export type UserRole = "admin" | "editor" | "author" | "viewer";

export const EDITORIAL_ROLES: readonly UserRole[] = ["admin", "editor", "author"];
export const MANAGER_ROLES: readonly UserRole[] = ["admin", "editor"];
export const ADMIN_ONLY_ROLES: readonly UserRole[] = ["admin"];

type RbacSuccess = {
  ok: true;
  session: Session;
  role: UserRole;
  error?: undefined;
};

type RbacFailure = {
  ok: false;
  error: NextResponse;
};

export async function requireRole(
  allowedRoles: readonly UserRole[],
): Promise<RbacSuccess | RbacFailure> {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return {
      ok: false,
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  const user = session.user as { email?: string | null; role?: string };
  let currentRole = (user.role ?? "viewer") as UserRole;

  try {
    const conn = await connectDB();
    if (conn && user.email) {
      const dbUser = await UserModel.findOne({
        email: user.email.toLowerCase(),
        active: true,
      })
        .select("role active")
        .lean<{ role?: string; active?: boolean }>();

      if (!dbUser || !dbUser.active) {
        return {
          ok: false,
          error: NextResponse.json({ error: "Account inactive or unauthorized" }, { status: 401 }),
        };
      }
      currentRole = (dbUser.role ?? "viewer") as UserRole;
    }
  } catch (err) {
    console.error("RBAC user lookup error:", err);
    return {
      ok: false,
      error: NextResponse.json({ error: "Authorization check failed" }, { status: 500 }),
    };
  }

  if (!allowedRoles.includes(currentRole)) {
    return {
      ok: false,
      error: NextResponse.json(
        { error: "Forbidden: insufficient role permissions" },
        { status: 403 },
      ),
    };
  }

  return { ok: true, session, role: currentRole };
}
