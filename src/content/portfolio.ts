/**
 * Portfolio content for Jertz Avryll M. Naval.
 *
 * Source of truth: NAVAL_Resume.pdf (2 pages). Every fact below traces to the CV.
 * Items that need the owner's confirmation are listed in docs/content-review.md
 * and, where relevant, carried in `needsConfirmation` fields.
 *
 * Privacy: the home address and phone number on the CV are intentionally NOT
 * included here. Null links (LinkedIn, GitHub) are hidden by components.
 */

export type Link = { label: string; href: string };

export type Education = {
  id: string;
  degree: string;
  specialization?: string;
  level?: string;
  school: string;
  unit?: string;
  location?: string;
  start: string;
  end: string;
  honors?: string;
  notes?: string[];
};

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Experience = {
  id: string;
  role: string;
  organization: string | null;
  location?: string;
  date: string | null;
  highlights: string[];
  category: "work" | "event" | "immersion";
  /** Photographs from this engagement, shown in the Experience slideshow. */
  photos?: Photo[];
  /** Short name for the slideshow's "jump to" buttons. */
  photosLabel?: string;
  needsConfirmation?: string;
};

export type Organization = {
  id: string;
  name: string;
  institution: string;
  role: string;
  period: string;
  highlights: string[];
  needsConfirmation?: string;
};

export type Project = {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  client?: string;
  role: string;
  period: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  links: Link[];
  image: string | null;
  /** Optional demo video (served from /public). Shown instead of the image when present. */
  video?: string | null;
};

export type Training = {
  id: string;
  title: string;
  organizer: string;
  institution?: string;
  date: string;
  kind:
    "forum" | "seminar" | "symposium" | "secretariat" | "workshop" | "training";
  needsConfirmation?: string;
};

export type SkillGroup = { id: string; title: string; items: string[] };

export type Portfolio = {
  person: {
    fullName: string;
    shortName: string;
    initials: string;
    headline: string;
    status: string;
    location: string;
    portrait: { src: string; alt: string } | null;
    objective: string;
    intro: string;
    about: string[];
    interests: string[];
    strengths: string[];
  };
  contact: {
    emails: { label: string; address: string }[];
    linkedin: string | null;
    github: string | null;
  };
  cv: { href: string; fileName: string } | null;
  education: Education[];
  experience: Experience[];
  organizations: Organization[];
  projects: Project[];
  trainings: Training[];
  skills: SkillGroup[];
};

