import { APP_LABEL, REPORTS_EARLY_ACCESS_HREF, REPORTS_LIVE } from "../lib/plan";
import { PLAY_STORE_URL } from "../lib/store";
import { HeroMap } from "./hero-map";
import { ButtonLink } from "./ui/button";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="container-page pb-5 pt-3 sm:pb-9 sm:pt-7 lg:pb-10 lg:pt-9">
        <h1 id="hero-title" className="text-display font-bold text-heading">
          Know what happened on site today.
        </h1>

        <div className="mt-4 grid gap-x-12 gap-y-5 sm:mt-5 sm:gap-y-6 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
          <p className="max-w-[36rem] text-pretty text-body text-foreground sm:text-lead">
            Raydio reads your site&rsquo;s WhatsApp group and writes the daily
            report. Every line links back to the message it came from.
          </p>
          <div>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3 lg:justify-end">
              {!REPORTS_LIVE && <ButtonLink href={REPORTS_EARLY_ACCESS_HREF}>Ask for early access</ButtonLink>}
              <ButtonLink href={PLAY_STORE_URL} external variant={REPORTS_LIVE ? "primary" : "secondary"}>
                {APP_LABEL}
              </ButtonLink>
              {REPORTS_LIVE && (
                <ButtonLink href="#how-it-works" variant="secondary">
                  See how it works
                </ButtonLink>
              )}
            </div>
            <p className="mt-2 text-caption text-muted sm:mt-3">
              {REPORTS_LIVE ? (
                "On Google Play for Android. The iPhone app is coming soon."
              ) : (
                <>
                  <span className="max-sm:hidden">Reports are in early access. </span>
                  The crew radio is on Google Play now.
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      <HeroMap />
    </section>
  );
}
