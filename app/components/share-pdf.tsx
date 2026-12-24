"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { DEMO_DATE, DEMO_SITE, KIND_TITLE, KINDS, type ReportLine, reportLines } from "../lib/demo";
import { REPORTS_LIVE } from "../lib/plan";
import { EarlyAccess, Field, FieldTitle } from "./ui/field";
import { Ion } from "./ui/ionicons";

const FILE = "Tower-B-Daily-Report-16-Dec-2026.pdf";

export function SharePdf() {
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set());
  const [note, setNote] = useState("");
  const noteId = useId();
  const shown = reportLines.filter((l) => !hidden.has(l.id));

  const toggle = (id: string) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <Field id="share" tone="tint">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:items-start">
        <div>
          <FieldTitle tag={!REPORTS_LIVE && <EarlyAccess />}>Share it as a PDF, minus what stays in the team</FieldTitle>
          <p className="mt-6 max-w-[32rem] text-pretty text-lead text-muted">
            Only you can open your reports. To send one to a client or your
            boss, untick what they don&rsquo;t need, add a note, and share the
            PDF on WhatsApp or email.
          </p>

          <fieldset className="mt-9 max-w-[34rem]">
            <legend className="text-h3 font-bold text-heading">Choose what to include</legend>
            <p className="mt-1 text-small text-muted" aria-live="polite">
              {shown.length === reportLines.length
                ? `All ${reportLines.length} lines. Try it: untick the cement line.`
                : `${shown.length} of ${reportLines.length} lines`}
            </p>
            <ul className="mt-3 overflow-hidden rounded-plate bg-white">
              {reportLines.map((l) => {
                const on = !hidden.has(l.id);
                return (
                  <li key={l.id} className="border-t border-line first:border-t-0">
                    <label className="flex min-h-12 cursor-pointer items-start gap-3 px-4 py-3 transition-colors hover:bg-mist has-focus-visible:bg-mist">
                      <input type="checkbox" checked={on} onChange={() => toggle(l.id)} className="peer sr-only" />
                      <Ion
                        name={on ? "checkbox" : "square-outline"}
                        size={24}
                        className="text-primary peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
                      />
                      <span className={`text-body leading-[1.35] ${on ? "text-ink" : "text-muted line-through"}`}>{l.text}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <label htmlFor={noteId} className="mt-6 block text-body font-semibold text-heading">
              Add a note (optional)
            </label>
            <input
              id={noteId}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={90}
              autoComplete="off"
              placeholder="Casting starts Friday at 7 am"
              className="mt-2 h-13 w-full rounded-plate border-2 border-line-strong bg-white px-4 pt-1 text-body text-ink caret-primary placeholder:text-faint focus:border-primary focus:outline-none"
            />
          </fieldset>
        </div>

        <Pdf shown={shown} note={note.trim()} />
      </div>
    </Field>
  );
}

const fold = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: { type: "spring", bounce: 0, duration: 0.35 },
} as const;

/** The app's real PDF page (android/src/lib/reports/pdfHtml.ts), at A4's shape. */
function Pdf({ shown, note }: { shown: ReportLine[]; note: string }) {
  return (
    <figure className="lg:sticky lg:top-28">
      <div className="flex min-h-[calc(min(100vw-2.5rem,29rem)*1.414)] flex-col bg-white px-7 pb-6 pt-8 font-app text-[0.9375rem] leading-[1.45] text-app-ink sm:px-10 sm:pt-10">
        <div className="mb-4 border-b-2 border-app-accent pb-3">
          <p className="flex justify-between text-[0.8125rem] font-bold text-app-accent">
            Daily report <span>Raydio</span>
          </p>
          <p className="text-[1.625rem] font-bold leading-tight">{DEMO_SITE}</p>
          <p className="font-semibold">{DEMO_DATE}</p>
          <p className="text-[0.8125rem] text-app-muted">Messages from 8:05 am to 6:42 pm</p>
          <p className="text-[0.8125rem] text-app-muted">Prepared by Arjun Singh</p>
        </div>

        <AnimatePresence initial={false}>
          {note && (
            <motion.div key="note" {...fold} className="overflow-hidden">
              <div className="mb-4 rounded-md border border-app-border px-3.5 py-2.5">
                <p className="font-bold">Note from Arjun Singh</p>
                <p className="wrap-anywhere">{note}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {KINDS.map((kind) => {
          const group = shown.filter((l) => l.kind === kind);
          return (
            <AnimatePresence key={kind} initial={false}>
              {group.length > 0 && (
                <motion.div {...fold} className="overflow-hidden">
                  <div className={kind === "summary" ? "mb-4 rounded-md bg-[#eef3fb] px-3.5 py-3" : "mb-4"}>
                    <p className="mb-1 text-[1.0625rem] font-bold">{KIND_TITLE[kind]}</p>
                    <ul>
                      <AnimatePresence initial={false}>
                        {group.map((l) => (
                          <motion.li key={l.id} {...fold} className="overflow-hidden">
                            <span className="flex gap-2.5 py-0.5">
                              <span
                                aria-hidden="true"
                                className={
                                  kind === "action"
                                    ? "mt-[0.3rem] size-3 shrink-0 rounded-[3px] border-[1.5px] border-app-accent"
                                    : "ml-0.5 mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-app-accent"
                                }
                              />
                              <span>
                                {l.text}
                                {l.due && <span className="block text-[0.875rem] text-app-muted">{l.due}</span>}
                              </span>
                            </span>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          );
        })}
        {shown.length === 0 && <p className="text-app-muted">Pick at least one line.</p>}

        <p className="mt-auto border-t border-app-border pt-3 text-center text-[0.8125rem] text-app-muted">
          Based on WhatsApp group messages &middot; Made with Raydio
        </p>
      </div>
      <figcaption className="mt-3 truncate text-caption text-muted">{FILE}</figcaption>
    </figure>
  );
}
