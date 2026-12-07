import type { Metadata } from "next";
import Link from "next/link";
import { RaydioWordmark } from "../../components/logo";
import { Footer } from "../../components/footer";
import { JoinInvite } from "../../components/join-invite";
import { PLAY_STORE_URL } from "../../lib/store";

type Props = {
  params: Promise<{ token: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token } = await params;
  const path = `/j/${token}`;

  return {
    title: "Join channel — Raydio",
    description:
      "You’ve been invited to a Raydio channel. Open the app to join and start talking instantly.",
    alternates: { canonical: `https://www.raydio.live${path}` },
    openGraph: {
      title: "Join channel — Raydio",
      description:
        "You’ve been invited to a Raydio channel. Open the app to join and start talking instantly.",
      url: `https://www.raydio.live${path}`,
      siteName: "Raydio",
      type: "website",
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "Raydio — Your team's radio. In your pocket.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Join channel — Raydio",
      description:
        "You’ve been invited to a Raydio channel. Open the app to join and start talking instantly.",
    },
    // Invite pages are personal; keep them out of search indexes.
    robots: { index: false, follow: false },
  };
}

export default async function JoinTokenPage({ params }: Props) {
  const { token } = await params;

  return (
    <div className="flex min-h-dvh w-full flex-col bg-background">
      <header className="border-b border-line bg-white/85 backdrop-blur-xl">
        <div className="container-page flex h-[4.5rem] items-center justify-between">
          <Link href="/" className="-m-2 flex items-center rounded-xl p-2" aria-label="Raydio home">
            <RaydioWordmark />
          </Link>
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary h-11 px-5 text-small">
            Get the app
          </a>
        </div>
      </header>

      {/* The hero's blue wash, so the invite reads as part of the same site. */}
      <main className="relative isolate flex-1 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-linear-to-b from-[#eaf2ff] via-[#f3f7ff] to-[#f8fbff]" />
          <div className="absolute left-1/2 top-[-14rem] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(19,131,249,0.2),transparent)]" />
        </div>
        <div className="container-page py-14 sm:py-24">
          <JoinInvite token={token} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
