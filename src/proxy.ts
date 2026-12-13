import { NextResponse, type NextRequest } from "next/server";
import { getNeonAuth, isAuthConfigured } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  if (!isAuthConfigured()) {
    return NextResponse.next();
  }

  const { pathname, searchParams } = request.nextUrl;
  const hasOAuthVerifier = searchParams.has("neon_auth_session_verifier");
  const isProtectedPage = pathname === "/stats" || pathname.startsWith("/stats/");

  // Handle Neon Auth OAuth callback token exchange on any route (including `/`)
  // and protect `/stats` without forcing login for guest play on `/`.
  if (hasOAuthVerifier || isProtectedPage) {
    const authMiddleware = getNeonAuth().middleware({ loginUrl: "/auth" });
    return authMiddleware(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|api/).*)",
  ],
};
