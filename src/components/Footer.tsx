import {ExternalLink} from 'lucide-react';
import {BUSINESS_INFO, NAV_LINKS} from '../data/siteContent';
import {buildGoogleMapsUrl} from '../utils/whatsapp';

export function Footer() {
  const mapsUrl = buildGoogleMapsUrl(BUSINESS_INFO.mapsQuery);

  return (
    <footer className="border-t border-zinc-800 bg-[#111113] pb-20 text-zinc-300 md:pb-10">
      <div aria-hidden="true" className="hazard-stripe h-1 w-full" />
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6">
        <div className="grid grid-cols-1 gap-8 border-b border-zinc-800 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-wide text-[#FACC15]">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2 text-sm text-zinc-300">{BUSINESS_INFO.fullAddress}</p>
            <p className="mt-1 font-mono text-sm font-semibold text-zinc-100 tabular-nums">
              {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-zinc-400">Sections</p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-zinc-300 underline-offset-4 transition-colors hover:text-[#FACC15] hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-zinc-400">Directions</p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap border border-zinc-600 px-4 py-2 text-xs font-bold tracking-wide text-zinc-100 transition-colors hover:border-[#FACC15] hover:text-[#FACC15]"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <strong className="font-semibold text-[#FACC15]">Demo website</strong> · Placeholder
            services, crane cards, timings, and sample photos only. Confirm all details directly
            with the business.
          </p>
          <p className="shrink-0 whitespace-nowrap">Sample demo only</p>
        </div>
      </div>
    </footer>
  );
}
