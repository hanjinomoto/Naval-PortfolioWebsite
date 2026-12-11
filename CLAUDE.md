# CLAUDE.md --- Harry Potter-Inspired Personal Portfolio

## 1. Project Overview

Build and maintain a complete personal portfolio website inspired by the
visual language of a vintage wizarding newspaper and the Harry Potter
universe.

The website is a professional digital CV. It should present the owner's
personal profile, education, skills, experience, organizational
involvement, projects, achievements, certifications, and contact
information.

The target experience is an elegant, immersive editorial publication:
magical in presentation, professional in content, and easy to navigate.

**Primary design reference:** the user-provided image showing a
parchment-colored, two-column Harry Potter newspaper-style website.
Treat that image as the main visual benchmark throughout design and
implementation.

**Primary content source:** the user's attached resume/CV. Treat it as
the source of truth for personal and professional facts.

## 2. Non-Negotiable Working Rules

1.  Inspect the existing repository before changing it. Identify its
    framework, scripts, dependencies, architecture, and current
    functionality.
2.  Preserve working project structure and functionality where
    practical. Do not replace the stack or rewrite the project without a
    clear technical reason.
3.  Do not stop after producing a homepage mockup. Implement the
    complete portfolio experience.
4.  Do not invent personal details, dates, employers, roles,
    responsibilities, skills, awards, certifications, links, or
    achievements.
5.  When CV information is missing, use clearly labeled editable
    placeholders and report them to the user.
6.  Keep content professional, accurate, concise, and faithful to the
    CV's meaning.
7.  Do not claim a feature works until it has been implemented and
    tested.
8.  Use the available Claude Code subagent/Agent tools for delegated
    work. Do not merely simulate agents in a written plan.
9.  The main Claude Code session is the project orchestrator and remains
    responsible for integration, code quality, and final verification.
10. Before finishing, run the available checks and fix issues introduced
    by the work.

## 3. Design Direction

### 3.1 Overall visual identity

Create the visual feeling of an old wizarding newspaper, vintage
editorial magazine, or carefully preserved magical publication.

The design should include: - Parchment, aged-paper, and warm beige
surfaces. - Black, charcoal, and dark-brown typography. - Elegant serif
typography for article headings and body copy. - Tall, condensed display
typography for large headlines. - Fine rules, thin borders, framed
images, decorative dividers, and newspaper captions. - Asymmetrical
editorial grids and newspaper-like content blocks. - Restrained magical
details inspired by the wizarding world. - Black-and-white or muted
photographs where suitable. - Intentional whitespace and a clear
hierarchy.

Suggested starting palette: - Parchment: `#E8E2D5` - Aged paper:
`#D8D0C0` - Charcoal: `#171717` - Dark brown: `#40382E` - Muted gold:
`#A58B54` - Off-white: `#F5F1E8`

Treat these as starting tokens, not rigid limits. Check contrast and
readability.

### 3.2 Avoid

-   Generic SaaS or corporate portfolio templates.
-   Bright, saturated colors.
-   Excessive gradients or glassmorphism.
-   Childish or overly literal Harry Potter decorations.
-   Unnecessary animation and visual clutter.
-   Repeated cards that make the site look like a dashboard.
-   Skill percentages or progress bars that have no factual basis.
-   Dense text without hierarchy or breathing room.

### 3.3 Reference fidelity

Do not merely apply Harry Potter colors and icons to a generic template.
Recreate the reference's editorial language: - Prominent newspaper
masthead. - Large feature headline and lead image. - Multi-column
article arrangements on desktop. - Small article labels and captions. -
Framed image compositions. - Decorative ribbons or seals used
sparingly. - Thin separators and structured content blocks.

Use the same visual system across every section so the site feels like
one publication.

## 4. Information Architecture

Build a complete, continuous portfolio page unless the existing project
architecture gives a strong reason to use multiple routes. The
navigation should link to these sections:

### 4.1 Masthead and navigation

-   A custom publication title, such as "The Wizarding Portfolio" or
    "The Personal Chronicle".
