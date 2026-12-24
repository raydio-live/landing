"use client";

import { type CSSProperties, useEffect, useState } from "react";
import { chat, DEMO_DATE, DEMO_SITE, KIND_TITLE, KINDS, reportLines } from "../lib/demo";
import styles from "./hero-map.module.css";
import { Ion } from "./ui/ionicons";
import { LineMark } from "./ui/line-mark";

/** The storyboard below, end to end. */
const INTRO_MS = 1200;

/*
 * One site day as a strip map. Messages are the stops, the report is where the
 * line arrives. Picking a report line (or a message) draws the part of the
 * line that joins the two.
 *
 * STORYBOARD (first load, lg and up; skipped for reduced motion)
 *     0ms  the line runs in from the left screen edge   (700ms)
 *    60ms  stops and messages land as the line passes   (70ms apart)
 *   600ms  the picked report line is traced to its message
 * The report itself is there from the start.
 */
export function HeroMap() {
  const [picked, setPicked] = useState("cement");
  const [intro, setIntro] = useState(true);

  // The intro is CSS and starts with the HTML, so by now it is under way or
  // over. An animationend listener could miss it; a timer can't.
  useEffect(() => {
    const id = window.setTimeout(() => setIntro(false), INTRO_MS);
    return () => window.clearTimeout(id);
  }, []);

  const at = chat.findIndex((m) => m.id === picked);

  return (
    <div className="field-blue overflow-x-clip">
      <div className={`container-page ${styles.map}`}>
        <div className={styles.track} data-intro={intro} style={{ "--at": at } as CSSProperties}>
          <span aria-hidden="true" className={styles.line} />
          <span aria-hidden="true" className={styles.trace} />
          <ol className={styles.stops} aria-label={`Messages from the ${DEMO_SITE} WhatsApp group`}>
            {chat.map((m, i) => (
              <li
                key={m.id}
                className={styles.stop}
                data-side={i % 2 ? "below" : "above"}
                data-on={m.id === picked}
                style={{ "--i": i } as CSSProperties}
              >
                <button
                  type="button"
                  aria-pressed={m.id === picked}
                  onClick={() => setPicked(m.id)}
                  className={styles.message}
                >
                  <span className={styles.meta}>
                    <span className="font-semibold">{m.sender}</span>
                    <span className="tabular-nums">{m.time}</span>
                  </span>
                  {m.voice && (
                    <span className={styles.voice}>
                      <Ion name="play" size={14} />
                      <Wave />
                      <span className="tabular-nums">{m.voice}</span>
                      <span className="sr-only">Voice note:</span>
                    </span>
                  )}
                  <span lang={m.lang} className="block text-pretty">
                    {m.text}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p className={styles.hint}>Pick any line in the report to see the message behind it.</p>
        </div>

        <div className={styles.sheet}>
          <span aria-hidden="true" className={styles.terminal} />
          <div className="px-5 pb-3 pt-5">
            <h2 className="text-[1.75rem] font-bold leading-tight text-heading">{DEMO_SITE} daily report</h2>
            <p className="text-small text-muted">{DEMO_DATE}</p>
          </div>
          <div className="px-2 pb-3">
            {KINDS.map((kind) => (
              <div key={kind} className="border-t border-line pt-2.5 [&:not(:last-child)]:pb-1.5">
                <h3 className="px-3 text-caption font-semibold text-muted">{KIND_TITLE[kind]}</h3>
                <ul>
                  {reportLines
                    .filter((l) => l.kind === kind)
                    .map((l) => {
                      const source = chat.find((m) => m.id === l.source)!;
                      const on = l.source === picked;
                      return (
                        <li key={l.id}>
                          <button
                            type="button"
                            aria-pressed={on}
                            onClick={() => setPicked(l.source)}
                            onMouseEnter={() => setPicked(l.source)}
                            className={`grid min-h-11 w-full grid-cols-[1.25rem_minmax(0,1fr)_auto] items-start gap-x-2.5 rounded-lg px-3 py-2 text-left transition-colors duration-150 ${
                              on ? "bg-mist" : ""
                            }`}
                          >
                            <LineMark kind={l.kind} />
                            <span className="text-small leading-[1.3] text-heading">
                              {l.text}
                              {l.due && <span className="text-muted">, {l.due}</span>}
                              {l.who && <span className="text-muted"> ({l.who})</span>}
                              {on && (
                                <span className="mt-1.5 block text-caption text-muted lg:hidden">
                                  {source.sender}: <span lang={source.lang}>&ldquo;{source.text}&rdquo;</span>
                                </span>
                              )}
                            </span>
                            <span
                              className={`rounded px-1.5 pt-px text-[0.875rem] font-medium tabular-nums transition-colors duration-150 ${
                                on ? "bg-navy text-white" : "text-muted"
                              }`}
                            >
                              <span className="sr-only">from the message at </span>
                              {source.time}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className={styles.note}>
          The site, people and messages are made up.
        </p>
      </div>
    </div>
  );
}

const BARS = [5, 9, 14, 8, 12, 16, 7, 11, 15, 9, 6, 12, 8, 5];

function Wave() {
  return (
    <svg viewBox="0 0 70 16" width="70" height="16" aria-hidden="true" fill="currentColor">
      {BARS.map((h, i) => (
        <rect key={i} x={i * 5} y={(16 - h) / 2} width="2.5" height={h} rx="1.25" />
      ))}
    </svg>
  );
}
