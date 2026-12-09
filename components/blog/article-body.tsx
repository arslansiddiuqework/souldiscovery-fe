import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";

const components: Components = {
  h2: ({ children }) => (
    <h2 className="mt-10 scroll-mt-28 text-2xl font-bold tracking-tight text-[#49263D]">{children}</h2>
  ),
  h3: ({ children }) => <h3 className="mt-7 text-lg font-bold text-[#49263D]">{children}</h3>,
  p: ({ children }) => <p className="mt-4 leading-relaxed">{children}</p>,
  ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-6">{children}</ol>,
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-[#49263D]">{children}</strong>,
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href} className="font-medium text-[#B74783] underline underline-offset-2 hover:text-[#8E3566]">
        {children}
      </Link>
    ) : (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-[#B74783] underline underline-offset-2 hover:text-[#8E3566]"
      >
        {children}
      </a>
    ),
};

/** Renders an article's Markdown body with the site's type styles. */
export function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <div className="text-[17px] text-[#5E4456]">
      <ReactMarkdown components={components}>{markdown}</ReactMarkdown>
    </div>
  );
}
