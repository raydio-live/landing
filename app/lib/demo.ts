/**
 * The example site every demo on the page uses. All of it is made up.
 *
 * It follows the product's own rules, so keep them when editing: a number in a
 * report line must be in a message the line cites, action items carry who and
 * by when only if the chat says so, and dates are real weekdays (16 December
 * 2026 is a Wednesday).
 */

export const DEMO_SITE = "Tower B";
export const DEMO_DATE = "Wednesday, 16 December 2026";

export type ChatMessage = {
  id: string;
  time: string;
  sender: string;
  text: string;
  lang?: "hi";
  /** A voice note: `text` is what speech-to-text heard. */
  voice?: string;
};

export const chat: ChatMessage[] = [
  { id: "slab", time: "8:05 am", sender: "Ramesh", text: "5th floor slab shuttering started, 12 carpenters on site" },
  { id: "cement", time: "9:40 am", sender: "Sunil, stores", text: "Cement 40 bags received, challan says 50" },
  {
    id: "pump",
    time: "11:12 am",
    sender: "Ramesh",
    text: "Pump aaj nahi aayega, slab casting Friday ko karenge",
    voice: "0:14",
  },
  { id: "tile", time: "3:05 pm", sender: "Anil, client", text: "Tile sample B ok for lobby" },
  { id: "rest", time: "5:10 pm", sender: "Arjun, PM", text: "Sunil, baaki cement kab aayega?" },
  { id: "benders", time: "6:42 pm", sender: "Ramesh", text: "सोमवार तक 2 बार बेंडर और चाहिए", lang: "hi" },
];

export type LineKind = "summary" | "action" | "decision" | "question";

export type ReportLine = {
  id: string;
  kind: LineKind;
  text: string;
  /** By when, as the chat says it. */
  due?: string;
  who?: string;
  /** The message this line came from. */
  source: string;
};

export const reportLines: ReportLine[] = [
  { id: "l-slab", kind: "summary", text: "Slab shuttering started on the 5th floor with 12 carpenters", source: "slab" },
  { id: "l-cement", kind: "summary", text: "40 bags of cement came in, but the challan says 50", source: "cement" },
  { id: "l-benders", kind: "action", text: "Get 2 more bar benders", due: "by Monday", source: "benders" },
  { id: "l-pump", kind: "decision", text: "Slab casting moved to Friday because the pump isn’t coming", source: "pump" },
  { id: "l-tile", kind: "decision", text: "Tile sample B approved for the lobby", who: "Anil", source: "tile" },
  { id: "l-rest", kind: "question", text: "When will the rest of the cement arrive?", source: "rest" },
];

export const KIND_TITLE: Record<LineKind, string> = {
  summary: "Summary",
  action: "Action items",
  decision: "Decisions",
  question: "Open questions",
};

export const KINDS: LineKind[] = ["summary", "action", "decision", "question"];
