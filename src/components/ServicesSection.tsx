import {ArrowUpRight} from 'lucide-react';
import {SAMPLE_SERVICES} from '../data/siteContent';

interface ServicesSectionProps {
  onSelectEnquiryTopic: (topic: string) => void;
}

export function ServicesSection({onSelectEnquiryTopic}: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#F4F4F5] py-16 text-[#18181B] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-300 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-zinc-600">
              Services · Sample listings
            </p>
            <h2
              style={{textWrap: 'balance'}}
              className="font-display mt-1 text-[clamp(2rem,4vw,3rem)] leading-tight font-bold tracking-tight text-[#111113]"
            >
              Crane Hire &amp; Lifting Support
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            All service items below are placeholder sample descriptions. Please call or send a
            WhatsApp enquiry to confirm actual services offered.
          </p>
        </div>

        <div className="mt-2 divide-y divide-zinc-300">
          {SAMPLE_SERVICES.map((service, index) => (
            <div
              key={service.id}
              className={`group grid grid-cols-1 gap-4 py-7 transition-colors md:grid-cols-12 md:items-center md:gap-6 ${
                index === 0 ? 'bg-[#FACC15]/18 -mx-4 px-4 sm:-mx-6 sm:px-6' : ''
              }`}
            >
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-display text-2xl font-bold text-[#111113] tabular-nums sm:text-3xl">
                  {service.number}.
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#111113] sm:text-[1.75rem]">
                    {service.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-zinc-600">{service.note}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-zinc-700 md:col-span-5">
                {service.description}
              </p>

              <div className="flex md:col-span-2 md:justify-end">
                <button
                  type="button"
                  onClick={() => onSelectEnquiryTopic(service.enquiryTopic)}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border border-[#18181B] bg-transparent px-4 py-2 text-xs font-bold tracking-wide text-[#18181B] transition-colors hover:bg-[#18181B] hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
