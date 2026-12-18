"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { STAGGER } from "../lib/motion";
import { REPORTS_EARLY_ACCESS_HREF, REPORTS_STATUS } from "../lib/plan";
import { Highlight } from "./ui/highlight";
import { Ion, type IonName } from "./ui/ionicons";
import { Reveal } from "./ui/reveal";
import { Section } from "./ui/section";
import { useTicker } from "./ui/use-ticker";

/*
 * WhatsApp reports, as the draft spec describes them: the PM exports a site's
 * WhatsApp group (without media), shares it to Raydio, and gets a report per
 * day and per week. Nothing here may promise more than the spec: no live
 * connection to WhatsApp, no reading photos or voice notes, no teammates
 * viewing reports in the app, no prices or limits.
 */

type Message = { id: string; at: string; sender: string; text: string; media?: boolean };

/** Today's part of the export, in Android's export layout. */
const messages: Message[] = [
  { id: "a", at: "17/12/26, 8:05 am", sender: "Ramesh Supervisor", text: "5th floor slab shuttering started, 12 carpenters on site" },
  { id: "b", at: "17/12/26, 9:40 am", sender: "Sunil Stores", text: "Cement 40 bags received, challan says 50" },
  { id: "c", at: "17/12/26, 11:12 am", sender: "Ramesh Supervisor", text: "<Media omitted>", media: true },
  { id: "d", at: "17/12/26, 1:30 pm", sender: "Vikram PM", text: "Pump aaj nahi aayega, slab casting Friday ko" },
  { id: "e", at: "17/12/26, 3:05 pm", sender: "Anil Client", text: "Tile sample B ok for lobby" },
  { id: "f", at: "17/12/26, 6:42 pm", sender: "Ramesh Supervisor", text: "Need 2 more bar benders by Monday" },
];

/** Each line cites the messages it came from; no number the chat didn't state. */
const lines: { section: string; text: string; sources: string[] }[] = [
  { section: "Work done", text: "Slab shuttering started on the 5th floor", sources: ["a"] },
  { section: "Manpower", text: "12 carpenters", sources: ["a"] },
  { section: "Material", text: "40 bags of cement received against 50 on the challan", sources: ["b"] },
  { section: "Issues", text: "Slab pour moved to Friday: the pump isn’t coming today", sources: ["d"] },
  { section: "Decisions", text: "Client approved tile sample B for the lobby", sources: ["e"] },
  { section: "Action items", text: "2 more bar benders needed by Monday", sources: ["f"] },
];

const WELL = "rounded-2xl bg-white ring-1 ring-line";

/**
 * The export on one side, the day's report on the other. The report walks
 * through its lines on its own; hover, focus or tap a line to hold it, and
 * the messages it came from light up in the chat.
 */
function ReportDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useTicker(ref, 2600);
  const [held, setHeld] = useState<number | null>(null);
  const active = held ?? tick % lines.length;
  const lit = new Set(lines[active].sources);

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)]"
    >
      {/* The export, as WhatsApp writes it */}
      <div className={`${WELL} flex flex-col overflow-hidden`}>
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-mist text-primary">
            <Ion name="document-text-outline" size={18} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-caption font-semibold text-heading">
              WhatsApp Chat with Tower B Site Team.txt
            </p>
            <p className="text-[0.75rem] text-faint">Shared to Raydio · 17 Dec, 6:50 pm</p>
          </div>
        </div>

        <ol className="flex-1 space-y-0.5 p-2 font-mono text-[0.75rem] leading-[1.55]">
          <li className="rounded-lg px-2.5 py-1.5 text-faint">
            16/12/26, 7:02 pm - Ramesh Supervisor: Done for today, all workers out
          </li>
          <li aria-hidden="true" className="flex items-center gap-3 px-2.5 py-2 font-sans text-[0.6875rem] font-semibold text-primary">
            <span className="h-px flex-1 bg-brand-soft" />
            New since your last upload
            <span className="h-px flex-1 bg-brand-soft" />
          </li>
          {messages.map((m) => {
            const on = lit.has(m.id);
            return (
              <li
                key={m.id}
                className={`rounded-lg px-2.5 py-1.5 transition-colors duration-200 ${
                  on ? "bg-pale text-heading" : "text-muted"
                }`}
              >
                <span className={on ? "text-deep" : "text-faint"}>{m.at} - </span>
                <span className="font-semibold text-deep">{m.sender}:</span>{" "}
                <span className={m.media ? "italic text-faint" : undefined}>{m.text}</span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Connector: right on desktop, down when the panels stack */}
      <div aria-hidden="true" className="grid place-items-center">
        <span className="grid size-10 place-items-center rounded-full bg-navy text-white shadow-float">
          <Ion name="arrow-forward" size={18} className="rotate-90 lg:rotate-0" />
        </span>
      </div>

      {/* The day's report */}
      <div className={`${WELL} flex flex-col`}>
        <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3.5">
          <div className="min-w-0">
            <p className="text-caption font-semibold text-heading">Daily report · Thu 17 Dec</p>
            <p className="truncate text-[0.75rem] text-faint">Tower B – Sector 62</p>
          </div>
          <span className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full bg-brand-tint px-3 text-[0.75rem] font-semibold text-deep">
            <Ion name="share-outline" size={13} />
            Share
          </span>
        </div>

        <ul className="flex-1 space-y-0.5 p-2" onMouseLeave={() => setHeld(null)}>
          {lines.map((line, i) => {
            const on = active === i;
            const count = line.sources.length;
            return (
              <li key={line.section}>
                <button
                  type="button"
                  aria-pressed={on}
                  onMouseEnter={() => setHeld(i)}
                  onFocus={() => setHeld(i)}
                  onBlur={() => setHeld(null)}
                  onClick={() => setHeld(i)}
                  className="relative isolate flex min-h-11 w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left"
                >
                  {on && (
                    <motion.span
                      layoutId="report-line"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-xl bg-brand-tint"
                      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                    />
                  )}
                  {/* Label above the line on phones, beside it from sm up */}
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:gap-3">
                    <span className="shrink-0 pt-px text-[0.75rem] font-medium text-faint sm:w-[5.75rem]">
                      {line.section}
                    </span>
                    <span className="min-w-0 flex-1 text-caption font-medium text-heading">{line.text}</span>
                  </span>
                  <span
                    className={`mt-px inline-flex h-5 shrink-0 items-center gap-1 rounded-full px-1.5 text-[0.6875rem] font-semibold tabular-nums transition-colors duration-200 ${
                      on ? "bg-primary text-white" : "bg-mist text-deep"
                    }`}
                  >
                    <Ion name="link-outline" size={11} />
                    {count}
                    <span className="sr-only">{count === 1 ? "source message" : "source messages"}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line px-4 py-3 text-[0.75rem] text-faint">
          <span>6 messages · 4 people · 1 media file not read</span>
          <span className="font-medium text-deep">Covers up to 6:42 pm</span>
        </div>
      </div>
    </div>
  );
}

const points: { icon: IonName; title: string; description: string }[] = [
  {
    icon: "share-outline",
    title: "Export and share",
    description:
      "Export the group from WhatsApp without media and share it to Raydio. Each WhatsApp group gets its own site.",
  },
  {
    icon: "repeat-outline",
    title: "Picks up where it stopped",
    description:
      "Export again tomorrow. Raydio skips what it already read and rewrites any day that got new messages.",
  },
  {
    icon: "calendar-outline",
    title: "Every day and every week",
    description:
      "Work done, manpower, material, issues, decisions, action items and safety. The weekly report shows what’s still open, and for how long.",
  },
  {
    icon: "link-outline",
    title: "Nothing made up",
    description:
      "Every line links to the messages it came from. No number appears unless someone in the chat wrote it.",
  },
];

/** One hue, three steps of lightness: live, early access, later. */
const roadmap: {
  icon: IonName;
  name: string;
  status: string;
  description: string;
  stage: "live" | "next" | "later";
}[] = [
  {
    icon: "radio-outline",
    name: "Talk",
    status: "Live now",
    description: "Push-to-talk channels. Hold the button and your crew hears you.",
    stage: "live",
  },
  {
    icon: "document-text-outline",
    name: "Reports",
    status: REPORTS_STATUS,
    description: "A report for every day and week, from your site’s WhatsApp group.",
    stage: "next",
  },
  {
    icon: "chatbubbles-outline",
    name: "Chat",
    status: "Coming later",
    description: "Message your crew in Raydio, and reports need no export at all.",
    stage: "later",
  },
];

const STAGE_STYLE = {
  live: { node: "bg-primary text-white", pill: "bg-primary text-white" },
  next: { node: "bg-brand-tint text-primary ring-2 ring-primary", pill: "bg-brand-tint text-deep" },
  later: { node: "bg-white text-faint ring-1 ring-line-strong", pill: "bg-mist text-faint" },
} as const;

export function Reports() {
  return (
    <Section>
      <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end lg:gap-16">
        <div>
          <p className="inline-flex h-7 items-center gap-1.5 rounded-full bg-brand-tint px-3 text-[0.75rem] font-semibold text-deep">
            <span className="size-1.5 rounded-full bg-azure" aria-hidden="true" />
            {REPORTS_STATUS}
          </p>
          <h2 className="mt-5 text-balance text-title-sm font-semibold text-heading md:text-title">
            Your site&rsquo;s WhatsApp group,{" "}
            <Highlight>as a daily report.</Highlight>
          </h2>
        </div>
        <p className="max-w-[34rem] text-pretty text-lead text-muted">
          On site, the real record of the work lives in WhatsApp. Export the
          chat to Raydio and get a report for every day and week, ready to
          send to the owner.
        </p>
      </Reveal>

      <Reveal variant="blur" className="mt-16 md:mt-20">
        <div className="rounded-[1.75rem] bg-tint p-2 ring-1 ring-line">
          <div className="rounded-[1.25rem] bg-[linear-gradient(180deg,#eaf2ff,#f4f8ff)] p-3 sm:p-5">
            <ReportDemo />
          </div>
          <p className="px-4 pb-2.5 pt-3.5 text-center text-caption text-faint sm:px-6">
            Hover or tap a line to see the messages behind it.
          </p>
        </div>
      </Reveal>

      <ul className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {points.map((point, i) => (
          <li key={point.title}>
            <Reveal delay={i * STAGGER}>
              <span className="grid size-11 place-items-center rounded-2xl bg-brand-tint text-primary">
                <Ion name={point.icon} size={20} />
              </span>
              <h3 className="mt-5 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-heading">
                {point.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{point.description}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal variant="blur" className="mt-16 lg:mt-20">
        <div className="rounded-[1.75rem] bg-white p-2 shadow-card ring-1 ring-line">
          <div className="px-4 pb-7 pt-5 sm:px-6">
            <h3 className="text-small font-semibold text-heading">Where Raydio is going</h3>
            <div className="relative mt-6">
              {/* The track runs from the first stop's centre to the last's:
                  two columns plus two 2rem gaps, i.e. 2/3 of the row + 4/3rem. */}
              <span
                aria-hidden="true"
                className="absolute left-5 top-5 hidden h-px w-[calc(66.667%_+_1.333rem)] bg-[linear-gradient(90deg,var(--primary)_0%,var(--brand-soft)_50%,var(--line)_100%)] md:block"
              />
              <ol className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-8">
                {roadmap.map((step) => {
                  const style = STAGE_STYLE[step.stage];
                  return (
                    <li key={step.name} className="relative flex gap-4 md:block">
                      <span className={`relative grid size-10 shrink-0 place-items-center rounded-full ${style.node}`}>
                        <Ion name={step.icon} size={18} />
                      </span>
                      <div className="md:mt-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-body font-semibold text-heading">{step.name}</span>
                          <span
                            className={`inline-flex h-6 items-center rounded-full px-2.5 text-[0.6875rem] font-semibold ${style.pill}`}
                          >
                            {step.status}
                          </span>
                        </div>
                        <p className="mt-1.5 max-w-[20rem] text-small text-muted">{step.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="flex flex-col gap-5 rounded-[1.25rem] bg-navy p-5 text-white sm:p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-body font-semibold">Running your sites on WhatsApp?</h3>
              <p className="mt-1.5 max-w-[34rem] text-small text-[#c4dbff]">
                Reports are opening to a few site teams first. Tell us about
                your sites and we&rsquo;ll get in touch.
              </p>
            </div>
            <a
              href={REPORTS_EARLY_ACCESS_HREF}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-white px-5 text-small font-semibold text-deep transition-colors hover:bg-brand-tint md:self-auto"
            >
              Ask for early access
              <Ion name="arrow-forward" size={16} />
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
