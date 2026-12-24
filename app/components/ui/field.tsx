import type { ReactNode } from "react";

export type FieldTone = "white" | "tint" | "blue" | "navy";

/**
 * A full-width field of one colour, with the page's line on the left of its
 * container: full height from lg up, a stub down to the title's stop below.
 */
export function Field({
  id,
  tone = "white",
  className = "",
  children,
}: {
  id?: string;
  tone?: FieldTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`field-${tone} ${className}`.trim()}>
      <div className="container-page">
        <div className="rail section-y">{children}</div>
      </div>
    </section>
  );
}

/** Section title with its stop on the line. */
export function FieldTitle({
  children,
  tag,
  className = "",
}: {
  children: ReactNode;
  /** Availability, set after the title: "Early access". */
  tag?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <span aria-hidden="true" className="stop" />
      <h2 className="max-w-[18ch] text-balance text-title font-bold">{children}</h2>
      {tag}
    </div>
  );
}

/** Says plainly that a part of the page isn't in the store build yet. */
export function EarlyAccess({ onDark = false }: { onDark?: boolean }) {
  return (
    <p
      className={`mt-5 inline-flex min-h-8 items-center rounded-md px-3 pt-0.5 text-caption font-semibold ${
        onDark ? "bg-white text-navy" : "bg-navy text-white"
      }`}
    >
      Early access, not on Google Play yet
    </p>
  );
}
