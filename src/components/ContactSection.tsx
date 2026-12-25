import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { RevealSection } from './RevealSection';
import {
  SERVICES,
  SITE_CONFIG,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/siteConfig';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormValues {
  name: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  service: SERVICES[0].selectValue,
  message: '',
};

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setSubmitted(false);
    }
  }, [preselectedService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief overview of your project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
      setCopiedEmail(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  };

  const preparedSummary = `Hi Dipesh,\n\nName: ${values.name.trim()}\nEmail: ${values.email.trim()}\nService: ${values.service}\n\nProject Details:\n${values.message.trim()}`;

  return (
    <RevealSection
      id="contact"
      className="border-b border-white/[0.08] bg-[#0B0C10]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Direct CTA + WhatsApp & Email options */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#E5B567]">Contact</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F4F4F5]">
              Have a Project in Mind?
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A1A1AA]">
              Tell me about your business, timeline, or the website you want to build.
              Reach out directly on WhatsApp, send an email, or use the project form.
            </p>

            {/* Primary direct contact actions */}
            <div className="mt-9 space-y-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[54px] w-full items-center justify-between gap-4 rounded-lg bg-[#E5B567] px-5 py-3.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#EFC783]"
              >
                <span className="inline-flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.12] bg-[#111216] px-5 py-3.5">
                <a
                  href={buildMailtoUrl('Website Inquiry — DipeshWorks')}
                  className="inline-flex min-w-0 items-center gap-3 text-sm font-medium text-[#F4F4F5] hover:text-[#E5B567] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#E5B567] shrink-0" aria-hidden="true" />
                  <span className="truncate">{SITE_CONFIG.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.06] hover:text-[#F4F4F5] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E5B567]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6 text-sm text-[#A1A1AA] space-y-1.5">
              <p>
                <span className="text-[#D4D4D8]">WhatsApp:</span>{' '}
                <span className="font-mono text-xs tabular-nums">
                  {SITE_CONFIG.contact.whatsappDisplay}
                </span>
              </p>
              <p>{SITE_CONFIG.contact.locationPlaceholder}</p>
              <p className="text-xs text-[#71717A]">
                {SITE_CONFIG.contact.responseTime}
              </p>
            </div>
          </div>

          {/* Right column: Clean contact form UI */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.1] bg-[#0E0F14] p-7 sm:p-9">
              {submitted ? (
                <div className="py-6 space-y-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#E5B567]/15 text-[#E5B567]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-semibold text-[#F4F4F5]">
                      Inquiry ready to send
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                      Thank you, {values.name.trim()}. Because this portfolio runs as a
                      static website, choose your preferred channel below to deliver your
                      message directly with your details pre-filled.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(preparedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#E5B567] px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#EFC783] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={buildMailtoUrl(
                        `Website Inquiry — ${values.service}`,
                        preparedSummary
                      )}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-[#F4F4F5] hover:bg-white/[0.05] transition-colors whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                  </div>

                  <div className="border-t border-white/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-sm font-medium text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#D4D4D8]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Aarav Sharma"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="mt-2 block w-full rounded-md border border-white/[0.12] bg-[#14151C] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#71717A] transition-colors focus:border-[#E5B567] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#D4D4D8]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="mt-2 block w-full rounded-md border border-white/[0.12] bg-[#14151C] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#71717A] transition-colors focus:border-[#E5B567] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-[#D4D4D8]"
                    >
                      What can I help you build?
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={values.service}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="mt-2 block w-full rounded-md border border-white/[0.12] bg-[#14151C] px-4 py-3 text-sm text-[#F4F4F5] transition-colors focus:border-[#E5B567] focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option
                          key={service.selectValue}
                          value={service.selectValue}
                          className="bg-[#14151C] text-[#F4F4F5]"
                        >
                          {service.title}
                        </option>
                      ))}
                      <option value="Custom Project" className="bg-[#14151C] text-[#F4F4F5]">
                        Other / Custom Website Project
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#D4D4D8]"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Briefly describe your business, website goals, and preferred launch timeline..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-2 block w-full resize-y rounded-md border border-white/[0.12] bg-[#14151C] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#71717A] transition-colors focus:border-[#E5B567] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#71717A]">
                      No spam — just a direct reply about your project.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#F4F4F5] px-6 py-3 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#E5B567] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Send Inquiry</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
