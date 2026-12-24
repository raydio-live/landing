import { EarlyAccess, Field, FieldTitle } from "./ui/field";
import { Ion } from "./ui/ionicons";
import { REPORTS_LIVE } from "../lib/plan";

/* The first upload: older months, then about 3 months of weeks, then the last
   7 days. Straight from api/src/reports/history.rs. */
const MONTHS = 4;
const WEEKS = 13;
const DAYS = 7;

/** The example group's whole history on one line, thickest where it's newest. */
function HistoryLine() {
  const groups = [
    { n: MONTHS, title: "Older than that", body: "One report a month", dot: "size-3 border-[3px]", grow: 4 },
    { n: WEEKS, title: "The 3 months before", body: "One report a week", dot: "size-4 border-4", grow: 7 },
    { n: DAYS, title: "The last 7 days", body: "One report a day, with photos and voice notes", dot: "size-7 border-[7px]", grow: 7 },
  ];
  return (
    <div className="mt-20 lg:mt-28">
      <h3 className="max-w-[24ch] text-balance text-[1.875rem] font-bold leading-[1.05] tracking-[-0.015em] text-heading lg:text-[2.25rem]">
        The first upload catches up on the whole chat
      </h3>
      <ol className="mt-8 flex flex-col gap-7 md:mt-10 md:flex-row md:gap-0">
        {groups.map((g, gi) => (
          <li key={g.title} style={{ flexGrow: g.grow, flexBasis: 0 }}>
            <div aria-hidden="true" className="relative flex h-7 items-center justify-around">
              <span className={`absolute inset-x-0 h-3 bg-primary ${gi === 0 ? "rounded-l-full" : ""} ${gi === 2 ? "rounded-r-full" : ""}`} />
              {Array.from({ length: g.n }, (_, i) => (
                <span key={i} className={`relative rounded-full border-primary bg-white ${g.dot}`} />
              ))}
            </div>
            <div className="mt-3 pr-6 md:pl-3">
              <p className="text-body font-semibold text-heading">{g.title}</p>
              <p className="text-small text-muted">{g.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Monday to Sunday, as the app's weekly report shows it. */
const week: { day: string; date: number; state: "report" | "none" }[] = [
  { day: "Mo", date: 14, state: "report" },
  { day: "Tu", date: 15, state: "report" },
  { day: "We", date: 16, state: "report" },
  { day: "Th", date: 17, state: "report" },
  { day: "Fr", date: 18, state: "report" },
  { day: "Sa", date: 19, state: "report" },
  { day: "Su", date: 20, state: "none" },
];

const open = [
  { text: "Rest of the cement hasn’t arrived", kind: "Question", days: 3, since: "Wed 16 Dec" },
  { text: "Lift shaft shuttering is waiting for the revised drawing", kind: "Issue", days: 5, since: "Mon 14 Dec" },
  { text: "Send tile sample B rates to Anil", kind: "Action", days: 2, since: "Thu 17 Dec" },
];

function WeeklySheet() {
  return (
    <div className="rounded-plate bg-white p-5 font-app text-app-ink ring-[1.5px] ring-app-border sm:p-7">
      <p className="text-[0.875rem] font-bold text-app-accent">Weekly report</p>
      <p className="font-app-display text-[1.625rem] font-bold leading-tight">14 to 20 December 2026</p>

      <ol className="mt-5 grid grid-cols-7 gap-1 sm:gap-1.5" aria-label="Days in this week">
        {week.map((d) => (
          <li
            key={d.date}
            className={`grid justify-items-center gap-1 rounded-xl py-2.5 ${
              d.state === "report" ? "bg-app-accent/10" : "bg-app-surface text-app-muted"
            }`}
          >
            <span className="text-[0.75rem] font-bold text-app-muted">{d.day}</span>
            <span className="font-app-display text-[1.0625rem] font-bold leading-none">{d.date}</span>
            {d.state === "report" ? (
              <span className="size-2.5 rounded-full bg-app-accent" />
            ) : (
              <span className="my-1 h-0.5 w-2.5 rounded-full bg-app-muted" />
            )}
            <span className="sr-only">{d.state === "report" ? "Report ready" : "No messages"}</span>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-[1.0625rem] font-bold">
        Still open <span className="font-semibold text-app-muted">{open.length}</span>
      </p>
      <ul className="mt-1">
        {open.map((item) => (
          <li key={item.text} className="border-t border-app-border py-3.5 first:border-t-0">
            <p className="text-[1rem] font-medium leading-snug">{item.text}</p>
            <p className="mt-2 flex flex-wrap gap-1.5 text-[0.8125rem] font-semibold">
              <Chip icon={item.kind === "Issue" ? "alert" : item.kind === "Question" ? "question" : "action"}>{item.kind}</Chip>
              <Chip icon="time">Open {item.days} days</Chip>
              <Chip icon="calendar">Since {item.since}</Chip>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Chip({ icon, children }: { icon: "alert" | "question" | "action" | "time" | "calendar"; children: React.ReactNode }) {
  const name = {
    alert: "construct-outline",
    question: "help-circle-outline",
    action: "square-outline",
    time: "time-outline",
    calendar: "calendar",
  } as const;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-app-surface px-2.5 py-1">
      <Ion name={name[icon]} size={13} className="text-app-muted" />
      {children}
    </span>
  );
}

export function Reports() {
  return (
    <Field id="reports" className="lg:[&_.section-y]:pt-0">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-start">
        <div>
          <FieldTitle tag={!REPORTS_LIVE && <EarlyAccess />}>
            Every week, see what never got closed
          </FieldTitle>
          <p className="mt-6 max-w-[32rem] text-pretty text-lead text-muted">
            The weekly report is built from the daily ones. It counts how long
            each question, issue and action has been open.
          </p>
          <dl className="mt-10 grid max-w-[34rem] gap-x-10 gap-y-7 sm:grid-cols-2 lg:max-xl:grid-cols-1 lg:max-xl:gap-y-5">
            {[
              ["Still open", "Nothing in the chat that week shows it as done."],
              ["Came up more than once", "Issues raised on two or more days."],
              ["Decisions", "What was agreed, and on which day."],
              ["Photos and voice notes", "Read into the daily report. A line read from a photo says so."],
            ].map(([term, text]) => (
              <div key={term}>
                <dt className="text-body font-bold text-heading">{term}</dt>
                <dd className="mt-0.5 text-pretty text-small text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <WeeklySheet />
      </div>
      <HistoryLine />
    </Field>
  );
}
