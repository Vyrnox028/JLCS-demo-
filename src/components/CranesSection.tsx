import {ArrowUpRight} from 'lucide-react';
import {CRANE_PLACEHOLDERS} from '../data/siteContent';
import {CraneSilhouette} from './CraneSilhouette';

interface CranesSectionProps {
  onSelectCraneSlot: (slotLabel: string) => void;
}

export function CranesSection({onSelectCraneSlot}: CranesSectionProps) {
  return (
    <section id="cranes" className="bg-[#18181B] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-700/80 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
              Our cranes · Placeholder cards
            </p>
            <h2
              style={{textWrap: 'balance'}}
              className="font-display mt-1 text-[clamp(2rem,4vw,3rem)] leading-tight font-bold tracking-tight text-white"
            >
              Fleet Details — Sample
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-300">
            No crane models or capacities are invented in this demo. Replace these placeholder cards
            after confirming the actual fleet with the business.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CRANE_PLACEHOLDERS.map((crane) => (
            <article
              key={crane.id}
              className="flex flex-col justify-between border border-zinc-700 bg-[#222226] p-5 transition-colors hover:border-[#FACC15]"
            >
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
                  {crane.slotLabel}
                </p>

                <div className="my-4 flex items-center justify-center border border-zinc-700/70 bg-[#18181B] px-3 py-4">
                  <CraneSilhouette variant={crane.silhouetteVariant} />
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="border-b border-zinc-700/70 pb-2.5">
                    <dt className="text-xs font-medium text-zinc-400">Crane type</dt>
                    <dd className="mt-0.5 font-semibold text-zinc-100">{crane.typePlaceholder}</dd>
                  </div>
                  <div className="border-b border-zinc-700/70 pb-2.5">
                    <dt className="text-xs font-medium text-zinc-400">Capacity</dt>
                    <dd className="mt-0.5 font-semibold text-zinc-100">
                      {crane.capacityPlaceholder}
                    </dd>
                  </div>
                </dl>

                <p className="mt-3 text-xs leading-relaxed text-zinc-400">{crane.statusNote}</p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCraneSlot(`${crane.slotLabel} (confirm type & capacity)`)}
                className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap bg-[#FACC15] px-4 py-2 text-xs font-bold tracking-wide text-[#111113] transition-colors hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
              >
                <span>Ask availability</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
