"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from "react";
import { ArrowUpRight, Check } from "@/components/icons";
import { site } from "@/data/site";
import {
  CONTACT_FIELDS,
  PROJECT_TYPES,
  contactSchema,
  getFieldErrors,
  type ContactField,
  type ContactFieldErrors,
} from "@/lib/contact-schema";

type FormValues = {
  name: string;
  email: string;
  projectType: string;
  message: string;
  website: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";
type FormControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  projectType: "",
  message: "",
  website: "",
};

const FIELD_IDS: Record<ContactField, string> = {
  name: "name",
  email: "email",
  projectType: "project-type",
  message: "message",
};

function validate(values: FormValues): ContactFieldErrors {
  const result = contactSchema.safeParse(values);
  return result.success ? {} : getFieldErrors(result.error);
}

function fieldClass(hasError: boolean) {
  return [
    "w-full rounded-xl border bg-white/70 px-4 text-base text-ink placeholder:text-ink/40 transition-[border-color,background-color,box-shadow] duration-200 hover:border-ink/30 focus:bg-white sm:text-[15px]",
    hasError ? "border-[#B42318]" : "border-ink/15",
  ].join(" ");
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} className="mt-2 text-sm font-medium leading-snug text-[#B42318]">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [sentTo, setSentTo] = useState({ name: "", email: "" });
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") {
      successHeadingRef.current?.focus();
    }
  }, [status]);

  function handleChange(event: ChangeEvent<FormControl>) {
    const { name, value } = event.target;

    if (name === "website") {
      setValues((previous) => ({ ...previous, website: value }));
      return;
    }

    const field = name as ContactField;
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }

    // Only re-check a field after it has already shown an error.
    if (errors[field]) {
      const nextErrors = validate(nextValues);
      setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
    }
  }

  function handleBlur(event: FocusEvent<FormControl>) {
    const field = event.target.name;

    if (!(CONTACT_FIELDS as readonly string[]).includes(field)) return;

    const nextErrors = validate(values);
    setErrors((previous) => ({
      ...previous,
      [field as ContactField]: nextErrors[field as ContactField],
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "submitting") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalidField = CONTACT_FIELDS.find((field) => nextErrors[field]);

    if (firstInvalidField) {
      setStatus("idle");
      setErrorMessage("");
      document.getElementById(FIELD_IDS[firstInvalidField])?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: ContactFieldErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) setErrors(data.fieldErrors);
        setStatus("error");
        setErrorMessage(
          data?.message ?? "Something went wrong while sending your message.",
        );
        return;
      }

      setSentTo({ name: values.name.trim(), email: values.email.trim() });
      setValues(INITIAL_VALUES);
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Could not reach the server. Check your connection.");
    }
  }

  function resetForm() {
    setStatus("idle");
    setErrorMessage("");
    setErrors({});
    setValues(INITIAL_VALUES);
    window.requestAnimationFrame(() => {
      document.getElementById("name")?.focus();
    });
  }

  const nameError = errors.name;
  const emailError = errors.email;
  const projectTypeError = errors.projectType;
  const messageError = errors.message;

  return (
    <div className="rounded-[28px] bg-paper p-6 text-ink shadow-[0_30px_80px_-40px_rgba(0,0,0,0.7)] sm:p-8 md:p-10">
      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[440px] flex-col items-start justify-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-signal">
            <Check className="h-6 w-6" />
          </span>
          <h3
            ref={successHeadingRef}
            tabIndex={-1}
            className="mt-6 text-3xl font-semibold tracking-[-0.035em] text-ink focus:outline-none"
          >
            Message sent.
          </h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
            Thanks
            {sentTo.name ? `, ${sentTo.name.split(/\s+/)[0]}` : ""}. Your
            message is on its way to my inbox. I&apos;ll reply to{" "}
            <span className="font-semibold text-ink">{sentTo.email}</span> soon.
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-bold text-ink transition-[background-color,border-color,color] duration-300 hover:border-ink hover:bg-ink hover:text-paper"
          >
            Send another message
          </button>
        </div>
      ) : (
        <>
          <div className="mb-7">
            <h3 className="text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-[1.7rem]">
              Start the conversation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Tell me a little about your project. I&apos;ll reply with honest
              next steps.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Project enquiry form"
            className="relative"
          >
            {/* Honeypot field: hidden from people, tempting to bots. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden"
            >
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-bold text-ink"
                >
                  Name{" "}
                  <span aria-hidden="true" className="text-ember">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={nameError ? true : undefined}
                  aria-describedby={nameError ? "name-error" : undefined}
                  className={`${fieldClass(Boolean(nameError))} py-3.5`}
                />
                <FieldError id="name-error" message={nameError} />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-ink"
                >
                  Email{" "}
                  <span aria-hidden="true" className="text-ember">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={emailError ? true : undefined}
                  aria-describedby={emailError ? "email-error" : undefined}
                  className={`${fieldClass(Boolean(emailError))} py-3.5`}
                />
                <FieldError id="email-error" message={emailError} />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="project-type"
                className="mb-2 block text-sm font-bold text-ink"
              >
                What do you need?{" "}
                <span aria-hidden="true" className="text-ember">
                  *
                </span>
                <span className="sr-only"> (required)</span>
              </label>
              <div className="relative">
                <select
                  id="project-type"
                  name="projectType"
                  required
                  value={values.projectType}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={projectTypeError ? true : undefined}
                  aria-describedby={
                    projectTypeError ? "project-type-error" : undefined
                  }
                  className={`${fieldClass(Boolean(projectTypeError))} cursor-pointer appearance-none py-3.5 pr-11 ${
                    values.projectType ? "" : "text-ink/45"
                  }`}
                >
                  <option value="" disabled>
                    Choose a project type
                  </option>
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type} className="text-ink">
                      {type}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink/60">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </div>
              <FieldError id="project-type-error" message={projectTypeError} />
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-baseline justify-between gap-4">
                <label htmlFor="message" className="block text-sm font-bold text-ink">
                  Project details{" "}
                  <span aria-hidden="true" className="text-ember">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </label>
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] text-muted"
                >
                  {values.message.length} / 3000
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                maxLength={3000}
                placeholder="What are you building, who is it for, and when would you like it live?"
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={messageError ? true : undefined}
                aria-describedby={
                  messageError ? "message-error message-hint" : "message-hint"
                }
                className={`${fieldClass(Boolean(messageError))} min-h-[148px] resize-y py-3.5`}
              />
              <p id="message-hint" className="mt-2 text-xs leading-relaxed text-muted">
                A few lines about your idea, timeline and budget help me reply
                with something useful.
              </p>
              <FieldError id="message-error" message={messageError} />
            </div>

            {status === "error" && errorMessage ? (
              <div
                role="alert"
                className="mt-6 rounded-2xl border border-[#B42318]/25 bg-[#FFF4F1] px-4 py-3.5 text-sm leading-relaxed text-[#8F1D14]"
              >
                {errorMessage} You can also email me directly at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-bold underline underline-offset-2"
                >
                  {site.email}
                </a>
                .
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="group mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-signal px-7 text-base font-bold text-ink transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#ff6d4c] active:translate-y-0 disabled:cursor-not-allowed disabled:transform-none disabled:opacity-70"
            >
              {status === "submitting" ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-ink/25 border-t-ink"
                  />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs leading-relaxed text-muted">
              No spam and no mailing list. Your message goes straight to my
              inbox.
            </p>
          </form>
        </>
      )}
    </div>
  );
}
