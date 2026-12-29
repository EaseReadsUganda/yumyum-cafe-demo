import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Mail, MapPin } from 'lucide-react';
import { BRAND_CONTACT, GALLERY_PHOTOS, OUTLET_LOCATIONS } from '../data/yycData';
import { SafeImage } from './SafeImage';

export function GalleryAndReviews() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F3EFE0]">
      {/* 06 — INSIDE YUM-YUM */}
      <section id="gallery" className="pt-8 sm:pt-12 pb-20 sm:pb-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="relative text-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#525B55] mb-3">
              06 — INSIDE YUM-YUM
            </p>
            <h2 className="font-display font-extrabold uppercase text-[#1C2420] text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[0.92] tracking-[-0.01em]">
              A SPACE TO SLOW DOWN
            </h2>

            {/* Quiet Scroll Controls on Desktop */}
            <div className="hidden md:flex items-center gap-2 absolute right-0 bottom-1">
              <button
                type="button"
                onClick={() => scrollGallery(-1)}
                aria-label="Scroll gallery left"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#1C2420]/20 text-[#1C2420] hover:bg-[#1C2420] hover:text-[#F3EFE0] rounded-[3px] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollGallery(1)}
                aria-label="Scroll gallery right"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#1C2420]/20 text-[#1C2420] hover:bg-[#1C2420] hover:text-[#F3EFE0] rounded-[3px] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Horizontal Portrait Gallery Strip */}
        <div
          ref={scrollerRef}
          className="mt-10 sm:mt-12 flex gap-4 sm:gap-5 overflow-x-auto px-5 sm:px-8 lg:px-12 snap-x snap-mandatory no-scrollbar"
        >
          {GALLERY_PHOTOS.map((photo) => (
            <figure
              key={photo.id}
              className="group shrink-0 w-[76vw] sm:w-[44vw] md:w-[30vw] lg:w-[23.5vw] snap-start"
            >
              <div className="aspect-[3/4.2] overflow-hidden bg-[#E5E0CE]">
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackLabel={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
              </div>
              <figcaption className="mt-2.5 text-[11.5px] font-medium text-[#525B55]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 07 — LOCATIONS (Replaces Reviews with the 5 Factual Lagos Outlets) */}
      <section id="locations" className="pt-4 sm:pt-8 pb-20 sm:pb-24">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-[620px] mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#525B55] mb-3">
              07 — OUR LOCATIONS
            </p>
            <h2 className="font-display font-extrabold uppercase text-[#1C2420] text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[0.92] tracking-[-0.01em]">
              FIVE OUTLETS IN LAGOS.
            </h2>
            <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-[#525B55]">
              Find Yum-Yum Café &amp; Pastries across five Lagos locations, backed by our team of{' '}
              {BRAND_CONTACT.teamSize}.
            </p>
          </div>

          {/* Hairline-Divided Editorial Outlet List */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-b border-[#1C2420]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#1C2420]/15">
            {OUTLET_LOCATIONS.map((outlet) => (
              <article
                key={outlet.id}
                className="py-7 sm:py-8 sm:px-5 lg:px-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[#525B55]">
                    <span className="text-[11px] font-semibold tracking-[0.14em] tabular-nums">
                      {outlet.number}
                    </span>
                    <MapPin className="w-3.5 h-3.5 text-[#006E7E]" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-4 font-display text-[28px] sm:text-[30px] font-extrabold uppercase text-[#1C2420] leading-[0.95]">
                    {outlet.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#525B55]">{outlet.city}</p>
                </div>

                {outlet.note ? (
                  <p className="mt-5 pt-3 border-t border-[#1C2420]/12 text-[11.5px] font-semibold text-[#006E7E]">
                    {outlet.note}
                  </p>
                ) : (
                  <p className="mt-5 pt-3 border-t border-[#1C2420]/12 text-[11.5px] text-[#525B55]">
                    Yum-Yum Café &amp; Pastries
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12.5px] text-[#525B55]">
            <span>{BRAND_CONTACT.city}</span>
            <span aria-hidden="true">·</span>
            <span>{BRAND_CONTACT.teamSize}</span>
            <span aria-hidden="true">·</span>
            <a
              href={BRAND_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1C2420] font-medium hover:text-[#006E7E] transition-colors underline-offset-4 hover:underline"
            >
              Instagram {BRAND_CONTACT.instagramHandle} ({BRAND_CONTACT.instagramFollowers})
            </a>
          </div>
        </div>
      </section>

      {/* 08 — EVENT SPACE RENTAL */}
      <section id="event-space" className="pt-6 sm:pt-10 pb-20 sm:pb-28">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="border-t border-b border-[#1C2420]/18 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#525B55] mb-3">
                08 — EVENT SPACE RENTAL
              </p>
              <h2 className="font-display font-extrabold uppercase text-[#1C2420] text-[clamp(2.6rem,5.2vw,4.4rem)] leading-[0.92] tracking-[-0.01em] text-balance">
                HOST YOUR GATHERING AT YUM-YUM
              </h2>
              <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-[#525B55] max-w-[520px]">
                Planning a private celebration, small meeting, or hosted event in Lagos? Our event
                space is available for hourly rental—email our team directly for dates and
                availability.
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#1C2420]/15 lg:pl-10 flex flex-col items-start">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#525B55]">
                HOURLY RENTAL RATE
              </p>
              <p className="mt-2 font-display text-[40px] sm:text-[48px] font-extrabold text-[#1C2420] leading-none tabular-nums">
                ₦30,000–₦40,000
                <span className="text-[22px] sm:text-[26px] font-bold text-[#525B55]"> / hour</span>
              </p>
              <p className="mt-2.5 text-[12.5px] text-[#525B55]">
                Direct bookings via {BRAND_CONTACT.email}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`${BRAND_CONTACT.mailto}?subject=Event%20Space%20Rental%20Booking%20(%E2%82%A630%2C000%E2%80%93%E2%82%A640%2C000%2Fhr)`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C2420] text-[#F3EFE0] text-[13px] font-semibold rounded-[3px] hover:bg-[#006E7E] transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" />
                  <span>Book event space</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
