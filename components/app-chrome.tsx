"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

/**
 * Routes that use a focused full-screen chrome (no global nav/footer).
 * Assessment take flow manages its own header. Therapy keeps the main
 * Navbar so users stay oriented in Dashboard / site navigation.
 */
function hideGlobalChrome(pathname: string | null) {
  if (!pathname) return false;
  if (/^\/assessments\/[^/]+\/take\/?$/.test(pathname)) return true;
  return false;
}

/**
 * Footer shows on public marketing, info, and legal pages so visitors can
 * always reach About, Pricing, Contact and the policies. App screens
 * (dashboard, therapy, wellness plan…) and the single-screen Features and
 * Pricing layouts (100dvh) stay chrome-light.
 */
const FOOTER_ROUTES = new Set([
  "/",
  "/about",
  "/faq",
  "/help",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/editorial-policy",
  "/data-protection",
  "/assessments",
]);

function showFooter(pathname: string | null) {
  if (!pathname) return false;
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (FOOTER_ROUTES.has(normalized || "/")) return true;
  if (normalized === "/blog" || normalized.startsWith("/blog/")) return true;
  // Public assessment landing pages (not the take flow or results).
  return /^\/assessments\/(?!results$)[^/]+$/.test(normalized);
}

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const focused = hideGlobalChrome(pathname);
  const footerVisible = !focused && showFooter(pathname);

  return (
    <div className="relative w-full max-w-[100vw] overflow-x-hidden">
      {!focused && <Navbar />}
      <main id="main-content" tabIndex={-1} className="min-h-screen w-full overflow-x-hidden focus:outline-none">{children}</main>
      {footerVisible && <Footer />}
    </div>
  );
}