-   Small emblem or crest.
-   Publication date or an appropriate portfolio label.
-   Short tagline.
-   Navigation links: Front Page, About Me, Education, Skills,
    Experience, Organizations, Projects, Achievements, Contact.

Keep navigation accessible and usable without breaking the editorial
aesthetic.

### 4.2 Front page / feature story

-   A strong headline introducing the portfolio owner.
-   A professional introduction.
-   Prominent portrait or profile image if supplied.
-   Featured article or highlight.
-   "Read My Story" navigation action.
-   Download CV action, only when the actual CV file is available.

### 4.3 About me

Present the owner's background as an editorial feature. Include
available information about: - Full name. - Current academic or
professional status. - Personal introduction. - Academic and
professional interests. - Career aspirations. - Strengths. - Interests
and hobbies, if included in the source material.

### 4.4 Education

Include available: - Institution. - Degree or program. - Dates or
academic year. - Relevant coursework. - Academic accomplishments. -
Relevant academic experiences.

Use an academic-record or institutional editorial treatment without
pretending it is an official transcript.

### 4.5 Skills

Group evidenced skills into relevant categories, such as: - Technical
skills. - Business and analytical skills. - Professional skills. -
Personal strengths. - Tools and technologies.

Do not invent proficiency levels or numerical percentages. If
proficiency is not stated, list the skill without a rating.

### 4.6 Experience

Include available employment, internships, volunteer work, and other
relevant experiences. Each entry may include: - Organization or
company. - Position. - Duration. - Responsibilities. - Contributions. -
Accomplishments.

Use an editorial timeline or article layout where appropriate.

### 4.7 Organizations and leadership

Showcase extracurricular involvement, student organizations, leadership
roles, and volunteer experiences. Include organization, role, dates,
responsibilities, contributions, and achievements only when supported by
the CV or user-provided content.

### 4.8 Projects

For each project, include available: - Title. - Description. -
Technologies. - Owner's role and contributions. - Key features. -
Screenshot or image. - GitHub or live-demo link.

Make project entries discoverable and provide a detail view or expanded
description when useful. Never invent project links.

### 4.9 Achievements and certifications

Include awards, certifications, academic recognitions, competitions,
training, and seminars when present in the source material. Use a clean
editorial collection of clippings, labels, or recognition blocks.

### 4.10 Contact / owl post

Include only verified contact details and links: - Email. - LinkedIn. -
GitHub. - Other professional profiles.

A contact form may be included only if a real submission mechanism is
configured. If no backend or form service exists, clearly explain that
the form is a front-end demonstration or provide a functional mailto
alternative. Validate user input and never expose secrets or API keys in
client-side code.

## 5. Content and CV Handling

1.  Locate and inspect the user's attached CV/resume before writing
    personal content.
2.  Extract all relevant information: personal details, education,
    skills, work and internship experience, organizations, leadership,
    projects, awards, certifications, training, seminars, contact
    details, and accomplishments.
3.  Preserve names, titles, dates, and factual details accurately.
4.  You may improve grammar and phrasing, but do not change the meaning
    or inflate achievements.
5.  Do not infer that a tool or technology was used unless the CV or
    user confirms it.
6.  Do not expose sensitive personal information that is unnecessary for
    a public portfolio. Flag potentially private details for the user to
    approve before publishing.
7.  Store portfolio content separately from layout code where practical,
    using a structured data file or clearly organized content modules.
8.  Keep placeholders obvious, for example: `[ADD LINK]` or
    `[CONFIRM DATE]`.
9.  Maintain a short list of missing or unverified information for the
    final handoff.

## 6. Responsive Design and Accessibility

Support desktop, laptop, tablet, and mobile.

Desktop: - Preserve the reference's multi-column newspaper layout. - Use
a deliberate editorial grid with consistent gutters and margins.

Tablet: - Reduce the number of columns without compressing text. - Keep
navigation and image proportions usable.

Mobile: - Reflow to a readable single-column layout. - Keep the masthead
and navigation compact. - Prevent horizontal overflow. - Maintain
comfortable text size, spacing, and touch targets.

