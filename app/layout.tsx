import type { Metadata } from "next";
import { Anek_Devanagari, Anek_Latin, Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "./lib/plan";
import { MotionProvider } from "./components/ui/motion-provider";
import "./globals.css";

/* The page's own voice: a bilingual signage family from Ek Type, Mumbai. */
const anek = Anek_Latin({
  variable: "--font-anek",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

/* Hindi messages only, so it isn't preloaded. */
const anekHindi = Anek_Devanagari({
  variable: "--font-anek-hindi",
  subsets: ["devanagari"],
  preload: false,
  display: "swap",
});

/* Inter and Space Grotesk are the Android app's own faces, used only inside
   the app screens and the PDF so they read as the real thing. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  preload: false,
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Raydio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anek.variable} ${anekHindi.variable} ${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
      style={{ colorScheme: "light" }}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
