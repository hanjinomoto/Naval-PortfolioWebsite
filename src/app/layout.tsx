import type { Metadata, Viewport } from "next";
import { EB_Garamond, League_Gothic, UnifrakturMaguntia } from "next/font/google";
import { portfolio } from "@/content/portfolio";
import { PUBLICATION } from "@/components/site";
import "./globals.css";

const unifraktur = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-unifraktur",
  preload: false, // single use (masthead title)
});

const leagueGothic = League_Gothic({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-league-gothic",
  axes: ["wdth"],
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-eb-garamond",
});

const title = `${portfolio.person.fullName} | ${PUBLICATION.name}`;
const description = portfolio.person.intro;

export const metadata: Metadata = {
  // TODO: set to the deployed URL
  metadataBase: new URL("http://localhost:3000"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: PUBLICATION.name,
    images: portfolio.person.portrait
      ? [{ url: portfolio.person.portrait.src, width: 600, height: 600, alt: portfolio.person.portrait.alt }]
      : undefined,
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: portfolio.person.portrait ? [portfolio.person.portrait.src] : undefined,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#E8E2D5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${unifraktur.variable} ${leagueGothic.variable} ${ebGaramond.variable}`}
    >
      <body className="bg-parchment font-serif text-ink antialiased">{children}</body>
    </html>
  );
}
