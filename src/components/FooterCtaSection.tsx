import { ArrowUpRight, Building2, Instagram, Mail, MapPin } from 'lucide-react';
import {
  BRAND_CONTACT,
  FOOTER_SIGNATURE_DRINK,
  OUTLET_LOCATIONS,
} from '../data/yycData';
import { SafeImage } from './SafeImage';

export function FooterCtaSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="contact" className="relative overflow-hidden">
      {/* 09 — TEAL CTA (Cream -> Mint -> Deep Teal Seamless Transition) */}
      <section className="yyc-cta-gradient pt-16 sm:pt-24 pb-28 sm:pb-36">
        <div className="max-w-[780px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#1C2420]/70 mb-3">
            09 — VISIT OR ENQUIRE
          </p>
          <h2 className="font-display font-extrabold uppercase text-[#1C2420] text-[clamp(3rem,6.5vw,5.4rem)] leading-[0.89] tracking-[-0.015em]">
            COME IN.
            <br />
            TAKE A BREATH
          </h2>
          <p className="mt-5 text-[14px] sm:text-[15px] leading-[1.6] text-[#1C2420]/80 max-w-[460px] mx-auto font-medium">
            Stop by any of our five Lagos outlets for coffee, pastries, cakes, and breakfast, or
            email us to book our event space.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`${BRAND_CONTACT.mailto}?subject=Hello%20Yum-Yum%20Caf%C3%A9%20%26%20Pastries`}
              className="px-6 py-3 bg-[#1C2420] text-[#F3EFE0] text-[13px] font-semibold rounded-[3px] hover:bg-[#2C3933] transition-colors whitespace-nowrap shrink-0"
            >
              Email Yum-Yum
            </a>
            <a
              href={`${BRAND_CONTACT.mailto}?subject=Event%20Space%20Enquiry%20(%E2%82%A630%2C000%E2%80%93%E2%82%A640%2C000%2Fhr)`}
              className="px-6 py-3 bg-transparent text-[#1C2420] text-[13px] font-semibold border border-[#1C2420]/45 rounded-[3px] hover:bg-[#1C2420]/10 transition-colors whitespace-nowrap shrink-0"
            >
              Book event space
            </a>
          </div>
        </div>
      </section>

      {/* Deep Ocean Teal Footer + Giant YUM-YUM Wordmark Showcase */}
      <footer className="bg-[#006E7E] text-[#F3EFE0] relative">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-16">
          {/* Top 3-Column Links & Direct Email Block */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/15">
            {/* Menu */}
            <div className="lg:col-span-3">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F3EFE0]/55 mb-4">
                Menu
              </p>
              <ul className="space-y-2.5 text-[13.5px] font-medium">
                {[
                  { label: 'Why Yum-Yum', href: '#about' },
                  { label: 'Menu Favourites', href: '#menu' },
                  { label: 'Take Home', href: '#take-home' },
                  { label: 'Locations', href: '#locations' },
                  { label: 'Event Space', href: '#event-space' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className="text-[#F3EFE0]/88 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5 Lagos Outlets */}
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F3EFE0]/55 mb-4">
                5 Lagos Outlets
              </p>
              <ul className="space-y-2.5 text-[13.5px] font-medium">
                {OUTLET_LOCATIONS.map((outlet) => (
                  <li key={outlet.id}>
                    <a
                      href="#locations"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#locations');
                      }}
                      className="text-[#F3EFE0]/88 hover:text-white transition-colors"
                    >
                      {outlet.name}
                      {outlet.note ? ' (Opened July 2026)' : ''}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact & Instagram */}
            <div className="sm:col-span-2 lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F3EFE0]/55 mb-4">
                Direct Enquiries
              </p>
              <p className="text-[13.5px] leading-relaxed text-[#F3EFE0]/85 max-w-[380px]">
                For pastry and cake orders, outlet enquiries, or event space rentals (
                {BRAND_CONTACT.eventRate}), write to us directly.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`${BRAND_CONTACT.mailto}?subject=Enquiry%20%E2%80%94%20Yum-Yum%20Caf%C3%A9%20%26%20Pastries`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[12.5px] font-semibold text-[#F3EFE0] border border-white/40 rounded-[3px] hover:bg-[#F3EFE0] hover:text-[#1C2420] transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{BRAND_CONTACT.email}</span>
                </a>
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[12.5px] font-semibold text-[#F3EFE0]/90 hover:text-white border border-white/20 rounded-[3px] hover:border-white/45 transition-colors whitespace-nowrap shrink-0"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{BRAND_CONTACT.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                </a>
              </div>
            </div>
          </div>

          {/* Middle Get in Touch 4-Column Factual Row */}
          <div className="py-10 border-b border-white/15">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F3EFE0]/55 mb-5">
              Get in Touch
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[13px] text-[#F3EFE0]/88">
              <div className="flex flex-col gap-2">
                <MapPin className="w-4 h-4 text-[#F3EFE0]/65" strokeWidth={1.6} />
                <p className="leading-relaxed">
                  {BRAND_CONTACT.city}
                  <br />
                  {BRAND_CONTACT.outletCount}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Mail className="w-4 h-4 text-[#F3EFE0]/65" strokeWidth={1.6} />
                <a
                  href={BRAND_CONTACT.mailto}
                  className="hover:text-white transition-colors break-all"
                >
                  {BRAND_CONTACT.email}
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <Instagram className="w-4 h-4 text-[#F3EFE0]/65" strokeWidth={1.6} />
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {BRAND_CONTACT.instagramHandle} · {BRAND_CONTACT.instagramFollowers}
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <Building2 className="w-4 h-4 text-[#F3EFE0]/65" strokeWidth={1.6} />
                <p className="tabular-nums">
                  Event Space: {BRAND_CONTACT.eventRate}
                  <br />
                  Team: {BRAND_CONTACT.teamSize}
                </p>
              </div>
            </div>
          </div>

          {/* Copyright & Demo Credit Row */}
          <div className="py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11.5px] text-[#F3EFE0]/65">
            <p>© 2026 Yum-Yum Café &amp; Pastries (YYC). {BRAND_CONTACT.city}.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span>Demo concept by Logicstac Studio</span>
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#F3EFE0] transition-colors"
              >
                Back to Top
              </a>
            </div>
          </div>
        </div>

        {/* Giant YUM-YUM Wordmark + Signature Layered Iced Drink Pedestal Showcase */}
        <div className="relative pt-6 sm:pt-10 overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-2 sm:px-6 text-center select-none pointer-events-none">
            <p
              aria-hidden="true"
              className="font-display font-extrabold uppercase yyc-wordmark-fade text-[clamp(4.4rem,20.5vw,21rem)] leading-[0.82] tracking-[-0.02em] whitespace-nowrap"
            >
              YUM-YUM
            </p>
          </div>

          {/* Sunlit Sandstone Tabletop + Pedestal Drink Composition Overlapping the Wordmark */}
          <div className="relative -mt-[11vw] sm:-mt-[12vw] lg:-mt-[150px] flex flex-col items-center">
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative w-[132px] sm:w-[164px] md:w-[186px] aspect-[3/4.2] rounded-t-[10px] rounded-b-[14px] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.42)] ring-1 ring-white/25 bg-[#D8A348]">
                <SafeImage
                  src={FOOTER_SIGNATURE_DRINK.src}
                  alt={FOOTER_SIGNATURE_DRINK.alt}
                  fallbackLabel="Yum-Yum Signature"
                  className="w-full h-full object-cover object-center scale-[1.06]"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(255,255,255,0.22) 0%, transparent 22%, transparent 82%, rgba(0,0,0,0.2) 100%)',
                  }}
                />
              </div>

              {/* Sculptural Dark-Chrome Pedestal Tray */}
              <div className="relative -mt-3 flex flex-col items-center" aria-hidden="true">
                <div
                  className="w-[240px] sm:w-[295px] md:w-[330px] h-[34px] sm:h-[40px] rounded-[50%] border border-white/30 shadow-[0_12px_25px_rgba(0,0,0,0.45)]"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 35%, #27586A 0%, #0D232E 58%, #071218 100%)',
                  }}
                />
                <div
                  className="w-[26px] sm:w-[30px] h-[30px] sm:h-[36px] -mt-2"
                  style={{
                    background:
                      'linear-gradient(90deg, #161412 0%, #8E745B 38%, #2B241E 75%, #0F0D0B 100%)',
                  }}
                />
                <div
                  className="w-[104px] sm:w-[126px] h-[16px] sm:h-[18px] rounded-[50%] -mt-1.5 shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
                  style={{
                    background:
                      'linear-gradient(180deg, #6E5844 0%, #241D17 65%, #120E0B 100%)',
                  }}
                />
              </div>
            </div>

            {/* Warm Sunlit Sandstone Table Surface with Dramatic Cast Shadow */}
            <div
              className="w-full h-[105px] sm:h-[130px] md:h-[148px] -mt-[54px] sm:-mt-[62px] relative"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0,110,126,0) 0%, #9E8F7B 18%, #D8BA97 45%, #CFA87E 78%, #B48960 100%)',
              }}
            >
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[34%] -translate-x-[35%] w-[260px] sm:w-[380px] md:w-[460px] h-[44px] sm:h-[54px] rounded-[50%] blur-[8px] opacity-65"
                style={{
                  background:
                    'radial-gradient(ellipse at 30% 50%, rgba(28,18,10,0.92) 0%, rgba(28,18,10,0.55) 55%, transparent 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
