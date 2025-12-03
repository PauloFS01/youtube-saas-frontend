import { NextRequest, NextResponse } from "next/server";
// import { verifyAuth } from "./lib/auth";

const REDIRECT_TO = "/login";

export async function middleware(request: NextRequest) {
  const currentPath = request.nextUrl.pathname;
  const token = true;

  const publicPaths = ["/login", "/"];
  const isPublicPath = publicPaths.some((path) => currentPath == path);

  if (isPublicPath) {
    const redirectToDashboard = request.nextUrl.clone();
    redirectToDashboard.pathname = "/";

    if (token && currentPath == "/login") {
      return NextResponse.redirect(redirectToDashboard);
    }
    return NextResponse.next();
  } else {
    const redirectToLogin = request.nextUrl.clone();
    redirectToLogin.pathname = REDIRECT_TO;

    if (!token) return NextResponse.redirect(redirectToLogin);

    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api/auth routes (auth API)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
