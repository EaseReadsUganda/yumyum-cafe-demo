import { BRAND_CONTACT, HERO_MEDIA } from '../data/yycData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative yyc-hero-gradient pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-16 lg:pb-20 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Left Editorial Headline Column */}
          <div className="lg:col-span-5 xl:col-span-5 pb-2 lg:pb-14 z-10 min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#1C2420]/75 mb-4">
              YUM-YUM CAFÉ &amp; PASTRIES · LAGOS
            </p>

            <h1 className="font-display font-extrabold uppercase text-[#1C2420] text-[clamp(3.4rem,13.5vw,7.2rem)] sm:text-[clamp(4.2rem,8.4vw,7.4rem)] leading-[0.87] tracking-[-0.015em] text-balance break-words">
              YUM-YUM
              <br />
              CAFÉ &amp;
              <br />
              PASTRIES
            </h1>

            <p className="mt-5 sm:mt-6 max-w-[350px] text-[14px] sm:text-[15px] leading-[1.55] text-[#1C2420]/80 font-medium">
              A Lagos café and pastries chain serving freshly baked pastries, cakes, breakfast, and
              coffee across five outlets.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`${BRAND_CONTACT.mailto}?subject=Enquiry%20%E2%80%94%20Yum-Yum%20Caf%C3%A9%20%26%20Pastries`}
                className="px-6 py-3 bg-[#1C2420] text-[#F3EFE0] text-[13px] font-semibold rounded-[3px] hover:bg-[#2C3933] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0"
              >
                Contact Yum-Yum
              </a>

              <a
                href="#locations"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#locations');
                }}
                className="px-6 py-3 bg-[#F3EFE0]/90 text-[#1C2420] text-[13px] font-semibold border border-[#1C2420]/20 rounded-[3px] hover:bg-[#F3EFE0] hover:border-[#1C2420]/45 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0"
              >
                View 5 Lagos outlets
              </a>
            </div>
          </div>

          {/* Right Lifestyle Visual + Lime Scalloped Seal */}
          <div className="lg:col-span-7 xl:col-span-7 relative flex justify-end min-w-0">
            {/* Floating Scalloped Lime Stamp Badge (positioned safely inside viewport on mobile) */}
            <div
              className="absolute top-3 right-3 sm:-top-6 sm:right-auto sm:left-12 lg:left-24 z-20 w-20 h-20 sm:w-28 sm:h-28 pointer-events-none select-none"
              aria-hidden="true"
            >
              <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
                <path
                  d="M60 4 L68 11 L79 8 L84 18 L95 19 L97 30 L107 35 L105 46 L113 54 L108 64 L113 74 L104 82 L105 93 L94 97 L91 107 L80 107 L73 115 L63 112 L54 117 L46 110 L35 113 L30 103 L19 102 L17 91 L7 86 L9 75 L1 67 L6 57 L1 47 L10 39 L9 28 L20 24 L23 14 L34 14 L41 6 L51 9 Z"
                  fill="#C4DF3D"
                />
                <g className="animate-slow-spin origin-center">
                  <defs>
                    <path
                      id="yycSealCircle"
                      d="M 60, 60 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="#1C2420"
                    fontSize="8.6"
                    fontWeight="800"
                    letterSpacing="2"
                    fontFamily="Barlow Condensed, sans-serif"
                  >
                    <textPath href="#yycSealCircle" startOffset="0%">
                      YUM-YUM · LAGOS · CAFÉ &amp; PASTRIES ·
                    </textPath>
                  </text>
                </g>
                <g transform="translate(60 60)">
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="11"
                    ry="14"
                    transform="rotate(-24)"
                    fill="none"
                    stroke="#1C2420"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M -3 -11 C 2 -4, -2 4, 3 11"
                    fill="none"
                    stroke="#1C2420"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>

            {/* Framed Editorial Hero Photo */}
            <div className="relative w-full max-w-[760px] aspect-[4/3] sm:aspect-[16/10.5] overflow-hidden rounded-t-[6px] shadow-[0_24px_60px_rgba(9,62,68,0.18)]">
              <SafeImage
                src={HERO_MEDIA.lifestylePortrait}
                alt={HERO_MEDIA.alt}
                loading="eager"
                fallbackLabel="YUM-YUM LAGOS"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(9,114,123,0.18) 0%, rgba(9,114,123,0) 35%, rgba(243,239,224,0) 76%, rgba(243,239,224,0.88) 100%)',
                }}
              />
              <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 bg-[#F3EFE0]/92 backdrop-blur-sm px-3.5 py-2 rounded-[3px] border border-[#1C2420]/10">
                <span className="font-display text-sm font-extrabold tracking-[0.06em] text-[#1C2420]">
                  YYC
                </span>
                <span className="ml-2 text-[11px] text-[#525B55] font-medium">
                  5 Outlets · Lagos, Nigeria
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
