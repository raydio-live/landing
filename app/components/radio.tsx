import { TALK_TURN_SECONDS } from "../lib/plan";
import { TalkPhone } from "./talk-phone";
import { Field, FieldTitle } from "./ui/field";

const facts = [
  ["Works with the screen locked", "Put the phone away. On Android it wakes and plays each message from the first word."],
  ["One person talks at a time", `The button says Wait while someone else is on. A turn runs up to ${TALK_TURN_SECONDS} seconds.`],
  ["See who heard you", "After you talk, the screen shows how many people heard it, like “Heard by 5 of 5”."],
  ["Call people back", "If someone’s radio is off, the channel owner can tap Call everyone to ring them."],
  ["Invite with one link", "Choose how long the link works and how many people can use it. Stop it any time."],
];

export function Radio() {
  return (
    <Field id="radio">
      <div className="grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center">
        <div>
          <FieldTitle>When it can&rsquo;t wait for the report, hold to talk</FieldTitle>
          <p className="mt-6 max-w-[34rem] text-pretty text-lead text-muted">
            Raydio is also a walkie-talkie for the whole crew. Hold the button,
            speak, let go. Nobody has to pick up a call.
          </p>
          <dl className="mt-10 max-w-[42rem]">
            {facts.map(([term, text]) => (
              <div key={term} className="grid gap-x-8 border-t-2 border-mist py-4 sm:grid-cols-[15rem_minmax(0,1fr)] lg:max-xl:grid-cols-1">
                <dt className="text-body font-bold leading-snug text-heading">{term}</dt>
                <dd className="text-pretty text-body leading-snug text-muted">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-[42rem] text-pretty text-body text-muted">
            It isn&rsquo;t only for building sites. Event crews, warehouses,
            delivery teams and coaches use a radio the same way.
          </p>
        </div>
        <TalkPhone />
      </div>
    </Field>
  );
}
