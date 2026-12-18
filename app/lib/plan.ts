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
 * WhatsApp reports (daily and weekly reports from a site's WhatsApp export)
 * are not built yet. Every mention on the page carries this label; change it
 * here at launch, and drop the early-access mailto for a store link.
 */
export const REPORTS_STATUS = "Early access";

export const REPORTS_EARLY_ACCESS_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "WhatsApp reports early access",
)}`;

export const SITE_TITLE = "Raydio — Team communication for crews";

export const SITE_DESCRIPTION = `Raydio is team communication for crews on the job. Hold to talk on a private channel and be heard instantly, free for up to ${FREE_PEOPLE_LIMIT} people. Daily and weekly reports from your site's WhatsApp group are in early access.`;
