import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Questions, feedback or support requests: send the Soul Discovery team a message and we'll reply by email.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd name="Contact Us" path="/contact" />
      {children}
    </>
  );
}
