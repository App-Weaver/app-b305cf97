import { createNeonAuth, type NeonAuth } from "@neondatabase/auth/next/server";

let cachedAuth: NeonAuth | null = null;

export function isAuthConfigured(): boolean {
  const baseUrl = process.env.NEON_AUTH_BASE_URL?.trim() ?? "";
  const secret = process.env.NEON_AUTH_COOKIE_SECRET?.trim() ?? "";
  return baseUrl.length > 0 && secret.length >= 32;
}

export function getNeonAuth(): NeonAuth {
  if (!isAuthConfigured()) {
    throw new Error(
      "Neon Auth is not configured. Set NEON_AUTH_BASE_URL and NEON_AUTH_COOKIE_SECRET (32+ chars)."
    );
  }
  if (!cachedAuth) {
    cachedAuth = createNeonAuth({
      baseUrl: process.env.NEON_AUTH_BASE_URL!.trim(),
      cookies: {
        secret: process.env.NEON_AUTH_COOKIE_SECRET!.trim(),
        sessionDataTtl: 300,
      },
    });
  }
  return cachedAuth;
}

export interface VerifiedSession {
  user: {
    id: string;
    email?: string | null;
    name?: string | null;
    image?: string | null;
  };
}

export async function getServerSession(): Promise<VerifiedSession | null> {
  if (!isAuthConfigured()) {
    return null;
  }
  try {
    const auth = getNeonAuth();
    const result = await auth.getSession();
    const user = result?.data?.user;
    if (!user || !user.id) {
      return null;
    }
    return {
      user: {
        id: String(user.id),
        email: user.email ?? null,
        name: user.name ?? null,
        image: user.image ?? null,
      },
    };
  } catch {
    return null;
  }
}
