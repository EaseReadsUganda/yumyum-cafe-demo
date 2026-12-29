import { MapPin } from 'lucide-react';
import { BRAND_CONTACT, COMFORT_SECTION } from '../data/yycData';
import { SafeImage } from './SafeImage';

export function ComfortSection() {
  const scrollToEvents = () => {
    const el = document.querySelector('#event-space');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="comfort" className="relative bg-[#1C2420]">
      {/* Full-Bleed Café Comfort Image Banner */}
      <div className="relative min-h-[520px] sm:min-h-[600px] lg:min-h-[660px] flex items-center overflow-hidden">
        <SafeImage
          src={COMFORT_SECTION.image}
          alt={COMFORT_SECTION.alt}
          fallbackLabel="Meet in Comfort"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured Contrast Scrim for WCAG AA Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(16,22,19,0.78) 0%, rgba(16,22,19,0.46) 44%, rgba(16,22,19,0.12) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-16">
          <div className="max-w-[440px]">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F3EFE0]/75 mb-3">
              03 — IN-STORE COMFORT
            </p>
            <h2 className="font-display font-extrabold uppercase text-[#F3EFE0] text-[clamp(3.1rem,6vw,5.2rem)] leading-[0.88] tracking-[-0.01em]">
              MEET IN
              <br />
              COMFORT
            </h2>
            <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-[#F3EFE0]/88">
              Drop into any of our five Lagos outlets for unhurried catch-ups, breakfast tables, or
              hosted gatherings in our event space.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`${BRAND_CONTACT.mailto}?subject=Enquiry%20%E2%80%94%20Yum-Yum%20Caf%C3%A9%20%26%20Pastries`}
                className="px-6 py-3 bg-[#1C2420] text-[#F3EFE0] text-[13px] font-semibold border border-white/15 rounded-[3px] hover:bg-[#F3EFE0] hover:text-[#1C2420] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Email to enquire
              </a>
              <a
                href="#event-space"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToEvents();
                }}
                className="px-5 py-3 text-[#F3EFE0] text-[13px] font-semibold border border-[#F3EFE0]/40 rounded-[3px] hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Event space details
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Olive-Forest Strip Highlighting the 5 Factual Lagos Outlets */}
      <div className="bg-[#445A36] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-4">
          <ul className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-6 gap-y-3">
            {COMFORT_SECTION.stripItems.map((label) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F3EFE0]/92 whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C4DF3D] shrink-0" strokeWidth={1.8} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
