import { privateMetadata } from "@/lib/site";

export const metadata = privateMetadata("Your Profile");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
