import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Create Your Free Account",
  description:
    "Create a free Soul Discovery account for AI wellness chat, mood tracking and guided wellness plans.",
  path: "/signup",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
