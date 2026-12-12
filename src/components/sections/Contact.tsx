import { ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { PUBLICATION } from "@/components/site";
import { CONTACT_SEAL_KICKER } from "@/content/house";
import { Kicker } from "@/components/ui/Kicker";
import { Ornament } from "@/components/ui/Ornament";
import { Seal } from "@/components/ui/Seal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "./ContactForm";

function Quill({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M14 106 L106 14" strokeWidth="1.5" />
      <path
        d="M106 14 C92 18 74 32 62 48 C54 58 48 68 44 76 C56 72 68 64 78 54 C90 42 100 28 106 14 Z"
        fill="currentColor"
        fillOpacity="0.18"
        strokeWidth="1.2"
      />
      <path d="M62 48 C70 44 80 36 88 28 M54 60 C62 58 72 52 80 44" strokeWidth="0.8" />
      <path d="M14 106 L8 112" strokeWidth="3" />
    </svg>
  );
}

/** Contact / Owl Post: envelope with wax seal and a mailto-based letter form (design-spec §3.19). */
export function Contact() {
  const { person, contact } = portfolio;
  const primary = contact.emails[0];

  return (
    <Section id="contact" labelledBy="contact-title" tone="dark">
      <Ornament tone="dark" className="mb-8" />
      <SectionHeader
        sectionId="contact"
        headingId="contact-title"
        title="Contact"
        deck="Owl Post: correspondence welcome."
        tone="dark"
      />

      <div className="grid grid-cols-1 gap-10 @pg-xl:grid-cols-12 @pg-xl:items-start">
        {/* Envelope */}
        <div className="surface-light envelope mx-auto w-full max-w-[720px] @pg-xl:col-span-7">
          <div className="envelope-flap hidden @pg-sm:block" aria-hidden="true">
            <span />
          </div>
          {/* Charcoal twine across the envelope, behind the seal (>=640 only). */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[var(--flap-h)] hidden h-[6px] -translate-y-1/2 bg-house-charcoal @pg-sm:block"
          />
          <div className="relative flex justify-center pt-6 @pg-sm:absolute @pg-sm:inset-x-0 @pg-sm:top-[var(--flap-h)] @pg-sm:-translate-y-1/2 @pg-sm:pt-0">
            <Seal uid="contact-seal" variant="house" />
          </div>

          <div className="relative px-6 pb-8 pt-6 @pg-sm:px-10 @pg-sm:pt-[calc(var(--flap-h)+3.5rem)] @pg-sm:pb-10">
            <p className="kicker flex items-center gap-2 text-[0.8125rem] text-house-brown">
              <span aria-hidden="true" className="inline-block h-px w-6 bg-house-antique" />
              {CONTACT_SEAL_KICKER}
            </p>
            <Kicker className="mt-2">Address Block</Kicker>
            <p className="mt-2 text-lg italic text-ink-brown">
              To: {person.fullName}, care of {PUBLICATION.name}, {person.location}
            </p>

            <h3 className="sr-only">Contact details</h3>
            <ul className="mt-5 flex flex-col gap-1 border-t border-rule-soft pt-4">
              {contact.emails.map((email) => (
                <li key={email.address}>
                  <a
                    href={`mailto:${email.address}`}
                    className="link-ink break-anywhere inline-flex min-h-11 items-center gap-2"
                  >
                    <Mail size={18} aria-hidden="true" className="shrink-0" />
                    <span>
                      <span className="kicker mr-2 text-ink-faded">{email.label}</span>
                      {email.address}
                    </span>
                  </a>
                </li>
              ))}
              {contact.linkedin ? (
                <li>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-ink break-anywhere inline-flex min-h-11 items-center gap-2"
                  >
                    <Linkedin size={18} aria-hidden="true" className="shrink-0" />
                    LinkedIn
                    <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only">(opens in new tab)</span>
                  </a>
                </li>
              ) : null}
              {contact.github ? (
                <li>
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-ink break-anywhere inline-flex min-h-11 items-center gap-2"
                  >
                    <Github size={18} aria-hidden="true" className="shrink-0" />
                    GitHub
                    <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only">(opens in new tab)</span>
                  </a>
                </li>
              ) : null}
            </ul>

            {primary ? (
              <a href={`mailto:${primary.address}`} className="btn-primary mt-6 w-full @pg-sm:w-auto">
                <Mail size={18} aria-hidden="true" />
                Dispatch an Owl (Email)
              </a>
            ) : null}

            <Quill className="pointer-events-none absolute right-4 bottom-4 hidden h-24 w-24 text-ink-brown @pg-sm:block @pg-lg:h-28 @pg-lg:w-28" />
          </div>
        </div>

        {/* Letter sheet with the form */}
        {primary ? (
          <div className="surface-light mx-auto w-full max-w-[720px] border border-rule-soft bg-paper-fresh p-6 text-ink shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)] @pg-sm:p-10 @pg-xl:col-span-5 @pg-xl:max-w-none">
            <ContactForm to={primary.address} recipientName={person.fullName} />
          </div>
        ) : null}
      </div>
    </Section>
  );
}
