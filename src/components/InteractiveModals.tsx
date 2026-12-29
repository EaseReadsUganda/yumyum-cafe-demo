import { useEffect } from 'react';
import { Mail, X } from 'lucide-react';
import { BRAND_CONTACT, type MenuFavourite } from '../data/yycData';
import { SafeImage } from './SafeImage';

interface MenuDetailModalProps {
  item: MenuFavourite | null;
  onClose: () => void;
}

export function MenuDetailModal({ item, onClose }: MenuDetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const scrollToLocations = () => {
    onClose();
    document.querySelector('#locations')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101815]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[620px] bg-[#F3EFE0] text-[#1C2420] border border-[#1C2420]/15 shadow-2xl grid grid-cols-1 sm:grid-cols-12 overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close item details"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 inline-flex items-center justify-center bg-[#F3EFE0]/90 text-[#1C2420] hover:bg-white rounded-[3px] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div
          className="sm:col-span-5 aspect-[4/3] sm:aspect-auto"
          style={{ backgroundColor: item.backdrop }}
        >
          <SafeImage src={item.image} alt={item.alt} className="w-full h-full object-cover" />
        </div>

        <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#525B55] tabular-nums">
              {item.index} · {item.category}
            </p>
            <h3
              id="menu-modal-title"
              className="mt-1.5 font-display text-4xl font-extrabold uppercase leading-none"
            >
              {item.name}
            </h3>
            <p className="mt-3.5 text-[13.5px] leading-[1.6] text-[#525B55]">{item.longDesc}</p>

            <div className="mt-4 pt-3.5 border-t border-[#1C2420]/12">
              <p className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#525B55]">
                Availability
              </p>
              <p className="mt-1 text-[13px] font-medium text-[#1C2420]">
                Served across our 5 Yum-Yum outlets in Lagos, Nigeria.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`${BRAND_CONTACT.mailto}?subject=${encodeURIComponent(`Menu Enquiry — ${item.name}`)}`}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1C2420] text-[#F3EFE0] text-[12.5px] font-semibold rounded-[3px] hover:bg-[#006E7E] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Enquire via email</span>
            </a>
            <button
              type="button"
              onClick={scrollToLocations}
              className="py-2.5 px-4 border border-[#1C2420]/25 text-[12.5px] font-semibold rounded-[3px] hover:bg-[#1C2420]/5 transition-colors whitespace-nowrap cursor-pointer"
            >
              See outlets
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
