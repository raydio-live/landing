"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { REPORTS_LIVE } from "../lib/plan";
import { EarlyAccess, Field, FieldTitle } from "./ui/field";
import { Ion } from "./ui/ionicons";

type Proof = { when: string; sender: string; text: string };

type Turn = { question: string; lang?: "hi" } & (
  | { kind: "total" }
  | { kind: "answer"; answer: string; proof: Proof[] }
  | { kind: "nothing"; answer: string }
);

const turns: Turn[] = [
  { kind: "total", question: "How much cement came in December?" },
  {
    kind: "answer",
    question: "स्लैब कास्टिंग कब है?",
    lang: "hi",
    answer: "Friday 18 Dec. It was planned for Wednesday and moved because the pump wasn’t coming.",
    proof: [
      { when: "14 Dec, 6:20 pm", sender: "Ramesh", text: "Slab casting Wednesday ko karenge" },
      { when: "16 Dec, 11:12 am", sender: "Ramesh, voice note", text: "Pump aaj nahi aayega, slab casting Friday ko karenge" },
    ],
  },
  {
    kind: "answer",
    question: "What has the client approved?",
    answer: "Tile sample B for the lobby, on 16 Dec.",
    proof: [{ when: "16 Dec, 3:05 pm", sender: "Anil, client", text: "Tile sample B ok for lobby" }],
  },
  {
    kind: "nothing",
    question: "When does the painting start?",
    answer: "The chat says nothing about this, up to 16 Dec, 6:42 pm.",
  },
];

type Entry = { id: string; bags: number; when: string; said: string; check?: string; counted: boolean };

const entries: Entry[] = [
  { id: "a", bags: 50, when: "9 Dec", said: "Sunil: “50 bags cement received”", counted: true },
  { id: "b", bags: 40, when: "16 Dec", said: "Sunil: “Cement 40 bags received, challan says 50”", counted: true },
  { id: "c", bags: 30, when: "12 Dec", said: "Sunil: delivery challan", check: "Read from a photo, please check", counted: false },
];

