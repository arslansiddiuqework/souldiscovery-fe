import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Sign In",
  description:
    "Sign in to your Soul Discovery account to continue your wellness journey.",
  path: "/login",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
