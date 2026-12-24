import type { Metadata } from "next";
import { Footer } from "../../components/footer";
import { JoinInvite } from "../../components/join-invite";
import { PageHeader } from "../../components/page-header";
import { ButtonLink } from "../../components/ui/button";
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
          url: "/invite-image.png",
          width: 1200,
          height: 630,
          alt: "You’re invited to a Raydio channel.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Join channel — Raydio",
      description:
        "You’ve been invited to a Raydio channel. Open the app to join and start talking instantly.",
      images: ["/invite-image.png"],
    },
    // Invite pages are personal; keep them out of search indexes.
    robots: { index: false, follow: false },
  };
}

export default async function JoinTokenPage({ params }: Props) {
  const { token } = await params;

  return (
    <div className="flex min-h-dvh w-full flex-col bg-white">
      <PageHeader>
        <ButtonLink href={PLAY_STORE_URL} external size="sm">
          Get the app
        </ButtonLink>
      </PageHeader>

      <main className="field-tint flex-1">
        <div className="container-page py-10 sm:py-20">
          <JoinInvite token={token} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
