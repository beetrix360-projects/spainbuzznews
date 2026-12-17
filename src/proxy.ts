import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  if (
    /\.(?:gif|jpe?g|png|svg)$/i.test(pathname) &&
    !pathname.startsWith("/assets/theme/")
  ) {
    const imageUrl = req.nextUrl.clone();
    imageUrl.pathname = `/api/media/path${pathname}`;
    return NextResponse.rewrite(imageUrl);
  }

  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token) {
    const url = new URL("/auth/signin", req.url);
    url.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  const role = typeof token.role === "string" ? token.role : "";
  if (!["admin", "editor", "author"].includes(role)) {
    const url = new URL("/auth/signin", req.url);
    url.searchParams.set("error", "AccessDenied");
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/assets/:path*",
    "/images/:path*",
    "/favicon.png",
    "/file.svg",
    "/globe.svg",
    "/next.svg",
    "/vercel.svg",
    "/window.svg",
  ],
};