Accessibility requirements: - Use semantic HTML landmarks and heading
hierarchy. - Provide meaningful alt text for informative images. -
Ensure keyboard navigation and visible focus states. - Label form fields
and provide useful validation messages. - Maintain sufficient color
contrast. - Respect reduced-motion preferences. - Do not communicate
important information through color alone.

## 7. Interactions and Motion

Implement only interactions that improve usability: - Smooth section
navigation, while respecting reduced-motion preferences. - Subtle hover
and focus states for article links and project entries. - Restrained
entrance transitions. - Interactive project details where useful. -
Working CV download when a real file is supplied. - Functional external
links. - Contact form validation and submission only when a real
endpoint is configured.

Optional magical details may include a subtle floating letter, quill, or
owl-post motif. Keep them lightweight and avoid distracting loops or
excessive motion.

## 8. Technical Standards

-   Follow the framework and conventions already present in the
    repository.
-   Use reusable, appropriately scoped components.
-   Keep content data separate from presentation when practical.
-   Use semantic markup and maintainable styling.
-   Optimize image sizes and loading behavior.
-   Avoid unnecessary dependencies.
-   Keep secrets and private credentials out of source control and
    browser code.
-   Add descriptive page title, meta description, and social preview
    metadata.
-   Ensure buttons and links have real, clear actions.
-   Handle missing images and optional content gracefully.
-   Keep code readable and avoid unnecessary abstraction.

Do not assume a particular framework until the repository has been
inspected. If the repository is empty, choose a suitable modern frontend
stack and explain the choice briefly.

## 9. Multi-Agent Development Workflow

Use Claude Code's actual subagent/Agent capabilities. Do not simply
write that agents were used. The main session acts as lead developer and
orchestrator.

Create reusable project-level agent definitions in `.claude/agents/`
where supported. Each agent definition should have a clear name,
description, responsibilities, boundaries, and expected deliverables.

Required specialist roles:

### Agent 1 --- UI/UX Designer

Suggested file: `.claude/agents/ui-ux-designer.md`

Responsibilities: - Analyze the provided newspaper design reference. -
Define design tokens, typography, spacing, grid, and component
patterns. - Recommend the layout for each portfolio section. - Check
consistency with the editorial and wizarding publication aesthetic.

Deliverable: concise design specification and component/layout guidance.

### Agent 2 --- CV and Content Specialist

Suggested file: `.claude/agents/cv-content-specialist.md`

Responsibilities: - Inspect the attached CV. - Extract and structure all
relevant facts. - Rewrite descriptions professionally without changing
meaning. - Identify missing, ambiguous, or potentially private
details. - Avoid fabrication.

Deliverable: structured portfolio content and a list of items requiring
confirmation.

### Agent 3 --- Frontend Developer

Suggested file: `.claude/agents/frontend-developer.md`

Responsibilities: - Implement the approved layout and components. -
Integrate structured portfolio content. - Build navigation and
interactions. - Follow existing project conventions. - Keep
implementation maintainable and responsive.

Deliverable: implemented frontend changes and a summary of files
changed.

### Agent 4 --- Responsive Design and Accessibility Reviewer

Suggested file: `.claude/agents/responsive-accessibility-reviewer.md`

Responsibilities: - Review desktop, tablet, and mobile behavior. - Find
overflow, cramped layouts, inconsistent spacing, and unreadable
typography. - Check semantic structure, keyboard navigation, focus
states, alt text, contrast, and reduced motion. - Recommend and, when
assigned, implement scoped fixes.

Deliverable: findings with severity, file references, and recommended
fixes.

### Agent 5 --- QA and Code Reviewer

Suggested file: `.claude/agents/qa-code-reviewer.md`

Responsibilities: - Review the implementation and code quality. - Test
navigation, buttons, links, forms, and interactive elements. - Run
relevant project checks and tests. - Check console/build errors where
browser tooling is available. - Review image loading, performance, and
basic security concerns. - Verify the final site against the project
requirements.

Deliverable: QA report with reproducible issues, fixes, and outstanding
risks.

### Agent orchestration rules

1.  Inspect available tools and Claude Code capabilities before
    attempting to spawn agents.
2.  Launch independent analysis tasks in parallel when practical,
    especially design-reference analysis and CV extraction.