/** Entries are ticked here just as in the app, and the sum follows. */
function CementTotal() {
  const [ticked, setTicked] = useState(() => new Set(entries.filter((e) => e.counted).map((e) => e.id)));
  const sum = entries.reduce((n, e) => n + (ticked.has(e.id) ? e.bags : 0), 0);
  const all = ticked.size === entries.length;

  return (
    <div className="rounded-2xl border-[1.5px] border-app-border px-4 pb-1 pt-3.5">
      <div aria-live="polite">
        <p className="text-[0.875rem] font-semibold text-app-muted">Cement received</p>
        <p className="font-app-display text-[2rem] font-bold leading-tight tabular-nums">{sum} bags</p>
        <p className="text-[0.875rem] text-app-muted">
          {all ? `Sum of ${entries.length} entries found` : `Sum of ${ticked.size} of ${entries.length} entries found`}
        </p>
      </div>
      <ul className="mt-3">
        {entries.map((e) => {
          const on = ticked.has(e.id);
          return (
            <li key={e.id} className="border-t border-app-border">
              <label className="flex cursor-pointer gap-3 py-3">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={on}
                  onChange={() =>
                    setTicked((prev) => {
                      const next = new Set(prev);
                      if (!next.delete(e.id)) next.add(e.id);
                      return next;
                    })
                  }
                />
                <Ion
                  name={on ? "checkbox" : "square-outline"}
                  size={26}
                  className={`peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-app-accent ${
                    on ? "text-app-accent" : "text-app-muted"
                  }`}
                />
                <span className="min-w-0 flex-1">
                  <span className="flex justify-between gap-3">
                    <span className={`font-bold ${on ? "" : "text-app-muted"}`}>{e.bags} bags</span>
                    <span className="text-[0.8125rem] tabular-nums text-app-muted">{e.when}</span>
                  </span>
                  <span className="block text-[0.9375rem] leading-snug text-app-muted">{e.said}</span>
                  {e.check && (
                    <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-app-surface px-2.5 py-1 text-[0.8125rem] font-semibold">
                      <Ion name="camera" size={13} className="text-app-muted" />
                      {e.check}
                    </span>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Reply({ turn }: { turn: Turn }) {
  if (turn.kind === "total") return <CementTotal />;
  return (
    <>
      <p className="text-[1.0625rem] leading-normal">{turn.answer}</p>
      {turn.kind === "answer" && (
        <Messages label={turn.proof.length === 1 ? "1 message" : `${turn.proof.length} messages`}>
          {turn.proof.map((p) => (
            <li key={p.when} className="rounded-xl bg-app-surface px-3.5 py-2.5">
              <p className="flex justify-between gap-3 text-[0.8125rem] text-app-muted">
                <span className="font-semibold">{p.sender}</span>
                <span className="tabular-nums">{p.when}</span>
              </p>
              <p className="mt-0.5 text-[0.9375rem] leading-snug">{p.text}</p>
            </li>
          ))}
        </Messages>
      )}
    </>
  );
}

function Messages({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-4">
      <p className="flex items-center gap-2 text-[0.9375rem] font-semibold">
        <Ion name="chatbubble-outline" size={17} className="text-app-accent" />
        {label}
      </p>
      <ul className="mt-2 grid gap-2">{children}</ul>
    </div>
  );
}

export function Ask() {
  const [at, setAt] = useState(0);
  const [searching, setSearching] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const turn = turns[at];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const ask = (i: number) => {
    if (i === at) return;
    window.clearTimeout(timer.current);
    setAt(i);
    setSearching(true);
    timer.current = window.setTimeout(() => setSearching(false), 650);
  };

  return (
    <Field id="ask" tone="navy">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:items-start">
        <div>
          <FieldTitle tag={!REPORTS_LIVE && <EarlyAccess onDark />}>Ask the chat instead of scrolling it</FieldTitle>
          <p className="mt-6 max-w-[32rem] text-pretty text-lead text-sky">
            Ask in English, Hindi or Hinglish. The answer comes in plain
            English, with the messages it came from. If the chat doesn&rsquo;t
            say, Raydio tells you so.
          </p>

          <p id="ask-try" className="mt-9 text-body font-semibold">
            Try a question
          </p>
          <ul aria-labelledby="ask-try" className="mt-3 grid max-w-[30rem] gap-2">
            {turns.map((t, i) => (
              <li key={t.question}>
                <button
                  type="button"
                  aria-pressed={i === at}
                  onClick={() => ask(i)}
                  className={`flex min-h-13 w-full items-center justify-between gap-4 rounded-plate px-4 pb-2 pt-3 text-left text-body font-semibold leading-tight transition-colors duration-150 ${
                    i === at ? "bg-white text-ink" : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <span lang={t.lang}>{t.question}</span>
                  <Ion name="arrow-forward" size={18} className={i === at ? "text-primary" : "text-sky"} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col rounded-plate bg-white font-app text-app-ink [--focus:var(--app-accent)]">
          <div className="border-b border-app-border px-5 py-3.5">
            <p className="font-app-display text-[1.125rem] font-bold leading-tight">Tower B</p>
            <p className="text-[0.875rem] text-app-muted">Chat up to 16 Dec, 6:42 pm</p>
          </div>
          <div className="flex flex-col gap-4 p-5">
            <p lang={turn.lang} className="max-w-[86%] self-end rounded-3xl rounded-br-lg bg-app-accent px-4 py-3 text-[1.0625rem] font-semibold leading-snug text-white">
              {turn.question}
            </p>
            <div aria-live="polite">
              {searching ? (
                <p className="flex items-center gap-3 text-[1rem] font-medium text-app-muted">
                  <span className="size-4 animate-spin rounded-full border-2 border-app-border border-t-app-accent" />
                  Searching the chat…
                </p>
              ) : (
                <Reply key={at} turn={turn} />
              )}
            </div>
          </div>
        </div>
      </div>
    </Field>
  );
}
