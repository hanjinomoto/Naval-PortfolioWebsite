# Content review: items for the owner to confirm

Source: `NAVAL_Resume.pdf` (2 pages). Content module: `src/content/portfolio.ts`.
Nothing below has been invented. Where the CV is silent, the field is `null` or empty and is listed here.

## 1. Privacy flags (approve before publishing)

| Item | CV value | Status on site |
|---|---|---|
| Home address | KB Arizona, Padre Campa, Sampaloc, Manila | **Excluded.** Site shows city only: "Manila, Philippines". |
| Phone number | (+63) 976 223 7078 | **Excluded.** |
| Personal email | jertz.a.naval@gmail.com | Included as the primary public email. **Approve.** |
| University email | jertzavryll.naval.cics@ust.edu.ph | Included as the secondary email. **Approve**, or remove it if you'd rather not expose it to spam or keep using it after graduation. |
| Downloadable CV | `public/NAVAL_Resume.pdf` (unchanged copy) | **Important:** the PDF itself still shows the home address and phone number. Anyone who downloads it will see them. Choose one: (a) approve publishing it as is, (b) provide a redacted PDF, or (c) set `cv: null` to hide the download button. |
| Portrait | Taken from CV page 1 and saved as `public/images/portrait.jpg` (600×600 JPEG) | Approve its use on the public site. |

## 2. Missing information

- **LinkedIn URL:** not on the CV (it is listed only as a social media skill). `contact.linkedin = null`, so it stays hidden. `[ADD LINK]`
- **GitHub URL:** not on the CV. `contact.github = null`. `[ADD LINK]`
- **E-Recruit project:**
  - Technologies: the CV names none, so `technologies = []`. Do not assume a stack. List the stack if you want it shown.
  - Links: no demo, repository or paper link. `[ADD LINK]`
  - Screenshot: none. `image = null`. `[ADD SCREENSHOT]`
  - Team size or institution context: not stated. The CV says only "Academic Project Experience".
- **Achievements or certifications:** the CV has no separate section for these. The only honor is "With Honors" (Senior High School).
- **Hobbies:** the CV has no hobbies section. Dance and the performing arts appear under `interests` only because of the factual evidence from Salinggawi.

## 3. Ambiguities to confirm

1. **Production Assistant:** the CV lists the title only, with no organization, date or responsibilities. It appears last in the experience list with `organization: null` and `date: null`. Supply the details or remove it. `[CONFIRM]`
2. **Stage Manager, Araw ng Kagitingan, June 2026:** Araw ng Kagitingan is normally held on **April 9**. Confirm the month and year, and give the organizer or venue (the CV gives none). `[CONFIRM DATE]`
3. **"SECRETARIAT: Chamber of Secretaries" (OSA, UST, November 06, 2025):** this is listed under *Trainings/Seminars Attended*, but the wording suggests a role. Was it a training you attended, or did you serve on a secretariat? If it was a role, it may belong under Organizations or Experience. Currently `kind: "secretariat"`. `[CONFIRM]`
4. **Salinggawi bullet is truncated:** the CV reads "Processed the documents of the group such as Event Requirements, Scholarship Lineup, and". The site currently ends the sentence at "...event requirements and the scholarship lineup". Supply the missing item(s). `[CONFIRM]`
5. **Flourish seminar:** the CV gives no type, so it is classed as `kind: "seminar"` because it sits under "Trainings/Seminars". Confirm.
6. **Senior High School location:** none is given on the CV (the school name contains "Bagabag"), so the location field was left empty.
7. **Initials and short name:** `initials: "JN"` and `shortName: "Jertz Naval"` were chosen for the masthead. Confirm, or use "JAMN" or "JAN" instead.
8. **Experience order:** sorted most recent first: Araw ng Kagitingan (June 2026), Montalban Festival (April 2025), Work Immersion (March 2023), then Production Assistant (undated). The CV's own order differs.

## 4. Not on the CV, so not added

- **SmartFlow NLEX** (a traffic-management desktop dashboard and REST API). The owner works with this system, but it is **not on the CV** and has **not** been added to the site. If you want it listed, confirm your role, the dates, your contributions, the technologies you may name, and whether the client or organization name can be shown publicly.

## 5. Corrections and light rewording (original → site text)

