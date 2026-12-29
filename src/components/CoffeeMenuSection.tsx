import { MENU_FAVOURITES, type MenuFavourite } from '../data/yycData';
import { SafeImage } from './SafeImage';

interface CoffeeMenuSectionProps {
  onSelectItem: (item: MenuFavourite) => void;
}

export function CoffeeMenuSection({ onSelectItem }: CoffeeMenuSectionProps) {
  return (
    <section id="menu" className="bg-[#F3EFE0] pt-12 sm:pt-16 pb-20 sm:pb-28">
      {/* Centered Section Header */}
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 text-center">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#525B55] mb-3">
          02 — MENU FAVOURITES
        </p>
        <h2 className="font-display font-extrabold uppercase text-[#1C2420] text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[0.92] tracking-[-0.01em] text-balance">
          CAFÉ &amp; PASTRY FAVOURITES
        </h2>
        <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-[#525B55] max-w-[480px] mx-auto">
          From hot and chilled coffee to freshly baked pastries, cakes, and hearty breakfast
          plates—everyday favourites made to enjoy in-store or to go.
        </p>
      </div>

      {/* Full-Width 5-Card Horizontal Row (No Prices) */}
      <div className="mt-12 sm:mt-14 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex lg:grid lg:grid-cols-5 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory no-scrollbar">
          {MENU_FAVOURITES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item)}
              className="group text-left shrink-0 w-[72vw] sm:w-[42vw] lg:w-auto snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006E7E] cursor-pointer"
            >
              <div
                className="aspect-[4/4.9] overflow-hidden mb-3.5"
                style={{ backgroundColor: item.backdrop }}
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  fallbackLabel={item.name}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
              </div>

              <div className="border-t border-[#1C2420]/18 pt-2.5">
                <span className="text-[11px] font-medium text-[#525B55] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-1 font-display text-[22px] sm:text-[24px] font-extrabold uppercase tracking-[0.01em] text-[#1C2420] leading-tight group-hover:text-[#006E7E] transition-colors">
                  {item.name}
                </h3>
                <p className="mt-1 text-[12.5px] leading-[1.45] text-[#525B55]">
                  {item.shortDesc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
