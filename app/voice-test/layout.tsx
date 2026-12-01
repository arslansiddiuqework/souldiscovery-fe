import { notFound } from "next/navigation";
import { privateMetadata } from "@/lib/site";

export const metadata = privateMetadata("Voice Test");

// Evaluated per request so production answers with a real 404 status.
export const dynamic = "force-dynamic";

/** Developer-only speech recognition check: not available in production. */
export default function Layout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
