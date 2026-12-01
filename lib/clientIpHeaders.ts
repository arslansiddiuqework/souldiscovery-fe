/**
 * Headers that let the Express API see the real visitor IP behind this
 * Next.js proxy (used for rate limiting). The API trusts X-Client-IP only when
 * X-Proxy-Secret matches its PROXY_SHARED_SECRET, so both apps must share the
 * same value. Server-side only: never expose PROXY_SHARED_SECRET to the browser.
 */
export function clientIpHeaders(req: Request): Record<string, string> {
  const secret = process.env.PROXY_SHARED_SECRET?.trim();
  if (!secret) return {};

  const forwarded = req.headers.get("x-forwarded-for") || "";
  const ip =
    forwarded.split(",")[0].trim() || req.headers.get("x-real-ip")?.trim() || "";
  if (!ip) return {};

  return { "X-Client-IP": ip.slice(0, 64), "X-Proxy-Secret": secret };
}
