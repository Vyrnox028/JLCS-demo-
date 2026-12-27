import {Phone} from 'lucide-react';
import {BUSINESS_INFO, NAV_LINKS} from '../data/siteContent';

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-zinc-800 bg-[#111113]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-wide text-[#FACC15] transition-colors hover:text-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15] sm:text-2xl"
        >
          <span className="sm:hidden">{BUSINESS_INFO.shortName}</span>
          <span className="hidden sm:inline">{BUSINESS_INFO.name}</span>
        </a>

        {/* Zone 2: Concise single-line section links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-zinc-200 underline-offset-4 transition-colors hover:text-[#FACC15] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#FACC15] px-4 py-2 text-xs font-bold tracking-wide text-[#111113] transition-colors hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] sm:text-sm"
          >
            <Phone className="h-4 w-4 shrink-0 stroke-[2.25]" aria-hidden="true" />
            <span>Call now</span>
          </a>
        </div>
      </div>
    </header>
  );
}
