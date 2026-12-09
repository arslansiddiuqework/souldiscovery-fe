import { pageMetadata } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: "Reset Your Password",
    description: "Request a link to reset your Soul Discovery password.",
    path: "/forgot-password",
  }),
  // Utility page with no search value.
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
