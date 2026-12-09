"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/contexts/session-context";
import { Loader2 } from "lucide-react";
import { PRIVATE_ROUTE_PREFIXES } from "@/lib/site";

const publicRoutes = [
  "/",
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/about",
  "/features",
  "/pricing",
  "/faq",
  "/contact",
  "/help",
  "/privacy",
  "/terms",
  "/cookies",
];

const publicPrefixes = ["/assessments"];

function isPublicPath(pathname: string) {
  if (publicRoutes.includes(pathname)) return true;
  if (
    publicPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
  ) {
    return true;
  }
  // Anything that is not a signed-in area (including unknown URLs, which
  // should show the 404 page rather than redirect to login) renders as-is.
  return !PRIVATE_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);
  const isPublicRoute = isPublicPath(pathname);

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated && !isPublicRoute) {
      router.replace("/login");
    } else if (isAuthenticated && (pathname === "/login" || pathname === "/signup")) {
      router.replace("/dashboard");
    } else {
      setIsReady(true);
    }
  }, [isAuthenticated, loading, pathname, router, isPublicRoute]);

  // Public pages render immediately so a slow/hung /api/auth/me never blanks the site
  if (isPublicRoute) {
    return <>{children}</>;
  }

  if (loading || !isReady) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-[#B74783]" />
      </div>
    );
  }

  return <>{children}</>;
}