### Typos or normalizations
| Original (CV) | Site | Reason |
|---|---|---|
| Google Suits | Google Suite | Typo. (Google's current product name is "Google Workspace". Say if you prefer that.) |
| X. Tiktok | X, TikTok (as two items) | Punctuation or casing typo |
| Linkedin | LinkedIn | Brand casing |
| NeonDb | NeonDB | Brand casing |
| Senior Highschool | Senior High School | Spelling |
| November 06, 2025 | November 6, 2025 | Date format |
| LGU Bagabag-Office of the Local Chief Executive | LGU Bagabag – Office of the Local Chief Executive | Spacing |
| PAPSAS name split over two lines ("...Practitioners / Of Student Affairs...") | "Philippine Association of Practitioners of Student Affairs and Services, Inc." | Line-break capitalization |
| Science, Technology, Engineering and Mathematics | ... (STEM) | Added the standard abbreviation |
| E- Recruit | E-Recruit | Stray space |

### Reworded bullets
| Original (CV) | Site |
|---|---|
| Cue Calling | Called cues |
| Received and Sent letters | Received and sent letters |
| Created Publication Material of Advisories/Announcements | Created publication materials for advisories and announcements |
| Committed to intensive daily training, enhancing dance skills while effectively balancing academic responsibilities. | Committed to intensive daily training to strengthen dance skills while balancing academic responsibilities |
| Performed in prestigious events such as CCP Pasinaya, and own concerts. | Performed at prestigious events such as CCP Pasinaya, as well as the troupe's own concerts |
| Collaborated with a team of 40 members, fostering strong rapport and ensuring good relationships for better teamwork | Collaborated with a team of 40 members, building strong rapport and good working relationships for better teamwork |
| Processed the documents of the group such as Event Requirements, Scholarship Lineup, and | Processed the group's documents, such as event requirements and the scholarship lineup *(truncated; see 3.4)* |
| Formulated test questions for the User Acceptance Testing | Formulated test questions for User Acceptance Testing |
| Validated and ensured that the system meets the system requirements | Validated that the system meets its requirements |
| Basic Knowledge in NeonDb and Supabase | Basic knowledge of NeonDB / Basic knowledge of Supabase (two items) |
| Oral and Written Communication in English, Filipino | Oral and written communication in English / ... in Filipino (two items) |

The **objective** is kept word for word.

### Editorial prose written from the CV (please review the tone)
- `headline`: "Information Systems student specializing in Business Analytics"
- `intro`: "An Information Systems student at the University of Santo Tomas specializing in Business Analytics, Secretary of the UST Salinggawi Dance Troupe, and a stage manager for live events."
- `about` (4 paragraphs): these summarize Education, E-Recruit QA, Salinggawi, the stage-manager roles and the Objective. They make no claims beyond the CV. Pronouns are avoided, and the text uses "Jertz" in the third person. Say if you prefer first person.
- `strengths`: taken from the skills list (teamwork and collaboration, organizational leadership, project management, oral and written communication).
- `interests`: business analytics and information systems (from the degree), plus dance and the performing arts (from Salinggawi).
- Portrait `alt` text describes the photo: "Portrait of Jertz Avryll M. Naval wearing a white collared shirt with red and blue trim".

## Update — resume revision of 2026-12-12

Diffed against the previous CV. Changes applied to `src/content/portfolio.ts`:

- **LinkedIn added** (`https://www.linkedin.com/in/jertz-naval-b73337394/`) — now shown in Contact. Resolves the earlier "no LinkedIn" item. GitHub still absent.
- **New project: SmartFlow NLEX** (Quality Assurance, A.Y. 2026–2027) — now the first/featured project. Bullets kept close to the CV. Replaces the earlier note that SmartFlow was "not on the CV".
  - Technologies: `k6` is from the CV; the other entries are the system's stack as described by the owner in chat (Next.js, React, TypeScript, Electron, Node.js/Express, PostgreSQL + PostGIS, Supabase Auth, Python ML). They describe the system, not the owner's personal skills — **confirm** you are happy to list them.
- **New project: Nevermore: Deadly Secrets** (Game Development, A.Y. 2026–2027). **Missing:** engine/language/tools, team size, links, screenshots.
- About paragraph 2 rewritten to mention all three projects.
- `public/NAVAL_Resume.pdf` replaced with the new CV (still shows home address and phone — owner decision still pending).

Unchanged in the new CV (still pending): Production Assistant details, Araw ng Kagitingan date (June 2026), truncated Salinggawi bullet, Secretariat entry type, interests. `k6` is not in the CV's Skills list, so it was not added to the Skills section.
