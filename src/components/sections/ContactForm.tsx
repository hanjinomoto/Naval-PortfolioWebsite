"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, Send } from "lucide-react";
import { cn } from "@/components/site";

type Field = "name" | "email" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: Field, value: string): string | undefined {
  const v = value.trim();
  switch (field) {
    case "name":
      if (!v) return "Please enter your name.";
      if (v.length > 100) return "Please keep your name under 100 characters.";
      return undefined;
    case "email":
      if (!v) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(v)) return "Please enter a valid email address, like name@example.com.";
      return undefined;
    case "message":
      if (!v) return "Please write a message.";
      if (v.length < 10) return "Your message should be at least 10 characters long.";
      if (v.length > 2000) return "Please keep your message under 2,000 characters.";
      return undefined;
  }
}

const FIELDS: { id: Field; label: string; type: "text" | "email" | "textarea"; autoComplete: string }[] = [
  { id: "name", label: "Your name", type: "text", autoComplete: "name" },
  { id: "email", label: "Your email", type: "email", autoComplete: "email" },
  { id: "message", label: "Message", type: "textarea", autoComplete: "off" },
];

/**
 * Front-end-only contact form. It has no backend: on a valid submit it builds a
 * pre-filled mailto: URL and hands it to the visitor's email app.
 */
export function ContactForm({ to, recipientName }: { to: string; recipientName: string }) {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  };

  const update = (field: Field, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear an existing error as soon as the field becomes valid.
    if (errors[field] && !validateField(field, value)) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onBlur = (field: Field) => {
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Errors = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      message: validateField("message", values.message),
    };
    setErrors(next);
    const firstInvalid = FIELDS.find((f) => next[f.id]);
    if (firstInvalid) {
      setStatus("Please correct the highlighted fields.");
      refs[firstInvalid.id].current?.focus();
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const subject = `Portfolio enquiry from ${name}`;
    const body = `${values.message.trim()}\n\n— ${name} (${email})`;
    const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Opening your email app with a message addressed to ${recipientName}…`);
    window.location.href = href;
  };

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="contact-form-title" className="flex flex-col gap-6">
      <h3 id="contact-form-title" className="headline text-headline-sm">
        Write a Letter
      </h3>

      {FIELDS.map((f) => {
        const error = errors[f.id];
        const errorId = `contact-${f.id}-error`;
        const common = {
          id: `contact-${f.id}`,
          name: f.id,
          required: true,
          autoComplete: f.autoComplete,
          value: values[f.id],
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
          onBlur: () => onBlur(f.id),
          className: cn(
            "w-full border-0 border-b bg-transparent px-0 py-2 text-ink placeholder:text-ink-faded",
            "focus:border-b-2 focus:border-ink focus:outline-none focus-visible:outline-none focus-visible:shadow-none",
            error ? "border-b-2 border-seal" : "border-rule-soft",
          ),
        };
        return (
          <div key={f.id}>
            <label htmlFor={`contact-${f.id}`} className="kicker block text-ink-brown">
              {f.label}
            </label>
            {f.type === "textarea" ? (
              <textarea
                {...common}
                ref={refs.message}
                rows={5}
                onChange={(e) => update(f.id, e.target.value)}
                className={cn(common.className, "resize-y")}
              />
            ) : (
              <input
                {...common}
                ref={f.id === "name" ? refs.name : refs.email}
                type={f.type}
                inputMode={f.type === "email" ? "email" : undefined}
                onChange={(e) => update(f.id, e.target.value)}
              />
            )}
            {error ? (
              <p id={errorId} className="mt-2 flex items-start gap-1.5 text-small italic text-seal">
                <AlertCircle size={16} aria-hidden="true" className="mt-[0.2em] shrink-0" />
                <span>{error}</span>
              </p>
            ) : null}
          </div>
        );
      })}

      <div>
        <button type="submit" className="btn-primary w-full @pg-sm:w-auto">
          <Send size={18} aria-hidden="true" />
          Seal &amp; Send
        </button>
        <p id="contact-form-note" className="mt-3 text-small italic text-ink-brown">
          This form opens your email app; no message is stored or sent by this site.
        </p>
        <p role="status" aria-live="polite" className="mt-2 text-small text-ink">
          {status}
        </p>
      </div>
    </form>
  );
}
