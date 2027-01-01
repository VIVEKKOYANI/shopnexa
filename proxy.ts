
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;

  const isAuthPage =
    request.nextUrl.pathname === "/login" ||
    request.nextUrl.pathname === "/register";

  const isLoggedIn = Boolean(accessToken);

  if (isAuthPage && isLoggedIn) {
    return NextResponse.redirect(
      new URL("/account", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/register"],
};
