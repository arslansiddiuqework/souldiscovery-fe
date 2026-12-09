import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Features",
  description:
    "AI wellness chat, mood tracking, on-device mood detection, guided wellness plans, calming activities and progress insights.",
  path: "/features",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd name="Features" path="/features" />
      {children}
    </>
  );
}
