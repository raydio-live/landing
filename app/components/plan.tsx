import { CONTACT_EMAIL, FREE_PEOPLE_LIMIT } from "../lib/plan";
import { Field, FieldTitle } from "./ui/field";

export function Plan() {
  return (
    <Field id="plan">
      <FieldTitle>The radio is free for up to {FREE_PEOPLE_LIMIT} people</FieldTitle>

      {/* One stop per person */}
      <div aria-hidden="true" className="relative mt-10 flex max-w-[56rem] items-center justify-between">
        <span className="absolute inset-x-1 h-2 bg-primary sm:h-3" />
        {Array.from({ length: FREE_PEOPLE_LIMIT }, (_, i) => (
          <span
            key={i}
            className="relative size-3 rounded-full border-[3px] border-primary bg-white sm:size-7 sm:border-[7px]"
          />
        ))}
      </div>

      <div className="mt-10 grid max-w-[56rem] gap-x-16 gap-y-8 md:grid-cols-2">
        <div>
          <p className="text-pretty text-body text-muted">
            Create as many channels as you like. A person counts once, however
            many of your channels they are in, and you aren&rsquo;t counted.
          </p>
          <p className="mt-4 text-body text-muted">
            Bigger team?{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="link">
              Write to us
            </a>
          </p>
        </div>
        <div data-anchor id="join">
          <h3 className="text-h3 font-bold text-heading">Got an invite?</h3>
          <p className="mt-1.5 text-pretty text-body text-muted">
            Open the link on your phone and it takes you to the channel. You
            can also tap Join with code in the app and paste it.
          </p>
        </div>
      </div>
    </Field>
  );
}
