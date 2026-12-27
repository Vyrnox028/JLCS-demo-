import {MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_INFO} from '../data/siteContent';
import {buildWhatsAppUrl} from '../utils/whatsapp';

export function StickyActions() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about crane service (from demo website).`,
    BUSINESS_INFO.whatsappDigits
  );

  return (
    <>
      {/* Mobile fixed bottom action bar (60px high; header 56px + bottom 60px = 116px = 13.7% of 844px) */}
      <div
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 grid h-[60px] grid-cols-2 border-t border-zinc-800 bg-[#111113] shadow-lg md:hidden"
      >
        <a
          href={BUSINESS_INFO.phoneHref}
          className="flex min-h-[44px] items-center justify-center gap-2 bg-[#FACC15] px-4 text-sm font-bold tracking-wide text-[#111113] transition-colors active:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#111113]"
        >
          <Phone className="h-4 w-4 shrink-0 stroke-[2.25]" aria-hidden="true" />
          <span>Call now</span>
        </a>
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-2 bg-[#15803D] px-4 text-sm font-bold tracking-wide text-white transition-colors active:bg-[#166534] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
        >
          <MessageCircle className="h-4 w-4 shrink-0 stroke-[2.25]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Desktop compact floating sticky dock tucked into the right viewport margin */}
      <div
        aria-label="Quick contact actions"
        className="fixed right-3 bottom-5 z-40 hidden w-[118px] flex-col border border-zinc-700 bg-[#111113] shadow-xl md:flex"
      >
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap bg-[#FACC15] px-3 py-2 text-xs font-bold tracking-wide text-[#111113] transition-colors hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
        >
          <Phone className="h-4 w-4 shrink-0 stroke-[2.25]" aria-hidden="true" />
          <span>Call now</span>
        </a>
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap bg-[#15803D] px-3 py-2 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <MessageCircle className="h-4 w-4 shrink-0 stroke-[2.25]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
