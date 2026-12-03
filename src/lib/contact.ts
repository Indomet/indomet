import { z } from "zod";

export const CONTACT_EMAIL = "tixgo.app@gmail.com";
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export const SERVICE_OPTIONS = [
  "website",
  "cartoon",
  "social",
  "branding",
  "tv-menu",
  "brochure",
  "technical",
  "other",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(2, "name_short").max(100, "name_long"),
  email: z.string().trim().email("email_invalid").max(255, "email_long"),
  business: z.string().trim().max(120, "business_long").optional().default(""),
  service: z.enum(SERVICE_OPTIONS),
  message: z.string().trim().min(10, "message_short").max(2000, "message_long"),
  website_trap: z.string().max(0).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "business" | "service" | "message", string>
>;

export function validateContactForm(input: unknown): {
  data?: ContactFormValues;
  errors?: ContactFieldErrors;
} {
  const parsed = contactSchema.safeParse(input);
  if (parsed.success) {
    return { data: parsed.data };
  }
  const errors: ContactFieldErrors = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0];
    if (
      field === "name" ||
      field === "email" ||
      field === "business" ||
      field === "service" ||
      field === "message"
    ) {
      if (!errors[field]) {
        errors[field] = issue.message;
      }
    }
  }
  return { errors };
}

export async function submitContactForm(
  values: ContactFormValues,
  serviceLabel: string,
  lang: "en" | "sv",
): Promise<{ ok: true } | { ok: false; reason: string }> {
  // Silently ignore bot submissions that fill the honeypot
  if (values.website_trap) {
    return { ok: true };
  }

  const payload = {
    name: values.name,
    email: values.email,
    business: values.business || "-",
    service: serviceLabel,
    language: lang.toUpperCase(),
    message: values.message,
    _subject: `New Indomet inquiry (${serviceLabel}) from ${values.name}`,
    _template: "table",
    _replyto: values.email,
    _honey: "",
  };

  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    return { ok: false, reason: `HTTP ${response.status}` };
  }

  const result = (await response.json().catch(() => null)) as {
    success?: boolean | string;
    message?: string;
  } | null;

  if (result && (result.success === false || result.success === "false")) {
    return { ok: false, reason: result.message || "Form submission failed" };
  }

  return { ok: true };
}