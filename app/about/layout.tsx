import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Why Soul Discovery exists: a calm, judgment-free space for self-discovery, emotional awareness and everyday mental wellness.",
  path: "/about",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd name="About Us" path="/about" />
      {children}
    </>
  );
}