3.  Give each agent a narrow scope, clear context, and concrete
    deliverable.
4.  Establish file ownership before parallel implementation. Avoid
    having multiple agents edit the same files simultaneously.
5.  Prefer parallel work for independent tasks; serialize tasks with
    dependencies.
6.  The main agent must review agent findings and resolve conflicting
    recommendations.
7.  Do not blindly trust agent completion claims. Inspect changed files
    and run checks.
8.  If Agent Teams are available and explicitly enabled, they may be
    used where direct agent-to-agent coordination provides value.
    Otherwise, use ordinary Claude Code subagents. Do not assume Agent
    Teams are enabled.
9.  Keep all agents aligned with this file and the supplied visual
    reference.
10. The main agent remains accountable for integration, testing, and the
    final result.

## 10. Required Project Workflow

### Phase 1 --- Reconnaissance

-   Inspect the repository, package scripts, framework, dependencies,
    and existing features.
-   Locate the supplied CV and design reference.
-   Identify available assets and any existing design system.
-   Do not overwrite or remove existing work without a reason.

### Phase 2 --- Parallel discovery

-   Ask the UI/UX Designer to analyze the reference and prepare a design
    specification.
-   Ask the CV and Content Specialist to extract the CV into structured
    content.
-   Run these independent analysis tasks in parallel when possible.

### Phase 3 --- Planning

The main agent consolidates the findings and defines: - Information
architecture. - Design tokens. - Component hierarchy. - Content model. -
File ownership. - Implementation order.

Record the plan in a concise project task list or implementation note.

### Phase 4 --- Implementation

-   Implement the complete portfolio, not just the front page.
-   Use the design specification and verified content.
-   Delegate scoped tasks to the frontend agent and other specialists.
-   Integrate changes carefully and resolve file conflicts.

### Phase 5 --- Review

-   Ask the responsive/accessibility reviewer to inspect the completed
    layouts.
-   Ask the QA/code reviewer to test the site and inspect the
    implementation.
-   Prioritize and fix critical and high-severity issues before
    completion.

### Phase 6 --- Final verification and handoff

-   Run the project's available lint, type-check, test, and build
    commands.
-   Start the app and inspect it in a browser if browser tooling is
    available.
-   Test all navigation, buttons, links, downloads, and form behavior.
-   Check responsive layouts and obvious visual regressions.
-   Report what was completed, what was tested, and what still needs the
    user's information or approval.

## 11. Completion Checklist

The project is not complete until the following have been addressed:

-   [ ] Existing project inspected and preserved appropriately.
-   [ ] Design reference analyzed and reflected in the visual system.
-   [ ] CV inspected and content accurately extracted.
-   [ ] No fabricated personal or professional information.
-   [ ] Masthead and navigation implemented.
-   [ ] Front-page feature implemented.
-   [ ] About section implemented.
-   [ ] Education section implemented.
-   [ ] Skills section implemented.
-   [ ] Experience section implemented where source information exists.
-   [ ] Organizations and leadership section implemented where source
    information exists.
-   [ ] Projects section implemented where source information exists.
-   [ ] Achievements and certifications section implemented where source
    information exists.
-   [ ] Contact section implemented with verified details.
-   [ ] CV download works if a CV file is supplied.
-   [ ] Responsive desktop, tablet, and mobile layouts reviewed.
-   [ ] Accessibility basics reviewed.
-   [ ] Navigation, links, and interactions tested.
-   [ ] Contact form is genuinely connected or clearly presented as a
    non-submitting demo.
-   [ ] Lint, tests, type checks, and production build run where
    available.
-   [ ] Remaining placeholders and unverified details reported.

## 12. Final Quality Bar

The finished website should feel like opening a beautifully preserved
publication from the wizarding world, with each section telling a
different part of the owner's academic, professional, and personal
story.

It must be: - Visually faithful to the supplied newspaper reference. -
Distinctive and professionally art-directed. - Easy to read and
navigate. - Responsive and accessible. - Accurate to the supplied CV. -
Technically maintainable. - Fully implemented and tested to the extent
supported by the project environment.

Prioritize design consistency, content accuracy, usability, and working
functionality over decorative complexity.
