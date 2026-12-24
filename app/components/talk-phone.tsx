"use client";

import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { TALK_TURN_SECONDS } from "../lib/plan";
import { Ion, type IonName } from "./ui/ionicons";

type Mode = "free" | "talking" | "heard" | "busy";

/** The app's own states (android/src/components/talk/TalkControls.tsx): colour,
    icon and words always change together. */
const looks: Record<Mode, { title: string; detail: string; icon: IonName; banner: string; disc: string; halo: string; discIcon: IonName; label: string }> = {
  free: {
    title: "Channel is free",
    detail: "Hold the button and speak",
    icon: "radio",
    banner: "border-app-live bg-app-live/10 [&_svg]:text-app-live",
    disc: "bg-app-accent text-white",
    halo: "bg-app-accent/15",
    discIcon: "mic",
    label: "Hold to talk",
  },
  heard: {
    title: "Channel is free",
    detail: "Hold the button and speak",
    icon: "radio",
    banner: "border-app-live bg-app-live/10 [&_svg]:text-app-live",
    disc: "bg-app-accent text-white",
    halo: "bg-app-accent/15",
    discIcon: "mic",
    label: "Hold to talk",
  },
  talking: {
    title: "You are talking",
    detail: "Everyone can hear you",
    icon: "mic",
    banner: "border-app-talk bg-app-talk text-white",
    disc: "bg-app-talk text-white",
    halo: "bg-app-talk/20",
    discIcon: "mic",
    label: "Talking",
  },
  busy: {
    title: "Ramesh Kumar is talking",
    detail: "Wait for them to finish",
    icon: "volume-high",
    banner: "border-app-busy bg-app-busy",
    disc: "bg-app-busy text-app-ink",
    halo: "bg-app-busy/25",
    discIcon: "hand-left",
    label: "Wait",
  },
};

/** The talk screen, working: hold it and let go. It records and plays nothing. */
export function TalkPhone() {
  const [mode, setMode] = useState<Mode>("free");
  const [left, setLeft] = useState(TALK_TURN_SECONDS);
  const timers = useRef<number[]>([]);
  const answered = useRef(false);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const press = () => {
    if (mode === "busy" || mode === "talking") return;
    clear();
    setLeft(TALK_TURN_SECONDS);
    setMode("talking");
  };

  // Ramesh answers once, so the Wait state is seen; after that the channel stays free.
  const release = useCallback(() => {
    clear();
    setMode("heard");
    if (answered.current) return;
    answered.current = true;
    timers.current.push(
      window.setTimeout(() => setMode("busy"), 2200),
      window.setTimeout(() => setMode("free"), 5400),
    );
  }, []);

  useEffect(() => {
    if (mode !== "talking") return;
    const id = window.setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    const end = window.setTimeout(release, TALK_TURN_SECONDS * 1000);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(end);
    };
  }, [mode, release]);

  const stop = () => mode === "talking" && release();
  const onKey = (e: KeyboardEvent, down: boolean) => {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (down && !e.repeat) press();
    if (!down) stop();
  };

  const look = looks[mode];

  return (
    <div className="mx-auto w-full max-w-[21rem]">
      <div className="rounded-[2.75rem] bg-app-ink p-2.5">
        <div className="flex h-[38rem] flex-col overflow-hidden rounded-[2.2rem] bg-white font-app text-app-ink">
          <div aria-hidden="true" className="flex items-center justify-between px-6 pt-3.5 text-[0.875rem] font-semibold">
            9:30
            <span className="size-4 rounded-full bg-app-ink" />
            <span className="h-2.5 w-5 rounded-[3px] bg-app-ink" />
          </div>
          <div className="flex items-center justify-between border-b border-app-border px-4 pb-3 pt-4">
            <div>
              <p className="font-app-display text-[1.125rem] font-bold leading-tight">Site A Crew</p>
              <p className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-app-live">
                <span className="size-2 rounded-full bg-app-live" />
                Radio on
              </p>
            </div>
            <p className="text-[0.875rem] font-semibold">6 people here</p>
          </div>

          <div className="flex flex-1 flex-col p-4">
            <div
              aria-live="polite"
              className={`flex min-h-[4.25rem] items-center gap-3 rounded-2xl border-[1.5px] px-4 py-2.5 transition-colors duration-150 ${look.banner}`}
            >
              <Ion name={look.icon} size={26} />
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-snug">{look.title}</p>
                <p className="text-[0.875rem] font-medium leading-snug">{look.detail}</p>
              </div>
              {mode === "talking" && (
                <span aria-hidden="true" className="text-[1.375rem] font-bold tabular-nums">
                  {left}s
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col items-center justify-center">
              <div className={`rounded-full p-4 transition-colors duration-150 ${look.halo}`}>
                <button
                  type="button"
                  aria-disabled={mode === "busy"}
                  onPointerDown={(e) => {
                    if (e.button !== 0) return;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    press();
                  }}
                  onPointerUp={stop}
                  onPointerCancel={stop}
                  onBlur={stop}
                  onKeyDown={(e) => onKey(e, true)}
                  onKeyUp={(e) => onKey(e, false)}
                  onContextMenu={(e) => e.preventDefault()}
                  className={`grid size-[12.5rem] touch-none select-none place-content-center justify-items-center gap-2 rounded-full text-[1.25rem] font-bold transition-[background-color,scale] duration-150 [-webkit-touch-callout:none] active:scale-[0.97] ${look.disc}`}
                >
                  <Ion name={look.discIcon} size={64} />
                  {look.label}
                </button>
              </div>
              <p
                aria-live="polite"
                className={`mt-4 flex h-6 items-center gap-1.5 text-[0.9375rem] font-semibold ${mode === "heard" ? "text-app-live" : "text-app-muted"}`}
              >
                {mode === "heard" && <Ion name="checkmark-done" size={20} />}
                {mode === "heard" ? "Heard by 5 of 5" : mode === "talking" ? "Let go to stop" : mode === "free" ? "Press and hold, then speak" : ""}
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-caption text-muted">Hold the button to try it. Nothing is recorded.</p>
    </div>
  );
}
