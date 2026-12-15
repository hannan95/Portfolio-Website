import { z } from "zod";

export const PROJECT_TYPES = [
  "Business website",
  "Online store",
  "Landing page",
  "Web app",
  "Something else",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const CONTACT_FIELDS = ["name", "email", "projectType", "message"] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Please keep your name under 80 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(200, "Please keep your email under 200 characters.")
    .email("Please enter a valid email address."),
  projectType: z
    .string()
    .trim()
    .refine((value) => (PROJECT_TYPES as readonly string[]).includes(value), {
      message: "Please choose a project type.",
    }),
  message: z
    .string()
    .trim()
    .min(20, "Please add a little more detail (at least 20 characters).")
    .max(3000, "Please keep your message under 3,000 characters."),
  // Honeypot: real visitors never fill this hidden field.
  website: z.string().max(200).optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export function getFieldErrors(error: z.ZodError): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (
      typeof field === "string" &&
      (CONTACT_FIELDS as readonly string[]).includes(field) &&
      !errors[field as ContactField]
    ) {
      errors[field as ContactField] = issue.message;
    }
  }

  return errors;
}
