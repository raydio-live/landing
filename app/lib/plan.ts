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

export const SITE_DESCRIPTION = `Raydio is a realtime push-to-talk app. Create a channel, invite your crew, hold to talk, and be heard instantly. Free for up to ${FREE_PEOPLE_LIMIT} people.`;
