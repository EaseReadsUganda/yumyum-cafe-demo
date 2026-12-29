import { useState } from 'react';
import { COLLAGE_PHOTOS, PILLARS, type PillarItem } from '../data/yycData';
import { SafeImage } from './SafeImage';

function PillarLineIcon({ icon }: { icon: PillarItem['icon'] }) {
  if (icon === 'pastries') {
    return (
      <svg
        viewBox="0 0 48 48"
        className="w-11 h-11 text-[#1C2420]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 18h20v14a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8V18Z" />
        <path d="M32 21h4a4 4 0 0 1 0 8h-4" />
        <path d="M17 12c0-2 1.5-2.5 1.5-4.5" />
        <path d="M23 13c0-2 1.5-2.5 1.5-4.5" />
        <path d="M10 40h24" />
      </svg>
    );
  }
  if (icon === 'outlets') {
    return (
      <svg
        viewBox="0 0 48 48"
        className="w-11 h-11 text-[#1C2420]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M24 41s12-10.2 12-20a12 12 0 1 0-24 0c0 9.8 12 20 12 20Z" />
        <circle cx="24" cy="21" r="4.5" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 48 48"
      className="w-11 h-11 text-[#1C2420]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="24" cy="17" r="5" />
      <path d="M13 36c0-5.5 5-9 11-9s11 3.5 11 9" />
      <circle cx="36" cy="20" r="3.5" />
      <circle cx="12" cy="20" r="3.5" />
    </svg>
  );
}

export function PauseSection() {
  const [activeId, setActiveId] = useState<string>(PILLARS[0].id);
  const activePillar = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];
  const inactivePillars = PILLARS.filter((p) => p.id !== activePillar.id);

  return (
    <section id="about" className="bg-[#F3EFE0] pt-16 sm:pt-24 pb-16 sm:pb-24">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-[660px] mx-auto">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#525B55] mb-3">
            01 — WHY YUM-YUM
          </p>
          <h2 className="font-display font-extrabold uppercase text-[#1C2420] text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.92] tracking-[-0.01em] text-balance">
            EVERYTHING YOU NEED
            <br />
            FOR A GOOD PAUSE
          </h2>
          <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-[#525B55] max-w-[480px] mx-auto">
            Yum-Yum Café &amp; Pastries (YYC) is built for everyday coffee breaks, warm pastries,
            breakfast plates, and relaxed catch-ups across five Lagos neighbourhoods.
          </p>
        </div>

        {/* Asymmetric 5-Photo Editorial Collage */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-start">
          {/* Left Tall Photo */}
          <div className="md:col-span-3">
            <div className="overflow-hidden aspect-[4/5] md:aspect-[3/4.65] bg-[#E5E0CE]">
              <SafeImage
                src={COLLAGE_PHOTOS.leftTall.src}
                alt={COLLAGE_PHOTOS.leftTall.alt}
                fallbackLabel="Café Coffee"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
          </div>

          {/* Center Wide + Offset Bottom Small Photo */}
          <div className="md:col-span-6 flex flex-col gap-4 sm:gap-5 md:pt-8">
            <div className="overflow-hidden aspect-[16/10] bg-[#E5E0CE]">
              <SafeImage
                src={COLLAGE_PHOTOS.centerWide.src}
                alt={COLLAGE_PHOTOS.centerWide.alt}
                fallbackLabel="Café Seating"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>

            <div className="w-[56%] sm:w-[44%] ml-auto overflow-hidden aspect-[4/3.5] bg-[#E5E0CE]">
              <SafeImage
                src={COLLAGE_PHOTOS.centerBottom.src}
                alt={COLLAGE_PHOTOS.centerBottom.alt}
                fallbackLabel="Fresh Pastries"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Stacked 2 Photos */}
          <div className="md:col-span-3 flex flex-col gap-4 sm:gap-5 md:pt-2">
            <div className="overflow-hidden aspect-[4/3.2] bg-[#E5E0CE]">
              <SafeImage
                src={COLLAGE_PHOTOS.rightTop.src}
                alt={COLLAGE_PHOTOS.rightTop.alt}
                fallbackLabel="Warm Drinks"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>

            <div className="overflow-hidden aspect-[4/4.2] bg-[#E5E0CE]">
              <SafeImage
                src={COLLAGE_PHOTOS.rightBottom.src}
                alt={COLLAGE_PHOTOS.rightBottom.alt}
                fallbackLabel="Chilled Pours"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* Interactive 3-Pillar Feature Bar */}
        <div className="mt-10 sm:mt-12">
          <div className="mb-3">
            <PillarLineIcon icon={activePillar.icon} />
          </div>

          <div className="border-t border-[#1C2420]/20 pt-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="max-w-[460px]">
                <h3 className="font-display text-[22px] sm:text-[24px] font-extrabold uppercase tracking-[0.01em] text-[#1C2420] leading-none">
                  {activePillar.title}
                </h3>
                <p className="mt-2 text-[13px] sm:text-[14px] text-[#525B55] leading-relaxed">
                  {activePillar.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                {inactivePillars.map((pillar) => (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveId(pillar.id)}
                    className="font-display text-[20px] sm:text-[22px] font-bold uppercase tracking-[0.01em] text-[#1C2420]/55 hover:text-[#1C2420] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {pillar.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
