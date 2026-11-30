import { NextResponse } from "next/server";

export function middleware(request) {
  const path = request.nextUrl.pathname;

  if (path === "/") {
    return NextResponse.rewrite(new URL("/book-online", request.url));
  }

  const isPublicPath = path === "/login" || path === "/book-online" || path === "/about";
  const token = request.cookies.get("admin-token")?.value || "";


  //  if (path === "/") {
  //   return NextResponse.redirect(new URL("/book-online", request.url));
  // }

  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (path === "/login" && token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images (Aapki saari images)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|images).*)",
  ],
};