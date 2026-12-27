import {type FormEvent, useEffect, useState} from 'react';
import {Check, Copy, ExternalLink, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_INFO} from '../data/siteContent';
import {
  buildWhatsAppEnquiryUrl,
  formatEnquiryMessage,
  INITIAL_ENQUIRY_VALUES,
  validateEnquiryForm,
  type EnquiryFormErrors,
  type EnquiryFormValues,
} from '../utils/whatsapp';

interface EnquirySectionProps {
  preselectedRequirement: string;
}

export function EnquirySection({preselectedRequirement}: EnquirySectionProps) {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_ENQUIRY_VALUES);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedRequirement) {
      setValues((prev) => ({...prev, requirement: preselectedRequirement}));
    }
  }, [preselectedRequirement]);

  const updateField = <K extends keyof EnquiryFormValues>(
    field: K,
    value: EnquiryFormValues[K]
  ) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (errors[field as keyof EnquiryFormErrors]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateEnquiryForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedUrl(null);
      setPreparedMessage(null);
      return;
    }

    const message = formatEnquiryMessage(values, BUSINESS_INFO.name);
    const url = buildWhatsAppEnquiryUrl(values, BUSINESS_INFO.whatsappDigits, BUSINESS_INFO.name);

    setPreparedMessage(message);
    setPreparedUrl(url);
    setCopied(false);

    // Open WhatsApp in a new tab using a temporary anchor element instead of window.open
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_ENQUIRY_VALUES);
    setErrors({});
    setPreparedUrl(null);
    setPreparedMessage(null);
    setCopied(false);
  };

  return (
    <section id="enquiry" className="bg-[#18181B] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left intro & direct phone details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
              WhatsApp enquiry · No login required
            </p>
            <h2
              style={{textWrap: 'balance'}}
              className="font-display mt-1 text-[clamp(2rem,4vw,3rem)] leading-tight font-bold tracking-tight text-white"
            >
              Send an Enquiry on WhatsApp
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Fill in your basic work details below. Nothing is saved on any server or database —
              submitting simply formats your enquiry and opens WhatsApp directly to{' '}
              <span className="font-mono font-semibold text-white tabular-nums">
                {BUSINESS_INFO.phoneDisplay}
              </span>
              .
            </p>

            <div className="mt-8 space-y-4 border-t border-zinc-700 pt-6">
              <div>
                <p className="text-xs font-medium text-zinc-400">Direct phone</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-lg font-bold text-[#FACC15] tabular-nums underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-400">Address</p>
                <p className="mt-1 text-sm font-medium text-zinc-100">{BUSINESS_INFO.fullAddress}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-400">Availability &amp; rates</p>
                <p className="mt-1 text-sm text-zinc-300">
                  Sample demo — please confirm availability, crane suitability, and quotation on
                  call or WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-zinc-700 bg-[#222226] p-5 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-zinc-200"
                  >
                    Your name *
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Enter your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                    className="min-h-[46px] w-full border border-zinc-600 bg-[#18181B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="enquiry-name-error" role="alert" className="mt-1.5 text-xs text-yellow-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-zinc-200"
                  >
                    Your phone (optional)
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                    className="min-h-[46px] w-full border border-zinc-600 bg-[#18181B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none"
                  />
                  {errors.phone && (
                    <p
                      id="enquiry-phone-error"
                      role="alert"
                      className="mt-1.5 text-xs text-yellow-300"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-location"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-zinc-200"
                  >
                    Work location / site area *
                  </label>
                  <input
                    id="enquiry-location"
                    name="location"
                    type="text"
                    value={values.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    placeholder="e.g. Zero Mile, LakhanjhariDamka Road, Purnea"
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'enquiry-location-error' : undefined}
                    className="min-h-[46px] w-full border border-zinc-600 bg-[#18181B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none"
                  />
                  {errors.location && (
                    <p
                      id="enquiry-location-error"
                      role="alert"
                      className="mt-1.5 text-xs text-yellow-300"
                    >
                      {errors.location}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-requirement"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-zinc-200"
                  >
                    Requirement / crane type
                  </label>
                  <input
                    id="enquiry-requirement"
                    name="requirement"
                    type="text"
                    value={values.requirement}
                    onChange={(e) => updateField('requirement', e.target.value)}
                    placeholder="Sample — to be discussed on call"
                    className="min-h-[46px] w-full border border-zinc-600 bg-[#18181B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-zinc-200"
                  >
                    Preferred date (optional)
                  </label>
                  <input
                    id="enquiry-date"
                    name="preferredDate"
                    type="date"
                    value={values.preferredDate}
                    onChange={(e) => updateField('preferredDate', e.target.value)}
                    className="min-h-[46px] w-full border border-zinc-600 bg-[#18181B] px-3.5 py-2.5 text-sm text-white focus:border-[#FACC15] focus:outline-none [color-scheme:dark]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-details"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-zinc-200"
                  >
                    Work details (optional)
                  </label>
                  <textarea
                    id="enquiry-details"
                    name="details"
                    rows={3}
                    value={values.details}
                    onChange={(e) => updateField('details', e.target.value)}
                    placeholder="Describe what needs lifting, site access, or questions..."
                    className="w-full border border-zinc-600 bg-[#18181B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-[#15803D] px-7 py-3 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#166534] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Open enquiry in WhatsApp</span>
                </button>
                <p className="text-xs text-zinc-400">* Required fields</p>
              </div>

              {/* Prepared WhatsApp Message Preview / Confirmation */}
              {preparedUrl && preparedMessage && (
                <div
                  role="status"
                  className="mt-6 border border-[#FACC15] bg-[#18181B] p-4 sm:p-5"
                >
                  <p className="text-xs font-bold tracking-wide text-[#FACC15]">
                    WhatsApp enquiry ready
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    If WhatsApp did not open automatically, use the button below or copy your
                    formatted message.
                  </p>
                  <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap border border-zinc-700 bg-[#111113] p-3 font-sans text-xs leading-relaxed text-zinc-200">
                    {preparedMessage}
                  </pre>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap bg-[#FACC15] px-5 py-2 text-xs font-bold tracking-wide text-[#111113] transition-colors hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap border border-zinc-600 px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors hover:border-[#FACC15] hover:text-[#FACC15]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap px-3 py-2 text-xs font-medium text-zinc-400 underline-offset-4 hover:text-white hover:underline"
                    >
                      Clear form
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
