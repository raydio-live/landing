import { Field, FieldTitle } from "./ui/field";
import { Ion } from "./ui/ionicons";

const questions = [
  [
    "Does Raydio connect to my WhatsApp?",
    "No. It only gets the chat you export and share. For a report every day, export the chat every day.",
  ],
  [
    "Does my crew need the app for reports?",
    "No. They keep using the WhatsApp group as they do now. They need Raydio only for the radio.",
  ],
  [
    "Can a report get something wrong?",
    "Yes, so read it before you send it. A line is left out if its words or numbers can’t be found in the chat, but that doesn’t prove the meaning is right, and photos are harder to read. Tap any line to check the messages behind it.",
  ],
  [
    "Can my client or boss open the reports?",
    "No, only you can. Send them the PDF, or share the report as text.",
  ],
  ["Is there an iPhone app?", "It’s coming soon. Raydio is on Android today."],
];

export function Questions() {
  return (
    <Field id="questions" className="[&_.section-y]:pt-0 max-lg:[&_.rail]:before:hidden max-lg:[&_.stop]:hidden">
      <FieldTitle>Questions people ask</FieldTitle>
      <div className="mt-8 max-w-[56rem]">
        {questions.map(([q, a]) => (
          <details key={q} className="group border-t-2 border-mist last:border-b-2">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-3 text-h3 font-semibold text-heading transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
              {q}
              <Ion
                name="chevron-down"
                size={22}
                className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="max-w-[44rem] text-pretty pb-6 text-body text-muted">{a}</p>
          </details>
        ))}
      </div>
    </Field>
  );
}
