import { privateMetadata } from "@/lib/site";

export const metadata = privateMetadata("Wellness Plan");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
