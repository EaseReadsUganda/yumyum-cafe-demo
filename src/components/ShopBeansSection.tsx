import { Mail } from 'lucide-react';
import { BRAND_CONTACT, TAKE_HOME_ITEMS } from '../data/yycData';
import { SafeImage } from './SafeImage';

export function ShopBeansSection() {
  return (
    <section id="take-home" className="bg-[#F3EFE0] pt-20 sm:pt-28 pb-20 sm:pb-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 xl:col-span-3 lg:pt-2">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#525B55] mb-3">
              04 — TAKE HOME
            </p>
            <h2 className="font-display font-extrabold uppercase text-[#1C2420] text-[clamp(2.8rem,5.2vw,4.4rem)] leading-[0.89] tracking-[-0.01em]">
              TAKE YUM-YUM
              <br />
              HOME
            </h2>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#525B55] max-w-[270px]">
              Freshly baked pastries, celebration cakes, and breakfast trays prepared to enjoy at
              home, at the office, or with family across Lagos.
            </p>
            <div className="mt-6">
              <a
                href={`${BRAND_CONTACT.mailto}?subject=Take-Home%20Pastry%20%26%20Cake%20Enquiry`}
                className="inline-block px-5 py-2.5 bg-[#1C2420] text-[#F3EFE0] text-[12.5px] font-semibold rounded-[3px] hover:bg-[#2C3933] transition-colors whitespace-nowrap shrink-0"
              >
                Order via email
              </a>
            </div>
          </div>

          {/* Right 3-Column Take-Home Pastries & Cakes Grid (No Prices) */}
          <div className="lg:col-span-8 xl:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TAKE_HOME_ITEMS.map((item) => (
              <article
                key={item.id}
                className="group bg-[#FAF8F2] border border-[#1C2420]/10 flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Color-Blocked Editorial Studio Image */}
                <div
                  className="relative aspect-[4/4.6] overflow-hidden"
                  style={{ backgroundColor: item.accentBg }}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover opacity-92 group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `linear-gradient(180deg, ${item.accentBg}55 0%, transparent 48%, rgba(28,36,32,0.18) 100%)`,
                    }}
                  />
                  {/* Minimalist Bakery Box Label Card */}
                  <div className="absolute bottom-4 right-4 bg-[#F7F5EE] px-3 py-2.5 shadow-md border border-[#1C2420]/10 w-[112px] text-center">
                    <p className="font-display text-[17px] font-extrabold tracking-[0.03em] text-[#1C2420] leading-none">
                      {item.cardHeadline}
                    </p>
                    <p className="mt-1 text-[8.5px] font-semibold tracking-[0.12em] uppercase text-[#525B55] leading-tight">
                      {item.cardSubline}
                    </p>
                    <div className="mt-1.5 h-[1px] w-8 mx-auto bg-[#1C2420]/20" />
                    <p className="mt-1 text-[8px] font-medium text-[#525B55]">LAGOS</p>
                  </div>
                </div>

                {/* Crisp White Lower Metadata Block */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <p className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#525B55]">
                      {item.categoryLabel} <span aria-hidden="true">·</span> {item.badgeTag}
                    </p>
                    <h3 className="mt-1.5 font-display text-[22px] font-extrabold uppercase tracking-[0.01em] text-[#1C2420] leading-tight">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#525B55]">{item.summary}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#1C2420]/10 flex items-center justify-between gap-3">
                    <span className="text-[12px] font-medium text-[#525B55]">
                      Available in Lagos
                    </span>
                    <a
                      href={`${BRAND_CONTACT.mailto}?subject=${encodeURIComponent(item.mailtoSubject)}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold rounded-[3px] bg-[#1C2420] text-[#F3EFE0] hover:bg-[#006E7E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
