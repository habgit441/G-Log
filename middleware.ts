import { NextRequest, NextResponse } from "next/server";
import { verifyToken, extractToken } from "@/lib/utils/jwt";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Public routes
  const publicRoutes = [
    "/",
    "/products",
    "/auth/login",
    "/auth/signup",
    "/product/",
  ];

  // Protected routes
  const protectedRoutes = ["/cart", "/checkout", "/wishlist"];

  // Admin routes
  const adminRoutes = ["/admin"];

  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route)
  );
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );
  const isAdminRoute = adminRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Get token from header
  const authHeader = request.headers.get("authorization");
  const token = extractToken(authHeader);

  // If it's a protected route and no valid token
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  // If it's an admin route, verify token and check role
  if (isAdminRoute && !token) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  // Allow request to proceed
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
