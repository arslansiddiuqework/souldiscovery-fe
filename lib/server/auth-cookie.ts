import type { NextRequest, NextResponse } from "next/server";

/**
 * Session token storage for the browser.
 *
 * The Express API still issues and accepts `Authorization: Bearer <jwt>`.
 * The browser never sees that token: the login/register/google route handlers
 * put it in an httpOnly cookie, and every `/api/**` route handler turns the
 * cookie back into the Authorization header when it calls Express.
 *
 * Server-only: do not import from client components.
 */
export const AUTH_COOKIE_NAME = "sd_session";
/**
 * Non-secret companion cookie (value "1", readable by JS) so client code can
 * skip backend calls for guests without seeing the token. Keep the name in
 * sync with lib/auth-client.ts.
 */
export const SIGNED_IN_HINT_COOKIE = "sd_signed_in";

// Matches the API's JWT lifetime (soul-discover-be signs tokens for 24h).
const MAX_AGE_SECONDS = 60 * 60 * 24;

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    // `next dev` serves plain http://localhost; browsers drop Secure cookies
    // there in Safari, so only require Secure outside development.
    secure: process.env.NODE_ENV === "production",
    // All authenticated calls are same-origin fetches from our own pages, so
    // Strict costs nothing and blocks cross-site requests from carrying it.
    sameSite: "strict" as const,
    path: "/",
    maxAge,
  };
}

export function setAuthCookie(res: NextResponse, token: string) {
  res.cookies.set(AUTH_COOKIE_NAME, token, cookieOptions(MAX_AGE_SECONDS));
  res.cookies.set(SIGNED_IN_HINT_COOKIE, "1", {
    ...cookieOptions(MAX_AGE_SECONDS),
    httpOnly: false,
  });
}

export function clearAuthCookie(res: NextResponse) {
  res.cookies.set(AUTH_COOKIE_NAME, "", cookieOptions(0));
  res.cookies.set(SIGNED_IN_HINT_COOKIE, "", {
    ...cookieOptions(0),
    httpOnly: false,
  });
}

/** `Bearer <jwt>` built from the session cookie, or null when signed out. */
export function getAuthHeader(req: NextRequest | Request): string | null {
  let token: string | undefined;
  const maybeNext = req as NextRequest;
  if (maybeNext.cookies && typeof maybeNext.cookies.get === "function") {
    token = maybeNext.cookies.get(AUTH_COOKIE_NAME)?.value;
  } else {
    const raw = req.headers.get("cookie") || "";
    for (const part of raw.split(";")) {
      const [k, ...v] = part.trim().split("=");
      if (k === AUTH_COOKIE_NAME) {
        token = decodeURIComponent(v.join("="));
        break;
      }
    }
  }
  return token ? `Bearer ${token}` : null;
}

/**
 * Pull the JWT out of an API auth response and return the body without it,
 * so the token is never handed to browser JavaScript.
 */
export function extractToken(data: unknown): {
  token: string | null;
  body: Record<string, unknown>;
} {
  if (!data || typeof data !== "object") return { token: null, body: {} };
  const { token, ...rest } = data as Record<string, unknown>;
  return { token: typeof token === "string" && token ? token : null, body: rest };
}
