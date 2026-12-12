import type { Metadata, Viewport } from "next";
import { EB_Garamond, League_Gothic, UnifrakturMaguntia } from "next/font/google";
import { portfolio } from "@/content/portfolio";
import { PUBLICATION } from "@/components/site";
import { INTRO_SEEN_KEY } from "@/components/intro/introBus";
import "./globals.css";
import "@/components/intro/intro.css";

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

/**
 * Pre-paint intro gate: hides the portfolio before first paint when the opening
 * intro will show, so it never flashes. Skipped for deep links (#section) and
 * ?intro=0. A 5 s failsafe reveals the page if the app never hydrates.
 */
const INTRO_GATE_SCRIPT = `try{var q=new URLSearchParams(location.search).get("intro");if(sessionStorage.getItem("${INTRO_SEEN_KEY}")!=="1"&&!location.hash&&q!=="0"){var d=document.documentElement;d.classList.add("intro-pending");setTimeout(function(){if(!window.__introMounted)d.classList.remove("intro-pending")},5000)}}catch(e){}`;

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
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE_SCRIPT }} />
      </head>
      <body className="bg-parchment font-serif text-ink antialiased">{children}</body>
    </html>
  );
}
