import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONTACT } from '../data/yycData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#09727B]/95 backdrop-blur-md border-b border-white/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4 sm:gap-6">
        {/* Left Navigation Links (Desktop) + Mobile Menu Trigger */}
        <div className="flex items-center gap-7 flex-1 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 text-[#F3EFE0] hover:bg-white/10 rounded transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#menu');
              }}
              className="text-[13px] font-medium text-[#F3EFE0]/90 hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Menu
            </a>
            <a
              href="#take-home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#take-home');
              }}
              className="text-[13px] font-medium text-[#F3EFE0]/90 hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Take Home
            </a>
            <a
              href="#locations"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#locations');
              }}
              className="text-[13px] font-medium text-[#F3EFE0]/90 hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Locations
            </a>
          </nav>
        </div>

        {/* Center Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="font-display text-[24px] sm:text-[28px] font-extrabold tracking-[0.02em] text-[#F3EFE0] leading-none whitespace-nowrap shrink-0"
        >
          YUM-YUM
        </a>

        {/* Right Actions */}
        <div className="flex items-center justify-end gap-5 flex-1 min-w-0">
          <a
            href="#event-space"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#event-space');
            }}
            className="hidden md:inline-block text-[13px] font-medium text-[#F3EFE0]/90 hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Event Space
          </a>

          <a
            href={`${BRAND_CONTACT.mailto}?subject=Enquiry%20%E2%80%94%20Yum-Yum%20Caf%C3%A9%20%26%20Pastries`}
            className="px-3.5 sm:px-4 py-1.5 text-[12px] font-semibold text-[#F3EFE0] border border-[#F3EFE0]/45 rounded-[3px] hover:bg-[#F3EFE0] hover:text-[#1C2420] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#065E68] border-t border-white/15 px-6 py-5 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {[
              { label: 'Why Yum-Yum', href: '#about' },
              { label: 'Menu Favourites', href: '#menu' },
              { label: 'Meet in Comfort', href: '#comfort' },
              { label: 'Take Home', href: '#take-home' },
              { label: 'How It Works', href: '#process' },
              { label: 'Gallery', href: '#gallery' },
              { label: '5 Lagos Outlets', href: '#locations' },
              { label: 'Event Space', href: '#event-space' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="py-3 text-[15px] font-medium text-[#F3EFE0]/95 hover:text-white border-b border-white/10 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href={`${BRAND_CONTACT.mailto}?subject=Enquiry%20%E2%80%94%20Yum-Yum%20Caf%C3%A9%20%26%20Pastries`}
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 px-4 text-center bg-[#1C2420] text-[#F3EFE0] text-sm font-semibold rounded-[3px]"
            >
              Email Yum-Yum
            </a>
            <a
              href={`${BRAND_CONTACT.mailto}?subject=Event%20Space%20Rental%20Enquiry`}
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 px-4 text-center border border-[#F3EFE0]/45 text-[#F3EFE0] text-sm font-semibold rounded-[3px]"
            >
              Book Event Space
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
