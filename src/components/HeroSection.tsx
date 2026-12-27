import {MapPin, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_INFO, HERO_PHOTO} from '../data/siteContent';
import {buildWhatsAppUrl} from '../utils/whatsapp';
import {SafeImage} from './SafeImage';

export function HeroSection() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about crane service (from demo website).`,
    BUSINESS_INFO.whatsappDigits
  );

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[540px] items-end overflow-hidden bg-[#111113] text-white sm:min-h-[600px] lg:min-h-[640px]"
    >
      {/* Background photograph with measured dark scrim for WCAG contrast */}
      <div className="absolute inset-0 -z-10">
        <SafeImage
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.alt}
          fallbackLabel={HERO_PHOTO.label}
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111113] via-[#111113]/75 to-[#111113]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111113]/92 via-[#111113]/55 to-transparent"
        />
      </div>

      {/* Subtle sample photo indicator anchored in top-right of hero image on mobile and bottom-right on desktop */}
      <span className="absolute right-4 bottom-4 z-10 text-xs font-medium tracking-wide text-zinc-200/90 lg:right-8 lg:bottom-6">
        {HERO_PHOTO.label}
      </span>

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-14 pb-12 sm:px-6 sm:pt-24 sm:pb-16 lg:pb-20">
        <div className="max-w-2xl">
          {/* Visible Demo label and metadata rendered cleanly without pill capsules */}
          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-wide sm:text-sm">
            <span className="bg-[#FACC15] px-2.5 py-1 text-[#111113]">Demo</span>
            <span className="text-zinc-200">Placeholder &amp; sample content</span>
          </div>

          <h1
            style={{textWrap: 'balance'}}
            className="font-display text-[clamp(2.75rem,7vw,5rem)] leading-[0.96] font-extrabold tracking-tight text-white"
          >
            {BUSINESS_INFO.name}
          </h1>

          <p className="mt-4 flex items-start gap-2 text-base font-medium text-zinc-100 sm:text-lg">
            <MapPin
              className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]"
              aria-hidden="true"
            />
            <span>{BUSINESS_INFO.fullAddress}</span>
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
            Demo website preview showing layout and direct enquiry options. All crane details,
            capacities, services, timings, and photographs on this page are marked Sample until
            confirmed directly by phone.
          </p>

          <div className="mt-6 flex items-baseline gap-2 text-zinc-100">
            <span className="text-xs font-medium text-zinc-300 sm:text-sm">Phone &amp; WhatsApp</span>
            <span aria-hidden="true" className="text-zinc-500">
              /
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="text-base font-bold tracking-wide text-[#FACC15] tabular-nums underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15] sm:text-lg"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          {/* Primary Call & WhatsApp buttons sized for outdoor mobile tapping */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap bg-[#FACC15] px-7 py-3 text-sm font-bold tracking-wide text-[#111113] transition-colors hover:bg-[#EAB308] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] sm:text-base"
            >
              <Phone className="h-5 w-5 shrink-0 stroke-[2.25]" aria-hidden="true" />
              <span>Call now</span>
            </a>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap bg-[#15803D] px-7 py-3 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#166534] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
            >
              <MessageCircle className="h-5 w-5 shrink-0 stroke-[2.25]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Crisp restrained industrial accent bar along bottom edge */}
      <div aria-hidden="true" className="hazard-stripe absolute inset-x-0 bottom-0 h-1.5" />
    </section>
  );
}
