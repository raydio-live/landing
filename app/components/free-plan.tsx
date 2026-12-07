import { CONTACT_EMAIL, FREE_PEOPLE_LIMIT } from "../lib/plan";
import { Highlight } from "./ui/highlight";
import { Ion, type IonName } from "./ui/ionicons";
import { Reveal } from "./ui/reveal";
import { Section } from "./ui/section";

/** An example team, drawn as one seat per person the plan covers. */
const EXAMPLE_PEOPLE = 12;

const terms: { icon: IonName; title: string; detail: string }[] = [
  {
    icon: "radio-outline",
    title: "Unlimited channels",
    detail: "Create as many as you like. No approval, no waiting.",
  },
  {
    icon: "people-outline",
    title: `Up to ${FREE_PEOPLE_LIMIT} people across your channels`,
    detail:
      "You aren’t counted, and someone in several of your channels counts once.",
  },
];

/**
 * The plan as one panel: what's free, how people are counted, and who to ask
 * for more. No prices: there is no paid plan.
 */
export function FreePlan() {
  return (
    <Section
      tone="tint"
      innerClassName="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-24"
    >
      <Reveal>
        <h2 className="text-balance text-title-sm font-semibold text-heading md:text-title">
          Free for your crew.
          <br />
          <Highlight>Up to {FREE_PEOPLE_LIMIT} people.</Highlight>
        </h2>
        <p className="mt-5 max-w-[32rem] text-pretty text-lead text-muted">
          Anyone can start a channel. Your free plan covers up to{" "}
          {FREE_PEOPLE_LIMIT} people across every channel you own.
        </p>
      </Reveal>

      <Reveal variant="blur" delay={0.06}>
        <div className="rounded-[1.75rem] bg-white p-2 shadow-card">
          <div className="rounded-[1.25rem] bg-[linear-gradient(180deg,#eef4ff,#f6f9ff)] p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-small font-semibold text-heading">Your team</p>
              <p className="text-caption tabular-nums text-muted">
                {EXAMPLE_PEOPLE} of {FREE_PEOPLE_LIMIT} people
              </p>
            </div>
            <div
              role="img"
              aria-label={`Example: ${EXAMPLE_PEOPLE} of ${FREE_PEOPLE_LIMIT} people`}
              className="mt-3 grid grid-cols-10 gap-1.5"
            >
              {Array.from({ length: FREE_PEOPLE_LIMIT }, (_, i) => (
                <span
                  key={i}
                  className={`h-2.5 rounded-full ${i < EXAMPLE_PEOPLE ? "bg-primary" : "bg-white ring-1 ring-inset ring-line-strong"}`}
                />
              ))}
            </div>
          </div>

          <ul className="divide-y divide-line px-5 sm:px-6">
            {terms.map((term) => (
              <li key={term.title} className="flex gap-4 py-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-tint text-primary">
                  <Ion name={term.icon} size={20} />
                </span>
                <div>
                  <h3 className="text-body font-semibold text-heading">{term.title}</h3>
                  <p className="mt-1 text-small text-muted">{term.detail}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-[1.25rem] bg-navy p-5 text-white sm:p-6">
            <h3 className="text-body font-semibold">Bigger team? Contact us.</h3>
            <p className="mt-1.5 text-small text-[#c4dbff]">
              Ask for more people or a management dashboard. In the app, tap{" "}
              <span className="font-medium text-white">Need more? Contact us</span>{" "}
              under Profile&nbsp;&rsaquo; Your team, or email us.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-small font-semibold text-deep transition-colors hover:bg-brand-tint"
            >
              {CONTACT_EMAIL}
              <Ion name="arrow-forward" size={16} />
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
