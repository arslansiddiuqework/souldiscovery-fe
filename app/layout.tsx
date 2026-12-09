import type { Metadata, Viewport } from "next";
import { Great_Vibes, Playfair_Display, Quicksand } from "next/font/google";

import "./globals.css";
import { AppChrome } from "@/components/app-chrome";
import { Toaster } from "@/components/ui/toaster";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { ConsentBanner } from "@/components/analytics/consent-banner";
import { Providers } from "@/components/providers";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { ConnectedParticlesBackground } from "@/components/ui/connected-particles-background";
import {
  BRAND_CAPTION,
  BRAND_DESCRIPTION,
  BRAND_ASSET_VERSION,
  BRAND_ICON_SRC,
  BRAND_LOGO_SRC,
  BRAND_NAME,
  BRAND_TITLE,
} from "@/lib/branding";
import { SITE_URL, SOCIAL_PROFILES } from "@/lib/site";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  weight: ["400", "500", "600", "700"],
});

const script = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-script",
  weight: "400",
});

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  keywords: [
    "mental wellness",
    "self-discovery",
    "emotional awareness",
    "mood tracker",
    "mindfulness",
    "self-care",
    "AI wellness companion",
    "breathing exercises",
  ],
  title: {
    default: BRAND_TITLE,
    template: `%s | ${BRAND_NAME}`,
  },
  description: BRAND_DESCRIPTION,
  applicationName: BRAND_NAME,
  manifest: "/manifest.json",
  appleWebApp: {
    title: BRAND_NAME,
    capable: true,
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: BRAND_NAME,
    title: BRAND_TITLE,
    description: BRAND_CAPTION,
    // Share image comes from app/opengraph-image.tsx (1200x630).
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND_TITLE,
    description: BRAND_CAPTION,
  },
  icons: {
    icon: [
      { url: `/favicon.ico?v=${BRAND_ASSET_VERSION}`, sizes: "48x48" },
      {
        url: `/favicon-16x16.png?v=${BRAND_ASSET_VERSION}`,
        type: "image/png",
        sizes: "16x16",
      },
      {
        url: `/favicon-32x32.png?v=${BRAND_ASSET_VERSION}`,
        type: "image/png",
        sizes: "32x32",
      },
    ],
    apple: [
      {
        url: `/apple-icon.png?v=${BRAND_ASSET_VERSION}`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcut: `/favicon-32x32.png?v=${BRAND_ASSET_VERSION}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF9FF",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const rawGoogleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() || "";
  const googleClientId = rawGoogleClientId.includes(".apps.googleusercontent.com")
    ? rawGoogleClientId
    : "";

  const app = (
    <Providers>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        <ConnectedParticlesBackground />
      </div>
      <div className="relative z-10">
        <AppChrome>{children}</AppChrome>
        <Toaster />
        <ConsentBanner />
        <GoogleAnalytics />
      </div>
    </Providers>
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}${BRAND_LOGO_SRC}`,
        description: BRAND_DESCRIPTION,
        sameAs: SOCIAL_PROFILES,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: BRAND_NAME,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}/#app`,
        name: BRAND_NAME,
        url: SITE_URL,
        description: BRAND_DESCRIPTION,
        applicationCategory: "HealthApplication",
        operatingSystem: "Any (web browser)",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <body
        className={`${quicksand.variable} ${script.variable} ${display.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#49263D] focus:shadow-lg"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          // Static, server-built JSON (no user input); "<" escaped defensively.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {googleClientId ? (
          <GoogleOAuthProvider clientId={googleClientId}>{app}</GoogleOAuthProvider>
        ) : (
          app
        )}
      </body>
    </html>
  );
}
