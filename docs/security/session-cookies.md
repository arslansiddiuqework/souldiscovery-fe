# Session cookies and the remaining XSS exposure

## What changed (December 2026)

The user site used to keep its API JWT in `localStorage["token"]`. Any script
running on the page could read that token and replay it from anywhere for up to
24 hours. Now the browser never sees the token.

| Piece | Behaviour |
| --- | --- |
| `POST /api/auth/login`, `/api/auth/register`, `/api/auth/google` | Call Express. On success, remove `token` from the JSON body and set it as the `sd_session` cookie. |
| `sd_session` | `HttpOnly; Secure` (production); `SameSite=Strict; Path=/; Max-Age=86400`, matching the API's 24h JWT. |
| `sd_signed_in=1` | A non-secret hint, readable by JS, set and cleared with `sd_session`. Lets client code skip backend calls for guests. It is never trusted for authorization. |
| Every `app/api/**` proxy | `getAuthHeader(req)` in `lib/server/auth-cookie.ts` turns the cookie into `Authorization: Bearer …` for Express. A client-sent `Authorization` header is ignored. |
| `GET /api/auth/me` | Clears both cookies when Express answers 401/403, so an expired token does not linger. |
| `POST /api/auth/logout` | Always clears both cookies, even if Express is unreachable. |
| `SessionProvider` | Deletes any leftover `localStorage`/`sessionStorage` `token` on boot. `isAuthenticated` still comes from `/api/auth/me`. |
| Emergency settings | Already used same-origin `/api/emergency/*` proxies. They now use the cookie as well. No browser code calls `NEXT_PUBLIC_API_URL`. |

The Express API contract is unchanged. It still issues and accepts bearer tokens.

Existing users stay signed out once after deploy, because their old
`localStorage` token is discarded rather than migrated. That is intentional:
migrating would mean copying a token that may already be exposed.

## What an XSS bug can still do

httpOnly stops **theft** of the session. It does not stop **use** of the
session while the victim has the page open. An injected script can still:

1. **Act as the user through our own proxies.** `fetch("/api/user/profile", …)`
   from the page carries the cookie. The script can read chat history, mood
   data and assessments, edit the profile, or change emergency contacts. Only
   escaping and CSP prevent this.
2. **Read anything rendered in the DOM**, including chat transcripts and
   profile data.
3. **Phish in place**: draw a fake "session expired" form on our real origin.
4. **Read other `localStorage` data.** Wellness plans, todos, consultation
   bookings and dismissed notifications still live there. They are not
   credentials but are personal.

So XSS goes from "attacker owns the account for 24h from anywhere" to "attacker
acts as the user only while the tab is open". That matters, but it is not a fix
for XSS.

## Remaining work, by value

1. **Enforce the CSP.** `next.config.js` sends `Content-Security-Policy-Report-Only`
   with `script-src 'unsafe-inline' 'unsafe-eval'`, so it blocks nothing. Next
   14 needs inline bootstrap scripts, so the realistic path is nonce-based CSP
   through `middleware.ts` (`script-src 'self' 'nonce-…' 'strict-dynamic'`
   plus the Google sign-in hosts). That makes the affected pages dynamic.
   Check that the Google button, Cloudinary images and voice/camera features
   still work, then switch the header to enforce. Drop `'unsafe-eval'` unless
   a dependency needs it.
2. **Audit HTML sinks.** Grep for `dangerouslySetInnerHTML`, `innerHTML`, and
   markdown/HTML rendering of AI or user text (chat replies, community posts,
   notifications). AI output is attacker-influenced through prompt injection,
   so treat it as untrusted.
3. **CSRF.** `SameSite=Strict` stops other sites from sending the cookie. For
   defence in depth, add an `Origin`/`Sec-Fetch-Site` check on non-GET
   `/api/**` requests in `middleware.ts`. Keep every state-changing endpoint
   off `GET`.
4. **Server-side revocation.** API logout is stateless, so a JWT copied before
   this change, or from a proxy log, stays valid until it expires. The API
   already has `tokenVersion`. Bumping it on logout, or adding a "sign out
   everywhere" action, would close that window.
5. **Shorter sessions.** 24h with no refresh is long for a mental-health app.
   Consider a shorter cookie lifetime plus sliding renewal in `/api/auth/me`.
6. **Admin console.** `admin-soul-discover-fe` still keeps tokens in
   `localStorage`. The same pattern applies there: copy `lib/server/auth-cookie.ts`
   with a distinct cookie name.

## Local testing note

`Secure` is only set when `NODE_ENV=production`. Chromium and Firefox accept
Secure cookies on `http://localhost`, but Safari does not, so `next dev` leaves
the flag off. `next start` sets it, which matches production.
