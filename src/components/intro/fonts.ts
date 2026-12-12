import { IM_Fell_English, IM_Fell_English_SC, Pinyon_Script } from "next/font/google";

/**
 * Intro-only typefaces (intro-design-spec §A.2). The CSS variables are applied
 * on `.intro-root` only, so the portfolio typography is untouched.
 */
export const imFell = IM_Fell_English({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-im-fell",
});

export const imFellSC = IM_Fell_English_SC({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-im-fell-sc",
  preload: false,
});

export const pinyon = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-pinyon",
  preload: false,
});

export const introFontVars = `${imFell.variable} ${imFellSC.variable} ${pinyon.variable}`;
