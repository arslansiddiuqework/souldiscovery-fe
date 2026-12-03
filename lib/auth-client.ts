/**
 * Client-side session helpers.
 *
 * The session JWT lives in an httpOnly cookie that JavaScript cannot read;
 * same-origin `fetch("/api/...")` sends it automatically. This module only
 * reads the non-secret `sd_signed_in=1` hint cookie that is set and cleared
 * alongside it, so callers can skip backend calls for guests.
 *
 * The hint is a UX shortcut, never an authorization check: the server decides.
 */
const SIGNED_IN_HINT_COOKIE = "sd_signed_in";

export function hasSessionHint(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .some((c) => c.trim() === `${SIGNED_IN_HINT_COOKIE}=1`);
}
