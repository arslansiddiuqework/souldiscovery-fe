"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, LifeBuoy, Loader2, MessageCircle, Stethoscope } from "lucide-react";
import { InfoPageShell } from "@/components/marketing/info-page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSession } from "@/lib/contexts/session-context";
import { sendContactMessage, type ContactTopic } from "@/lib/api/community";

const TOPICS: { value: ContactTopic; label: string }[] = [
  { value: "general", label: "General question" },
  { value: "support", label: "Technical support" },
  { value: "account", label: "My account" },
  { value: "consultation", label: "Psychologist sessions" },
  { value: "privacy", label: "Privacy and my data" },
  { value: "feedback", label: "Feedback or ideas" },
];

export default function ContactPage() {
  const { user } = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<ContactTopic>("general");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  // Prefill for signed-in visitors.
  useEffect(() => {
    if (!user) return;
    setName((current) => current || user.name || "");
    setEmail((current) => current || user.email || "");
  }, [user]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please write a little more so we can help.");
      return;
    }

    setStatus("sending");
    try {
      await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
        website,
      });
      setStatus("sent");
      setMessage("");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "We couldn't send your message. Please try again.");
    }
  };

  return (
    <InfoPageShell
      badge="Contact"
      title={
        <>
          We&apos;re here to{" "}
          <span className="text-gradient-brand">help</span>
        </>
      }
      description="Reach out with product questions, feedback, or support requests. For immediate danger, contact local emergency services."
    >
      <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        {status === "sent" ? (
          <div
            className="flex flex-col items-start rounded-[22px] border border-[#EADCE5] bg-white p-6 shadow-[0_8px_28px_rgba(123,57,98,0.07)] md:p-8"
            role="status"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF7EF] text-[#287D58]">
              <CheckCircle2 className="h-6 w-6" aria-hidden />
            </span>
            <h2 className="mt-4 text-xl font-semibold text-[#49263D]">Message sent</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#795A70]">
              Thank you for reaching out. Our team reads every message and will reply to{" "}
              <span className="font-semibold text-[#49263D]">{email}</span>, usually within two
              working days.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-6"
              onClick={() => setStatus("idle")}
            >
              Send another message
            </Button>
          </div>
        ) : (
        <form
          onSubmit={onSubmit}
          noValidate
          className="relative rounded-[22px] border border-[#EADCE5] bg-white p-6 shadow-[0_8px_28px_rgba(123,57,98,0.07)] md:p-8"
        >
          <h2 className="text-xl font-semibold text-[#49263D]">Send a message</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#795A70]">
            Tell us what you need and we&apos;ll get back to you by email.
          </p>

          {/* Honeypot for bots: hidden from people and screen readers. */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="absolute left-[-9999px] h-px w-px opacity-0"
          />

          <div className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[#49263D]">
                  Name
                </label>
                <Input
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  maxLength={120}
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[#49263D]">
                  Email
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="contact-topic" className="mb-1.5 block text-sm font-medium text-[#49263D]">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as ContactTopic)}
                className="select-field"
              >
                {TOPICS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[#49263D]">
                Message
              </label>
              <textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                maxLength={5000}
                required
                placeholder="How can we help?"
                className="flex w-full rounded-[12px] border border-[#EADCE5] bg-white px-3 py-2 text-sm text-[#49263D] shadow-sm placeholder:text-[#806A79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D98CB4] focus-visible:ring-offset-2"
              />
            </div>
          </div>

          {error ? (
            <p className="mt-3 text-sm font-medium text-[#B4233D]" role="alert">
              {error}
            </p>
          ) : null}

          <Button type="submit" className="mt-6 w-full sm:w-auto" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                Sending…
              </>
            ) : (
              <>
                Send message
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </>
            )}
          </Button>
          <p className="mt-3 text-xs leading-relaxed text-[#806A79]">
            We use your details only to reply. See our{" "}
            <Link href="/privacy" className="font-semibold text-[#B74783] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </form>
        )}

        <div className="space-y-3">
          <QuickLink
            href="/help"
            icon={LifeBuoy}
            title="Help Center"
            description="Guides to accounts, wellness plans, and emergency settings."
          />
          <QuickLink
            href="/faq"
            icon={MessageCircle}
            title="FAQ"
            description="Answers about free AI features and paid sessions."
          />
          <QuickLink
            href="/pricing"
            icon={Stethoscope}
            title="Talk to a Psychologist"
            description="Book an optional licensed online consultation."
          />
          <p className="px-1 pt-2 text-xs leading-relaxed text-[#806A79]">
            If you are in crisis or immediate danger, contact local emergency
            services. You can also manage emergency contacts in{" "}
            <Link href="/settings/emergency" className="font-semibold text-[#B74783] hover:underline">
              Emergency settings
            </Link>
            .
          </p>
        </div>
      </div>
    </InfoPageShell>
  );
}

function QuickLink({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex gap-4 rounded-[18px] border border-[#EADCE5] bg-white p-5 shadow-[0_8px_28px_rgba(123,57,98,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#DFC7D6] hover:shadow-[0_12px_32px_rgba(123,57,98,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D98CB4]"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFE5F0] text-[#B74783]">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-[#49263D] group-hover:text-[#B74783]">
          {title}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-[#795A70]">
          {description}
        </span>
      </span>
    </Link>
  );
}
