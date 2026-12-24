import { APP_LABEL, CONTACT_EMAIL, REPORTS_EARLY_ACCESS_HREF, REPORTS_LIVE } from "../lib/plan";
import { PLAY_STORE_URL } from "../lib/store";
import { ButtonLink } from "./ui/button";

/** Where the line ends. */
export function Close() {
  return (
    <section id="download" className="field-blue">
      <div className="container-page">
        <div className="relative pb-20 pt-32 lg:py-32 lg:pl-24">
          <span aria-hidden="true" className="absolute left-2 top-0 h-12 w-3 bg-white lg:h-[9.5rem]" />
          <span
            aria-hidden="true"
            className="absolute left-[-0.875rem] top-10 size-14 rounded-full border-[12px] border-white bg-primary lg:top-[9.25rem]"
          />
          <h2 className="max-w-[16ch] text-balance text-display font-bold">Know every site. Reach every crew.</h2>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {!REPORTS_LIVE && (
              <ButtonLink href={REPORTS_EARLY_ACCESS_HREF} variant="light">
                Ask for early access
              </ButtonLink>
            )}
            <ButtonLink href={PLAY_STORE_URL} external variant={REPORTS_LIVE ? "light" : "navy"}>
              {APP_LABEL}
            </ButtonLink>
          </div>
          <p className="mt-4 max-w-[34rem] text-pretty text-body">
            {REPORTS_LIVE ? (
              "On Google Play for Android. The iPhone app is coming soon."
            ) : (
              <>
                For reports, email{" "}
                <a href={REPORTS_EARLY_ACCESS_HREF} className="link">
                  {CONTACT_EMAIL}
                </a>{" "}
                about your sites and we&rsquo;ll get back to you. The radio is on Google Play for Android.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
