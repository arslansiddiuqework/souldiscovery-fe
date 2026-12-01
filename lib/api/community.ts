/** Public contact form and newsletter sign-up (via the Next.js /api proxy). */

export type ContactTopic =
  | "general"
  | "support"
  | "account"
  | "consultation"
  | "feedback"
  | "privacy";

async function post(path: string, payload: Record<string, unknown>) {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`/api/community/${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }
  return data as { success: boolean };
}

export function sendContactMessage(input: {
  name: string;
  email: string;
  topic: ContactTopic;
  message: string;
  website?: string;
}) {
  return post("contact", input);
}

export function subscribeToNewsletter(email: string, website?: string) {
  return post("newsletter", { email, source: "footer", website });
}
