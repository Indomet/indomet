import { CheckCircle2, ChevronDown, Mail, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import {
  CONTACT_EMAIL,
  SERVICE_OPTIONS,
  submitContactForm,
  validateContactForm,
  type ContactFieldErrors,
  type ServiceOption,
} from "@/lib/contact";
import { Button } from "@/components/ui/button";
import type { Copy, Lang } from "@/lib/i18n";

interface ContactSectionProps {
  lang: Lang;
  copy: Copy["contact"];
  selectedService: ServiceOption;
  onChangeService: (service: ServiceOption) => void;
}

export function ContactSection({
  lang,
  copy,
  selectedService,
  onChangeService,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [message, setMessage] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (status === "error") {
      setSubmitError("");
    }
  }, [name, email, business, selectedService, message, status]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError("");

    const checked = validateContactForm({
      name,
      email,
      business,
      service: selectedService,
      message,
      website_trap: websiteTrap,
    });

    if (!checked.data) {
      const nextErrors = checked.errors ?? {};
      setErrors(nextErrors);
      const first = (["name", "email", "business", "service", "message"] as const).find(field => nextErrors[field]);
      if (first) e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const serviceLabel = copy.serviceOptions[checked.data.service];
      const res = await submitContactForm(checked.data, serviceLabel, lang);
      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setBusiness("");
        setMessage("");
      } else {
        setStatus("error");
        setSubmitError(copy.errorGeneric);
      }
    } catch {
      setStatus("error");
      setSubmitError(copy.errorGeneric);
    }
  }

  const fieldError = (key: keyof ContactFieldErrors) => {
    const code = errors[key];
    if (!code) return null;
    return copy.errors[code] ?? copy.errorGeneric;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-ink py-20 text-background sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 lg:pt-8">
          <h2 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl">
            {copy.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-background/65 sm:text-lg">
            {copy.intro}
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-7 inline-flex items-center gap-2 font-display text-base font-semibold text-background underline decoration-primary decoration-2 underline-offset-4 hover:text-sun"
          >
            <Mail className="h-4 w-4 text-primary" />
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="lg:col-span-7">
          {status === "success" ? (
            <div
              role="status"
              className="rounded-[1.5rem] bg-card px-6 py-12 text-center text-card-foreground shadow-2xl shadow-background/5 sm:px-10"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-md border border-border bg-mint text-foreground">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{copy.successTitle}</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                {copy.successBody}
              </p>
              <Button
                type="button"
                onClick={() => setStatus("idle")}
                className="ink-btn mt-6 bg-card px-5 py-2.5 text-sm text-foreground"
              >
                {copy.sendAnother}
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-[1.5rem] bg-card p-5 text-card-foreground shadow-2xl shadow-background/5 sm:p-8"
            >
              {/* Honeypot field to block automated spam without captchas */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_trap">Leave empty</label>
                <input
                  id="website_trap"
                  name="website_trap"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteTrap}
                  onChange={(e) => setWebsiteTrap(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-bold">
                    {copy.nameLabel} *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="ink-input scroll-mt-28"
                  />
                  {fieldError("name") ? (
                    <p id="contact-name-error" role="alert" className="mt-1 text-xs font-medium text-destructive">
                      {fieldError("name")}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-bold">
                    {copy.emailLabel} *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={255}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="ink-input scroll-mt-28"
                  />
                  {fieldError("email") ? (
                    <p id="contact-email-error" role="alert" className="mt-1 text-xs font-medium text-destructive">
                      {fieldError("email")}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-business" className="mb-1.5 block text-sm font-bold">
                    {copy.businessLabel}
                  </label>
                  <input
                    id="contact-business"
                    name="business"
                    type="text"
                    maxLength={120}
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder={copy.businessPlaceholder}
                    className="ink-input scroll-mt-28"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="mb-1.5 block text-sm font-bold">
                    {copy.serviceLabel}
                  </label>
                  <div className="relative">
                  <select
                    id="contact-service"
                    name="service"
                    value={selectedService}
                    onChange={(e) => onChangeService(e.target.value as ServiceOption)}
                    className="ink-input appearance-none pr-10"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {copy.serviceOptions[opt]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-bold">
                  {copy.messageLabel} *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="ink-input scroll-mt-28 resize-y"
                />
                {fieldError("message") ? (
                  <p id="contact-message-error" role="alert" className="mt-1 text-xs font-medium text-destructive">
                    {fieldError("message")}
                  </p>
                ) : null}
              </div>

              {submitError ? (
                <p
                  role="alert"
                  className="rounded-md border-2 border-destructive bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive"
                >
                  {submitError}
                </p>
              ) : null}

              <Button
                type="submit"
                disabled={status === "submitting"}
                className="ink-btn w-full bg-primary px-6 py-3 text-base text-primary-foreground disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? copy.sending : copy.submit}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
