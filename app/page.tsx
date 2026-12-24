import { Ask } from "./components/ask";
import { Close } from "./components/close";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { HowItWorks } from "./components/how-it-works";
import { Plan } from "./components/plan";
import { Questions } from "./components/questions";
import { Radio } from "./components/radio";
import { Reports } from "./components/reports";
import { SharePdf } from "./components/share-pdf";
import { YourChat } from "./components/your-chat";

/*
 * One line runs through the whole page: in from the left as a site's chat,
 * into the report, over to the left edge, and down through every section to
 * the last stop. Each section is a flat field; the line changes colour with it.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Reports />
        <SharePdf />
        <Ask />
        <Radio />
        <YourChat />
        <Plan />
        <Questions />
        <Close />
      </main>
      <Footer />
    </>
  );
}
