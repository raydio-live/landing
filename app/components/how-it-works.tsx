import type { ReactNode } from "react";
import { chat, reportLines } from "../lib/demo";
import { REPORTS_LIVE } from "../lib/plan";
import { EarlyAccess, FieldTitle } from "./ui/field";
import { Ion, type IonName } from "./ui/ionicons";

/** App-screen fragments share one plate: the app's own border, face and ink. */
function Plate({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full max-w-[24rem] rounded-plate bg-white font-app text-app-ink ring-[1.5px] ring-app-border ${className}`}
    >
      {children}
    </div>
  );
}

function ExportMenu() {
  const row = "flex min-h-12 items-center justify-between px-4 text-[0.9375rem]";
  return (
    <Plate>
      <p className={`${row} text-app-muted`}>Export chat</p>
      <p className={`${row} border-t border-app-border`}>Without media</p>
      <p className={`${row} rounded-b-plate bg-mist font-semibold text-app-accent`}>
        Include media
        <Ion name="checkmark" size={20} />
      </p>
    </Plate>
  );
}

function Uploaded() {
  return (
    <Plate className="p-4">
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mist text-app-accent">
          <Ion name="document-attach-outline" size={22} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[0.9375rem] font-semibold">WhatsApp Chat with Tower B.zip</p>
          <p className="text-[0.875rem] text-app-muted">64 new messages</p>
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2 text-[0.875rem] font-medium">
        {(
          [
            ["camera", "9 photos"],
            ["mic", "3 voice notes"],
          ] as [IonName, string][]
        ).map(([icon, label]) => (
          <li key={label} className="flex items-center gap-1.5 rounded-full bg-app-surface px-3 py-1.5">
            <Ion name={icon} size={15} className="text-app-accent" />
            {label}
          </li>
        ))}
      </ul>
    </Plate>
  );
}

function ReadyPush() {
  return (
    <Plate className="flex gap-3 p-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-app-accent text-white">
        <Ion name="document-text-outline" size={20} />
      </span>
      <div className="min-w-0">
        <p className="text-[0.8125rem] text-app-muted">Raydio, now</p>
        <p className="text-[0.9375rem] font-semibold">Tower B</p>
        <p className="text-[0.9375rem]">Daily report for Wed 16 Dec is ready.</p>
      </div>
    </Plate>
  );
}

/** One message and the report line it became, set like a bilingual sign. */
function Translated() {
  const line = reportLines.find((l) => l.id === "l-benders")!;
  const message = chat.find((m) => m.id === line.source)!;
  return (
    <div className="max-w-[24rem] rounded-plate bg-navy px-5 pb-4 pt-5 text-white">
      <p lang="hi" className="text-balance text-[1.75rem] font-bold leading-[1.25]">
        {message.text}
      </p>
      <p className="mt-2 text-balance border-t-2 border-white/25 pt-3 text-h3 font-bold">
        {line.text}, {line.due}
      </p>
    </div>
  );
}

const steps: { title: string; body: string; art: ReactNode }[] = [
  {
    title: "Export the group chat",
    body: "In WhatsApp, open the site’s group and choose Export chat, then Include media. Raydio doesn’t connect to WhatsApp, so nothing is read until you do this.",
    art: <ExportMenu />,
  },
  {
    title: "Share it to Raydio",
    body: "Pick Raydio in the share list, or upload the .zip in the app. Raydio reads the messages, plus photos and voice notes from the newest 7 days.",
    art: <Uploaded />,
  },
  {
    title: "Open the report",
    body: "You get a notification when it’s ready. Do the same tomorrow: Raydio reads only the messages it doesn’t have yet.",
    art: <ReadyPush />,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="field-white">
      <div className="container-page">
        {/* From lg up the line leaves the report on the right and swings over
            to the left edge, where it stays for the rest of the page. */}
        <div aria-hidden="true" className="relative hidden h-[7.25rem] lg:block">
          <span className="absolute left-1/2 right-[calc(24rem-12px)] top-0 h-16 rounded-br-[3rem] border-b-[12px] border-r-[12px] border-primary max-xl:right-[calc(20rem-12px)]" />
          <span className="absolute bottom-0 left-2 right-1/2 top-[calc(4rem-12px)] rounded-tl-[3rem] border-l-[12px] border-t-[12px] border-primary" />
        </div>

        <div className="rail pb-20 lg:pb-28">
          <div className="pt-12 max-lg:relative max-lg:pl-11 lg:pt-6">
            <span aria-hidden="true" className="absolute left-2 top-0 h-full w-3 bg-primary lg:hidden" />
            <div className="grid gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
              <div>
                <FieldTitle
                  tag={!REPORTS_LIVE && <EarlyAccess />}
                  className="max-lg:[&_.stop]:top-[3.2rem] lg:[&_.stop]:mt-3"
                >
                  From group chat to report in three steps
                </FieldTitle>
                <p className="mt-5 max-w-[34rem] text-pretty text-lead text-muted">
                  Messages can be in Hindi, Hinglish or English. The report
                  comes out in short, plain English.
                </p>
              </div>
              <Translated />
            </div>
          </div>

          <ol className="relative max-lg:pl-11">
            {steps.map((step) => (
              <li
                key={step.title}
                className="group relative grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-6 pt-14 md:grid-cols-[minmax(0,1fr)_20rem] md:items-start lg:grid-cols-[minmax(0,1fr)_24rem] lg:pt-16"
              >
                {/* Below lg each step draws its own stretch; the last one runs on into the next section's stop. */}
                <span
                  aria-hidden="true"
                  className="absolute -left-9 top-0 h-full w-3 bg-primary group-last:h-[calc(100%+5rem)] lg:hidden"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-11 size-7 rounded-full border-[7px] border-primary bg-white top-[3.6rem] lg:-left-24 lg:top-[4.1rem]"
                />
                <div>
                  <h3 className="text-h3 font-bold text-heading">{step.title}</h3>
                  <p className="mt-2 max-w-[34rem] text-pretty text-body text-muted">{step.body}</p>
                </div>
                {step.art}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
