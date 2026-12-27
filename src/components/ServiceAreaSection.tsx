import {ExternalLink, MapPin} from 'lucide-react';
import {BUSINESS_INFO, SERVICE_AREA_NOTES} from '../data/siteContent';
import {buildGoogleMapsUrl} from '../utils/whatsapp';

export function ServiceAreaSection() {
  const mapsUrl = buildGoogleMapsUrl(BUSINESS_INFO.mapsQuery);

  return (
    <section id="area" className="bg-[#FACC15] py-16 text-[#111113] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: location details and coverage placeholder */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#18181B]/80">
                Service area · Location details
              </p>
              <h2
                style={{textWrap: 'balance'}}
                className="font-display mt-1 text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold tracking-tight text-[#111113]"
              >
                Zero Mile, Purnea, Bihar
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed font-medium text-[#18181B]/90 sm:text-base">
                Located at {BUSINESS_INFO.fullAddress}. Service radius, travel charges, and exact
                coverage towns are marked Sample and should be confirmed directly by phone.
              </p>

              <dl className="mt-7 divide-y divide-[#111113]/20 border-t border-b border-[#111113]/20">
                {SERVICE_AREA_NOTES.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-xs font-bold tracking-wide text-[#18181B]/75 sm:pt-0.5">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-semibold text-[#111113] sm:col-span-2">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap bg-[#111113] px-6 py-3 text-sm font-bold tracking-wide text-[#FACC15] transition-colors hover:bg-[#27272A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
              </a>
              <span className="text-xs font-medium text-[#18181B]/80">
                Opens in a new tab
              </span>
            </div>
          </div>

          {/* Right column: stylized static coordinate graphic (NOT an embedded map) */}
          <div className="flex flex-col justify-between bg-[#18181B] p-6 text-white lg:col-span-5 lg:p-8">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-zinc-400">
              <span>Location Reference</span>
              <span>Sample</span>
            </div>

            <div className="my-6 flex flex-1 items-center justify-center">
              <svg
                viewBox="0 0 320 200"
                fill="none"
                aria-hidden="true"
                className="h-full max-h-[210px] w-full"
              >
                {/* Abstract road grid pattern */}
                <path
                  d="M0 150 Q 90 130 160 100 T 320 55"
                  stroke="#3F3F46"
                  strokeWidth="12"
                  fill="none"
                />
                <path
                  d="M0 150 Q 90 130 160 100 T 320 55"
                  stroke="#52525B"
                  strokeWidth="1.5"
                  strokeDasharray="8 8"
                  fill="none"
                />
                <path
                  d="M70 0 L 145 95 L 220 200"
                  stroke="#3F3F46"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="152"
                  cy="103"
                  r="64"
                  stroke="#FACC15"
                  strokeWidth="1"
                  strokeDasharray="5 5"
                  strokeOpacity="0.45"
                />
                <circle
                  cx="152"
                  cy="103"
                  r="34"
                  stroke="#FACC15"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                {/* Location pin */}
                <path
                  d="M152 67 C139 67 129 77 129 90 C129 107 152 128 152 128 C152 128 175 107 175 90 C175 77 165 67 152 67 Z"
                  fill="#FACC15"
                />
                <circle cx="152" cy="90" r="9" fill="#18181B" />
              </svg>
            </div>

            <div className="border-t border-zinc-700 pt-4">
              <p className="font-display text-2xl font-bold tracking-wide text-[#FACC15]">
                {BUSINESS_INFO.name}
              </p>
              <p className="mt-1 text-sm text-zinc-200">{BUSINESS_INFO.addressLine}</p>
              <p className="text-sm text-zinc-400">{BUSINESS_INFO.cityState}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
