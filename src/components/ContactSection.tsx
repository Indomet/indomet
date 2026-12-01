import { CheckCircle2, Mail, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import {
  CONTACT_EMAIL,
  SERVICE_OPTIONS,
  submitContactForm,
  validateContactForm,
  type ContactFieldErrors,
  type ServiceOption,
} from "@/lib/contact";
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
      setErrors(checked.errors ?? {});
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
      className="scroll-mt-20 border-t-2 border-ink bg-surface-warm py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {copy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {copy.intro}
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-6 inline-flex items-center gap-2 font-display text-base font-bold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
          >
            <Mail className="h-4 w-4 text-primary" />
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="ink-card p-6 sm:p-8 lg:col-span-7">
          {status === "success" ? (
            <div role="status" className="py-8 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink bg-mint text-foreground">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold">{copy.successTitle}</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                {copy.successBody}
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="ink-btn mt-6 bg-card px-5 py-2.5 text-sm text-foreground"
              >
                {copy.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                    className="ink-input"
                  />
                  {fieldError("name") ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-destructive">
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
                    className="ink-input"
                  />
                  {fieldError("email") ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-destructive">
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
                    className="ink-input"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="mb-1.5 block text-sm font-bold">
                    {copy.serviceLabel}
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={selectedService}
                    onChange={(e) => onChangeService(e.target.value as ServiceOption)}
                    className="ink-input"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {copy.serviceOptions[opt]}
                      </option>
                    ))}
                  </select>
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
                  className="ink-input resize-y"
                />
                {fieldError("message") ? (
                  <p role="alert" className="mt-1 text-xs font-medium text-destructive">
                    {fieldError("message")}
                  </p>
                ) : null}
              </div>

              {submitError ? (
                <p
                  role="alert"
                  className="rounded-xl border-2 border-destructive bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive"
                >
                  {submitError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="ink-btn w-full bg-primary px-6 py-3 text-base text-primary-foreground disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? copy.sending : copy.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}