export const portfolio: Portfolio = {
  person: {
    fullName: "Jertz Avryll M. Naval",
    shortName: "Jertz Naval",
    initials: "JN",
    headline: "Information Systems student specializing in Business Analytics",
    status:
      "BS Information Systems (Business Analytics) student at the University of Santo Tomas, August 2023 to present",
    location: "Manila, Philippines",
    portrait: {
      src: "/images/portrait.jpg",
      alt: "Portrait of Jertz Avryll M. Naval wearing a white collared shirt with red and blue trim",
    },
    objective:
      "To be able to apply my skills, knowledge, and teamwork abilities in a dynamic organization that aligns with my values and commitment to honest service. I aim to contribute to the company's success while continuously improving professionally and personally.",
    intro:
      "An Information Systems student at the University of Santo Tomas specializing in Business Analytics, Secretary of the UST Salinggawi Dance Troupe, and a stage manager for live events.",
    about: [
      "Jertz Avryll M. Naval has been studying for a Bachelor of Science in Information Systems, specializing in Business Analytics, at the College of Information and Computing Sciences of the University of Santo Tomas since August 2023. Before university, Jertz completed the Science, Technology, Engineering and Mathematics strand at Saint Jerome's Academy of Bagabag Inc., graduating with honors.",
      "On the academic side, Jertz is Quality Assurance for SmartFlow NLEX, a decision-intelligence system for traffic and incident management on the North Luzon Expressway, writing its User Acceptance Testing cases and running load and stress tests with k6. In the same academic year Jertz worked on game development for Nevermore: Deadly Secrets, a 3D interactive mystery game with real-time analytics. Earlier, Jertz served as Quality Assurance for E-Recruit, a web-based employee and recruitment management system for 6R Diamond International Cargo Logistics Inc.",
      "Beyond the classroom, Jertz is Secretary of the UST Salinggawi Dance Troupe, balancing intensive daily training with academics and with the group's paperwork, and has performed at events such as CCP Pasinaya. Jertz has also worked as a stage manager, calling cues and coordinating with contestants at the Montalban Festival 2025 Street Dance Competition and at Araw ng Kagitingan.",
      "Jertz hopes to bring these skills and teamwork to an organization that values honest service, contributing to its success while continuing to grow professionally and personally.",
    ],
    // Not stated on the CV. Add the owner's own interests here; the list is hidden while empty.
    interests: [],
    strengths: [
      "Teamwork and collaboration",
      "Organizational leadership",
      "Project management",
      "Oral and written communication",
    ],
  },

  contact: {
    emails: [
      { label: "Personal", address: "jertz.a.naval@gmail.com" },
      { label: "University", address: "jertzavryll.naval.cics@ust.edu.ph" },
    ],
    linkedin: "https://www.linkedin.com/in/jertz-naval-b73337394/",
    github: null, // [ADD LINK] not on the CV
  },

  // NOTE: the PDF itself contains the home address and phone number. See docs/content-review.md.
  cv: { href: "/NAVAL_Resume.pdf", fileName: "NAVAL_Resume.pdf" },

  education: [
    {
      id: "ust-bsis",
      degree: "Bachelor of Science in Information Systems",
      specialization: "Business Analytics",
      level: "Tertiary",
      school: "University of Santo Tomas",
      unit: "College of Information and Computing Sciences",
      location: "España, Manila, Philippines",
      start: "August 2023",
      end: "Present",
    },
    {
      id: "sja-shs-stem",
      degree: "Science, Technology, Engineering and Mathematics (STEM)",
      level: "Senior High School",
      school: "Saint Jerome's Academy of Bagabag Inc.",
      start: "August 2021",
      end: "June 2023",
      honors: "With Honors",
    },
  ],

  experience: [
    {
      id: "stage-manager-araw-ng-kagitingan",
      role: "Stage Manager",
      organization: "Araw ng Kagitingan",
      date: "June 2026",
      highlights: ["Called cues", "Coordinated with the contestants"],
      category: "event",
      photosLabel: "Araw ng Kagitingan",
      photos: [
        {
          src: "/images/ArawngKagitingan2026/ANK1.jpg",
          width: 1440,
          height: 2560,
          alt: "The event stage roof under a clear sky, with a Kalayaan 2026 banner",
        },
        {
          src: "/images/ArawngKagitingan2026/ANK2.png",
          width: 401,
          height: 564,
          alt: "Confetti bursting over the performers gathered on the open parade ground",
        },
        {
          src: "/images/ArawngKagitingan2026/ANK3.jpg",
          width: 1439,
          height: 2560,
          alt: "Jertz and a colleague in a selfie, both wearing production passes",
        },
        {
          src: "/images/ArawngKagitingan2026/ANK4.png",
          width: 403,
          height: 650,
          alt: "Performers lined up across the parade ground, with an inset selfie of Jertz wearing a headset",
        },
        {
          src: "/images/ArawngKagitingan2026/ANK5.png",
          width: 406,
          height: 608,
          alt: "Jertz wearing a headset and glasses beside a performer's fan",
        },
      ],
      needsConfirmation:
        "Araw ng Kagitingan is normally April 9; confirm the June 2026 date and the organizer/venue.",
    },
    {
      id: "stage-manager-montalban-festival-2025",
      role: "Stage Manager",
      organization: "Montalban Festival 2025: Street Dance Competition",
      date: "April 2025",
      highlights: ["Called cues", "Coordinated with the contestants"],
      category: "event",
      photosLabel: "Montalban Festival 2025",
      photos: [
        {
          src: "/images/Montalban2025/Montalban20251.png",
          width: 841,
          height: 819,
          alt: "Jertz standing on stage beneath the Montalban Festival 2025 backdrop",
        },
      ],
    },
    {
      id: "work-immersion-lgu-bagabag",
      role: "Work Immersion",
      organization: "LGU Bagabag – Office of the Local Chief Executive",
      location: "Bagabag, Nueva Vizcaya",
      date: "March 20, 2023 – March 31, 2023",
      highlights: [
        "Received and sent letters",
        "Created publication materials for advisories and announcements",
      ],
      category: "immersion",
      photosLabel: "Work Immersion",
      photos: [
        {
          src: "/images/WorkImmersion/WI1.jpg",
          width: 1280,
          height: 960,
          alt: "Jertz sorting documents at an office desk",
        },
        {
          src: "/images/WorkImmersion/WI2.jpg",
          width: 1280,
          height: 960,
          alt: "Jertz filling in paperwork at a desk in the office",
        },
        {
          src: "/images/WorkImmersion/WI3.jpg",
          width: 960,
          height: 1280,
          alt: "Jertz seated at the desk of the Office of the Local Chief Executive, with an official across the desk",
        },
        {
          src: "/images/WorkImmersion/WI4.jpg",
          width: 1280,
          height: 960,
          alt: "Jertz, wearing a face mask, reviewing documents at a workstation",
        },
        {
          src: "/images/WorkImmersion/WI5.jpg",
          width: 960,
          height: 1280,
          alt: "Jertz typing at a computer workstation in the office",
        },
        {
          src: "/images/WorkImmersion/WI6.jpg",
          width: 1280,
          height: 960,
          alt: "Jertz reviewing papers at an office desk",
        },
        {
          src: "/images/WorkImmersion/WI7.jpg",
          width: 1160,
          height: 801,
          alt: "Jertz with an official and two other students in matching uniforms, in the official's office",
        },
        {
          src: "/images/WorkImmersion/W8.jpg",
          width: 1280,
          height: 960,
          alt: "Jertz with a large group posing together outside the building's arched entrance",
        },
      ],
    },
    {
      id: "production-assistant",
      role: "Production Assistant",
      organization: null,
      date: null,
      highlights: [],
      category: "work",
      needsConfirmation:
        "The CV lists only the title. Add organization, date and responsibilities, or remove this entry.",
    },
  ],

  organizations: [
    {
      id: "ust-salinggawi",
      name: "UST Salinggawi Dance Troupe",
      institution: "University of Santo Tomas",
      role: "Secretary",
      period: "2023 – Present",
      highlights: [
        "Committed to intensive daily training to strengthen dance skills while balancing academic responsibilities",
        "Performed at prestigious events such as CCP Pasinaya, as well as the troupe's own concerts",
        "Collaborated with a team of 40 members, building strong rapport and good working relationships for better teamwork",
        "Processed the group's documents, such as event requirements and the scholarship lineup",
      ],
      needsConfirmation:
        'The last bullet is cut off on the CV ("...Event Requirements, Scholarship Lineup, and"). Supply the missing item(s).',
    },
  ],

  projects: [
    {
      id: "smartflow-nlex",
      category: "Academic Project", // CV heading: "Academic Project Experience"
      title: "SmartFlow NLEX",
      subtitle:
        "A Decision-Intelligence System for Traffic and Incident Management on the North Luzon Expressway",
      role: "Quality Assurance",
      period: "A.Y. 2026–2027",
      summary:
        "Jertz serves as Quality Assurance on SmartFlow NLEX, testing the system end to end: writing the User Acceptance Testing cases, load- and stress-testing the dashboard and API, and checking the forecasts, recommendations and simulation sandbox against the requirements.",
      contributions: [
        "Wrote the User Acceptance Testing (UAT) test cases and set up a test account for each operator role",
        "Ran load and stress tests on the dashboard and API with k6",
        "Checked the forecasts, recommendations and simulation sandbox against the system requirements and the objectives",
      ],
      // k6 is from the CV; the rest is the system's stack as described by the owner (not Jertz's personal skills).
      technologies: [
        "k6",
        "Next.js",
        "React",
        "TypeScript",
        "Electron",
        "Node.js / Express",
        "PostgreSQL + PostGIS",
        "Supabase Auth",
        "Python (machine learning)",
      ],
      links: [], // [ADD LINK] if a demo or repository can be shared
      image: null,
      video: "/SmartFlowNLEX.mp4",
    },
    {
      id: "nevermore-deadly-secrets",
      category: "Academic Project",
      title: "Nevermore: Deadly Secrets",
      subtitle: "A 3D Interactive Mystery Game with Real-Time Analytics",
      role: "Game Development",
      period: "A.Y. 2026–2027",
      summary:
        "Jertz worked on the development of Nevermore: Deadly Secrets, a 3D mystery game that brings descriptive, diagnostic, predictive and prescriptive analytics into play through character selection, clue investigation and real-time gameplay tracking.",
      contributions: [
        "Developed a 3D mystery game integrating descriptive, diagnostic, predictive and prescriptive analytics",
        "Designed interactive gameplay features, including character selection, clue investigation and decision-making mechanics",
        "Integrated real-time gameplay tracking and analytics to support player decisions and improve the gaming experience",
        "Collaborated in developing, testing and improving game functionality and user experience",
      ],
      technologies: [], // CV names none (game engine, language). See content-review.md
      links: [], // [ADD LINK]
      image: null,
      video: "/NevermoreAcademy.mp4",
    },
    {
      id: "e-recruit",
      category: "Academic Project", // CV heading: "Academic Project Experience"
      title: "E-Recruit",
      subtitle: "A Web-Based Employee & Recruitment Management System",
      client: "6R Diamond International Cargo Logistics Inc.",
      role: "Quality Assurance",
      period: "A.Y. 2025–2026",
      summary:
        "An academic project: a web-based employee and recruitment management system built for 6R Diamond International Cargo Logistics Inc., where Jertz served as Quality Assurance.",
      contributions: [
        "Formulated test questions for User Acceptance Testing",
        "Validated that the system meets its requirements",
        "Proofread the documentation paper",
      ],
      technologies: [], // CV names none. See content-review.md
      links: [], // [ADD LINK] if a demo or repository can be shared
      image: null, // [ADD SCREENSHOT]
    },
  ],

  trainings: [
    {
      id: "17th-interactive-youth-forum",
      title: "17th Interactive Youth Forum",
      organizer:
        "Philippine Association of Practitioners of Student Affairs and Services, Inc.",
      date: "February 25–27, 2026",
      kind: "forum",
    },
    {
      id: "secretariat-chamber-of-secretaries",
      title: "SECRETARIAT: Chamber of Secretaries",
      organizer: "Office for Student Affairs",
      institution: "University of Santo Tomas",
      date: "November 6, 2025",
      kind: "secretariat",
      needsConfirmation:
        "Listed under Trainings/Seminars. Confirm whether this was a training attended or a secretariat role held.",
    },
    {
      id: "thomasian-global-summit-2024",
      title: "The Thomasian Global Summit 2024: Symposium",
      organizer: "Office for Student Affairs",
      institution: "University of Santo Tomas",
      date: "May 10, 2024",
      kind: "symposium",
    },
    {
      id: "flourish-intentional-life",
      title: "Flourish: Creating and Living an Intentional Life",
      organizer: "Counseling and Career Center",
      institution: "University of Santo Tomas",
      date: "October 24, 2023",
      kind: "seminar",
    },
  ],

  skills: [
    {
      id: "tools-software",
      title: "Tools & Software",
      items: [
        "Microsoft Office",
        "Microsoft Teams",
        "Google Suite",
        "Adobe Acrobat",
      ],
    },
    {
      id: "technical",
      title: "Technical",
      items: [
        "Front-end programming",
        "Basic knowledge of NeonDB",
        "Basic knowledge of Supabase",
      ],
    },
    {
      id: "professional",
      title: "Professional",
      items: [
        "Project management",
        "Organizational leadership",
        "Teamwork and collaboration",
      ],
    },
    {
      id: "communication-languages",
      title: "Communication & Languages",
      items: [
        "Oral and written communication in English",
        "Oral and written communication in Filipino",
      ],
    },
    {
      id: "social-media",
      title: "Social Media",
      items: ["Facebook", "LinkedIn", "Instagram", "X", "TikTok"],
    },
  ],
};
