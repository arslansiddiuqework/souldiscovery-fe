import { cn } from "@/lib/utils";

/** Free, 24/7 crisis numbers for the markets we serve. */
export const CRISIS_LINES = [
  { region: "US & Canada", name: "988 Suicide & Crisis Lifeline", number: "988", tel: "988", how: "Call or text" },
  { region: "UK & Ireland", name: "Samaritans", number: "116 123", tel: "116123", how: "Call" },
  { region: "EU", name: "Emergency services", number: "112", tel: "112", how: "Call" },
] as const;

export function CrisisLines({
  className,
  compact = false,
}: {
  className?: string;
  /** One-line version for tight spaces such as the footer */
  compact?: boolean;
}) {
  if (compact) {
    return (
      <p className={cn("text-xs leading-relaxed", className)}>
        <span className="font-semibold">In crisis?</span>{" "}
        {CRISIS_LINES.map((line, i) => (
          <span key={line.region}>
            {line.region}:{" "}
            <a href={`tel:${line.tel}`} className="font-semibold underline underline-offset-2">
              {line.number}
            </a>
            {i < CRISIS_LINES.length - 1 ? " · " : ""}
          </span>
        ))}
        . If you are in immediate danger, call your local emergency number.
      </p>
    );
  }

  return (
    <section
      aria-labelledby="crisis-lines-heading"
      className={cn("rounded-2xl border border-[#F3C9D8] bg-[#FFF5F8] p-5", className)}
    >
      <h2 id="crisis-lines-heading" className="text-base font-bold text-[#49263D]">
        Need help right now?
      </h2>
      <p className="mt-1 text-sm text-[#795A70]">
        If you are in crisis or thinking about harming yourself, contact a free 24/7 line now.
        Soul Discovery is not an emergency service.
      </p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {CRISIS_LINES.map((line) => (
          <li key={line.region} className="rounded-xl bg-white/80 px-3 py-2 text-sm">
            <span className="block text-xs font-semibold uppercase tracking-wide text-[#B74783]">
              {line.region}
            </span>
            <span className="block text-[#49263D]">
              {line.how}{" "}
              <a href={`tel:${line.tel}`} className="font-bold underline underline-offset-2">
                {line.number}
              </a>
            </span>
            <span className="block text-xs text-[#806A79]">{line.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
