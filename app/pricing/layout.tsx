import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Soul Discovery's wellness tools are free. Optional one-to-one psychologist sessions are booked separately.",
  path: "/pricing",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd name="Pricing" path="/pricing" />
      {children}
    </>
  );
}
