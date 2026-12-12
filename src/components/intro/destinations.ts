/**
 * Map destinations (intro-design-spec §A.6). Presentation copy for the intro
 * only; every target is an existing portfolio section id.
 */
export type RoomShape =
  | { kind: "rect"; x: number; y: number; w: number; h: number }
  | { kind: "circle"; cx: number; cy: number; r: number };

export type Destination = {
  id: string;
  /** Button label (rendered in small caps). */
  label: string;
  room: string;
  annotation: string;
  target: string;
  shape: RoomShape;
  marker: { x: number; y: number };
};

export const DESTINATIONS: Destination[] = [
  {
    id: "hearth",
    label: "About Me",
    room: "The Hearth Room",
    annotation: "Where the story begins",
    target: "about",
    shape: { kind: "rect", x: 420, y: 240, w: 160, h: 120 },
    marker: { x: 500, y: 300 },
  },
  {
    id: "reading",
    label: "My Education",
    room: "The Reading Room",
    annotation: "Lessons learned, pages turned",
    target: "education",
    shape: { kind: "rect", x: 200, y: 120, w: 130, h: 100 },
    marker: { x: 265, y: 170 },
  },
  {
    id: "workshop",
    label: "My Skills",
    room: "The Workshop",
    annotation: "Tools sharpened by practice",
    target: "skills",
    shape: { kind: "rect", x: 230, y: 400, w: 120, h: 90 },
    marker: { x: 290, y: 445 },
  },
  {
    id: "stage",
    label: "My Experiences",
    room: "The Stage Door",
    annotation: "Where the cues are called",
    target: "experience",
    shape: { kind: "rect", x: 670, y: 120, w: 130, h: 100 },
    marker: { x: 735, y: 170 },
  },
  {
    id: "practice",
    label: "My Organizations",
    room: "The Practice Hall",
    annotation: "Forty members, one troupe",
    target: "organizations",
    shape: { kind: "rect", x: 650, y: 400, w: 140, h: 100 },
    marker: { x: 720, y: 450 },
  },
  {
    id: "tower",
    label: "My Projects",
    room: "The Drafting Tower",
    annotation: "Tested, built, improved",
    target: "projects",
    shape: { kind: "circle", cx: 890, cy: 300, r: 55 },
    marker: { x: 890, y: 300 },
  },
  {
    id: "seals",
    label: "My Achievements",
    room: "The Hall of Seals",
    annotation: "Small honours, kept with care",
    target: "achievements",
    shape: { kind: "rect", x: 440, y: 470, w: 120, h: 90 },
    marker: { x: 500, y: 515 },
  },
];

/** The keep: origin of the exit trail for "Enter My World". */
export const KEEP = { x: 500, y: 300 };
