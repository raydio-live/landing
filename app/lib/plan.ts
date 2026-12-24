/**
 * The free plan, in one place. An owner can have up to this many different
 * people across all the channels they own. The owner is not counted, and a
 * person counts once however many of that owner's channels they are in.
 * Keep public/llms.txt in step by hand: it is a static file.
 */
export const FREE_PEOPLE_LIMIT = 20;

export const CONTACT_EMAIL = "hello@raydio.live";

/** One talk turn, in seconds. */
export const TALK_TURN_SECONDS = 45;

export const SITE_URL = "https://www.raydio.live";

/**
 * Are WhatsApp reports, Ask and PDF sharing in the app on Google Play, with
 * the server switched on (SITE_MEMORY=on for Ask)? While false, the page says
 * they are in early access and offers the email link. Turn it true on release
 * day, and update public/llms.txt with it.
 */
export const REPORTS_LIVE: boolean = false;

/** What the store button gives you today: only the radio, until reports ship. */
export const APP_LABEL = REPORTS_LIVE ? "Get the app" : "Get the radio app";

export const REPORTS_EARLY_ACCESS_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Early access to site reports",
)}`;

export const SITE_TITLE = "Raydio: daily site reports from your WhatsApp group";

export const SITE_DESCRIPTION = `Raydio reads your site's WhatsApp group and writes a daily report, with every line linked to the message it came from. Plus a push-to-talk radio for the crew, free for up to ${FREE_PEOPLE_LIMIT} people.${
  REPORTS_LIVE ? "" : " Reports are in early access."
}`;
