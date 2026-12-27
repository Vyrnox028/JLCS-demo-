import {useCallback, useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {GALLERY_PHOTOS, type GalleryPhoto} from '../data/siteContent';
import {SafeImage} from './SafeImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto: GalleryPhoto | null =
    activeIndex !== null ? GALLERY_PHOTOS[activeIndex] ?? null : null;

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % GALLERY_PHOTOS.length;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      } else if (e.key === 'ArrowRight') {
        showNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, showPrev, showNext]);

  return (
    <section id="gallery" className="bg-[#F4F4F5] py-16 text-[#18181B] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-300 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-zinc-600">
              Work photo gallery · Sample photos
            </p>
            <h2
              style={{textWrap: 'balance'}}
              className="font-display mt-1 text-[clamp(2rem,4vw,3rem)] leading-tight font-bold tracking-tight text-[#111113]"
            >
              Sample Crane &amp; Site Photos
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Every photograph shown here is a generated sample image for demo preview. Select any
            photo to inspect larger.
          </p>
        </div>

        {/* Asymmetric responsive gallery grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {GALLERY_PHOTOS.map((photo, index) => {
            const spanClass = photo.aspect === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <figure key={photo.id} className={`flex flex-col ${spanClass}`}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open sample photo: ${photo.title}`}
                  className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#18181B] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] lg:aspect-auto lg:h-[320px]"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={`${photo.title} (Sample)`}
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Measured gradient scrim for guaranteed legible label contrast */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/55 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                    <div>
                      <p className="font-display text-xl font-bold tracking-wide text-white">
                        {photo.title}
                      </p>
                      <p className="text-xs font-medium text-zinc-200">Sample photo · Tap to view</p>
                    </div>
                    <span className="shrink-0 bg-[#FACC15] px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#111113]">
                      {photo.label}
                    </span>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Dialog */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Sample photo viewer: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#18181B] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="font-display truncate text-xl font-bold text-[#FACC15]">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-zinc-400">
                  Sample photo {activeIndex + 1} of {GALLERY_PHOTOS.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center text-zinc-200 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-[#FACC15]"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={`${activePhoto.title} (Sample)`}
                className="max-h-[65vh] w-full object-contain"
              />
              <span className="absolute top-3 left-3 bg-[#FACC15] px-2.5 py-1 text-xs font-bold tracking-wide text-[#111113]">
                Sample
              </span>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-zinc-800 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
              <p className="text-sm text-zinc-300">{activePhoto.caption}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous sample photo"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 border border-zinc-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FACC15] hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-[#FACC15]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next sample photo"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 border border-zinc-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FACC15] hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-[#FACC15]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
