import { AlertCircle, ArrowUpRight, CheckCircle2, ChevronDown, Mail, Send } from "lucide-react";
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
      className="on-ink relative scroll-mt-20 overflow-hidden bg-ink py-20 text-background sm:py-28"
    >
      <div aria-hidden="true" className="ambient-glow-ink pointer-events-none absolute -left-48 -top-48 h-[40rem] w-[40rem]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-5 lg:pt-6">
          <p className="eyebrow text-primary-soft">{lang === "sv" ? "Kontakt" : "Contact"}</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
            {copy.heading}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-background/75 sm:text-lg">
            {copy.intro}
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group mt-9 inline-flex max-w-full items-center gap-3.5 rounded-xl border border-background/15 bg-background/[0.04] py-3 pl-3 pr-4 transition-colors hover:border-background/35 hover:bg-background/[0.08]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background/10 text-primary-soft">
              <Mail aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="truncate font-display text-[0.95rem] font-semibold tracking-[-0.01em] text-background">
              {CONTACT_EMAIL}
            </span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-background/60 transition-all duration-200 group-hover:text-background motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px" />
          </a>
        </div>

        <div className="lg:col-span-7">
          {status === "success" ? (
            <div
              role="status"
              className="rounded-2xl bg-card px-6 py-14 [--ring:var(--primary)] text-center text-card-foreground shadow-[0_40px_90px_-40px_oklch(0_0_0/0.7)] ring-1 ring-background/10 sm:px-10"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border/70 bg-mint text-foreground">
                <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold">{copy.successTitle}</h3>
              <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                {copy.successBody}
              </p>
              <Button
                type="button"
                onClick={() => setStatus("idle")}
                className="ink-btn mt-7 h-11 bg-card px-5 text-sm text-foreground hover:bg-surface-cool"
              >
                {copy.sendAnother}
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-2xl bg-card p-5 [--ring:var(--primary)] text-card-foreground shadow-[0_40px_90px_-40px_oklch(0_0_0/0.7)] ring-1 ring-background/10 sm:p-9"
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

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-foreground">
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
                    <p id="contact-name-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive">
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      {fieldError("name")}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-foreground">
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
                    <p id="contact-email-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive">
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      {fieldError("email")}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-business" className="mb-2 block text-sm font-semibold text-foreground">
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
                  <label htmlFor="contact-service" className="mb-2 block text-sm font-semibold text-foreground">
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
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-foreground">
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
                  <p id="contact-message-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive">
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    {fieldError("message")}
                  </p>
                ) : null}
              </div>

              {submitError ? (
                <p
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/[0.06] px-4 py-3 text-sm font-medium leading-relaxed text-destructive"
                >
                  <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  {submitError}
                </p>
              ) : null}

              <div className="flex flex-col gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">* {lang === "sv" ? "Obligatoriskt fält" : "Required field"}</p>
                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  className="ink-btn h-12 w-full bg-primary px-6 text-[0.95rem] text-primary-foreground disabled:opacity-60 sm:w-auto"
                >
                  <Send aria-hidden="true" className="h-4 w-4" />
                  {status === "submitting" ? copy.sending : copy.submit}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
