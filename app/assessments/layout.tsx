import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Self-Check Assessments",
  description:
    "Short, private self-check assessments for stress, sleep, mood and wellbeing, with gentle next steps.",
  path: "/assessments",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd name="Self-Check Assessments" path="/assessments" />
      {children}
    </>
  );
}
