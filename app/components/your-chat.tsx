import { Field, FieldTitle } from "./ui/field";

/* Same facts, in the same order, as the consent sheet people agree to in the
   app (android/src/components/reports/ConsentSheet.tsx). Change them together. */
const facts = [
  [
    "What you upload",
    "The group’s messages, names and phone numbers, plus photos and voice notes from the newest 7 days if you include media. Videos and documents stay on your phone.",
  ],
  [
    "Who reads it",
    "AI providers read it for Raydio: Sarvam AI writes the reports and answers, and Voyage AI may get the text to make it searchable. It is not used to train AI models.",
  ],
  ["Who can see it", "Only you. Nobody else can open your sites, reports or answers, even if they are in the group."],
  [
    "How long it stays",
    "The file you upload is deleted once it’s read. Messages, photos, voice notes, reports and answers stay until you delete the site.",
  ],
  ["Ask your group first", "Everyone in the group should know their messages are used for site reports."],
];

export function YourChat() {
  return (
    <Field id="private" tone="tint">
      <div className="grid gap-x-16 gap-y-10 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <FieldTitle>What happens to your chat</FieldTitle>
        <dl>
          {facts.map(([term, text]) => (
            <div
              key={term}
              className="grid gap-x-8 gap-y-1 border-t-2 border-pale py-5 first:border-t-0 first:pt-0 sm:grid-cols-[13rem_minmax(0,1fr)] xl:first:pt-2"
            >
              <dt className="text-body font-bold text-heading">{term}</dt>
              <dd className="max-w-[36rem] text-pretty text-body text-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Field>
  );
}
