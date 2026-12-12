/**
 * House identity copy (intro-design-spec §B.3).
 *
 * CONFIRM WITH OWNER: everything in this file is presentation copy written for
 * the Hufflepuff theme. Each fact it mentions comes from `portfolio.ts`; the
 * values are phrased as aims the owner holds, not as achievements.
 */

export const houseNotes = {
  kicker: "House Notes",
  title: "A Heart of Dedication",
  deck: "On loyalty, patience and the long work of getting things right.",
  body: [
    "Much of the work in this record is the patient kind. As Secretary of the UST Salinggawi Dance Troupe, Jertz balances intensive daily training with academic responsibilities, works alongside a team of 40 members, and processes the group's documents. As Quality Assurance on SmartFlow NLEX and E-Recruit, the task is careful checking: writing User Acceptance Testing cases and confirming that each system meets its requirements. As a stage manager, it is calling cues and coordinating with the contestants.",
    "The values Jertz aims to carry through each of these roles are loyalty, dedication, patience, hard work, fairness, kindness, collaboration and humility. The CV's own objective names the destination: honest service, and continuing to grow professionally and personally.",
  ],
  valuesLabel: "Values held as aims",
  values: [
    "Loyalty",
    "Dedication",
    "Patience",
    "Hard Work",
    "Fairness",
    "Kindness",
    "Collaboration",
    "Humility",
  ],
} as const;

/** Words around the masthead house seal (decorative, aria-hidden). */
export const HOUSE_SEAL_MOTTO = "LOYAL · PATIENT · TRUE · DILIGENT ·";

/** Skills section deck. */
export const SKILLS_DECK =
  "Abilities developed through patience, practice and dedication, listed as they appear on the curriculum vitae. No ratings are given.";

/** Kicker shown above experience entries whose CV highlights mention coordination. */
export const COORDINATION_KICKER = "In Concert with Others · Coordination";

/** House ribbons above organisation features, keyed by organisation id. Each term is from the CV. */
export const ORGANIZATION_RIBBONS: Record<string, string> = {
  "ust-salinggawi": "Teamwork · 40 Members · Secretary",
};

/** Kicker above the contact address block. */
export const CONTACT_SEAL_KICKER = "Sealed in Gold";
