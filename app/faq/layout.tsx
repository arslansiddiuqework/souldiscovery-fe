import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { FAQ_ITEMS } from "@/lib/data/faq";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about Soul Discovery's free AI wellness tools, privacy, accounts and optional psychologist sessions.",
  path: "/faq",
});

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        // Static content from lib/data/faq.ts; "<" escaped defensively.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <BreadcrumbJsonLd name="FAQ" path="/faq" />
      {children}
    </>
  );
}
