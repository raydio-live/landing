---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Landing page (/)

- Mode: Persuade
- Audience: a construction project manager or site engineer who runs each site from a WhatsApp group; second, any crew lead who wants a walkie-talkie on phones.
- Job: understand in one screen that the site's WhatsApp chat becomes a daily report with every line traceable, then get the Android app (or ask for early access while reports are not in the store build).
- Proof: the mechanism itself (report line to source message), hide-a-line PDF, Ask with tickable totals, the real hold-to-talk screen. All people, sites and messages are made up and labelled as an example.
- Constraints: manual export, no live WhatsApp link; reports and Ask are for the site's owner only; no "verified" claim, no prices, no iPhone availability; photos and voice notes only for the newest 7 days. Status comes from REPORTS_LIVE in app/lib/plan.ts.
- User decisions: the current design may be cleared out altogether; the result must be clean and usable. The look was delegated in the request, so no decision page was shown.

## Direction contract

- THESIS: A site's day is a line with stops. Messages are the stops, the report is where the line arrives, and any report line can be followed back to its stop. Refuses the category default of a headline beside a floating phone on a blue wash.
- OWN-WORLD: Metro signage and strip maps. Flat fields of Raydio blue and navy with white, one 12px line that runs the length of the page, ringed white stops, plates with small radii, no shadows or gradients. Anek Latin and Anek Devanagari set bold and tight like bilingual station boards. App screens keep the app's own colours and faces.
- STORY: The visitor sees a messy chat arrive as a clean report, traces a line, learns the three steps, hides a line from the PDF, asks the chat a question, holds the talk button, reads what happens to the chat, and gets the app.
- FIRST VIEWPORT: Headline on one row across the full container (up to 84px), support copy under it at the left and both actions at the right. (Revised in the build: at 88px beside the copy the headline ran into it at 1440px and pushed the panel down.) Below, a full-bleed blue panel: the white line enters from the left screen edge, passes six message stops set above and below it, and ends in a white report sheet at the right. Primary action: Ask for early access while REPORTS_LIVE is false (the store build has only the radio), then Get the app.
- FORM: Metro line map, item 6 of the ordered list; seed:37f68b220d4baeba.
- FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
