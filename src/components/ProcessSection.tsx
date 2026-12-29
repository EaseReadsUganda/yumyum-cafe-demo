import { BRAND_CONTACT, VISIT_STEPS, type VisitStep } from '../data/yycData';
import { SafeImage } from './SafeImage';

function StepLineArt({ icon }: { icon: VisitStep['icon'] }) {
  switch (icon) {
    case 'visit':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 text-[#1C2420]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M32 52s14-12 14-24a14 14 0 1 0-28 0c0 12 14 24 14 24Z" />
          <circle cx="32" cy="28" r="5" />
        </svg>
      );
    case 'choose':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 text-[#1C2420]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="15" y="14" width="34" height="36" rx="2" />
          <path d="M23 24h18" />
          <path d="M23 32h18" />
          <path d="M23 40h12" />
        </svg>
      );
    case 'order':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 text-[#1C2420]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 20h28l4 6v22a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V26l4-6Z" />
          <path d="M24 20v-3a8 8 0 0 1 16 0v3" />
          <path d="M14 28h36" />
        </svg>
      );
    case 'unwind':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 text-[#1C2420]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 28h36" />
          <path d="M20 28v20" />
          <path d="M44 28v20" />
          <path d="M24 22h16v6H24z" />
          <path d="M14 48h36" />
        </svg>
      );
    case 'enjoy':
      return (
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 sm:w-14 sm:h-14 text-[#1C2420]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 26h28v8a14 14 0 0 1-28 0v-8Z" />
          <path d="M42 28h5a4.5 4.5 0 0 1 0 9h-6" />
          <path d="M12 49h34" />
          <path d="M25 18c0-2 2-3 2-5" />
          <path d="M31 19c0-2 2-3 2-5" />
        </svg>
      );
  }
}

export function ProcessSection() {
  return (
    <section id="process" className="bg-[#F3EFE0] pt-10 sm:pt-14 pb-20 sm:pb-28">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-[540px] mx-auto">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#525B55] mb-3">
            05 — HOW IT WORKS
          </p>
          <h2 className="font-display font-extrabold uppercase text-[#1C2420] text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[0.92] tracking-[-0.01em]">
            CHOOSE, ORDER, ENJOY
          </h2>
          <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-[#525B55]">
            Whether you are stopping by for breakfast, grabbing pastries to go, or planning a
            private gathering, visiting Yum-Yum is straightforward and relaxed.
          </p>
        </div>

        {/* 5-Step Expanding & Tapering Editorial Timeline */}
        <div className="mt-14 sm:mt-16 flex flex-col gap-9 sm:gap-11">
          {VISIT_STEPS.map((step) => {
            const pairClasses =
              step.scale === 'sm'
                ? 'grid-cols-2 gap-3 max-w-[230px]'
                : step.scale === 'md'
                  ? 'grid-cols-2 gap-4 max-w-[440px]'
                  : 'grid-cols-2 gap-4 max-w-[540px]';

            const imgAspect =
              step.scale === 'sm'
                ? 'aspect-square'
                : step.scale === 'md'
                  ? 'aspect-[4/5]'
                  : 'aspect-[4/4.4]';

            return (
              <div
                key={step.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-center"
              >
                <div className="md:col-span-2 flex md:justify-end">
                  <StepLineArt icon={step.icon} />
                </div>

                <div className="md:col-span-7 flex justify-start">
                  <div className={`grid w-full ${pairClasses}`}>
                    {step.images.map((img, idx) => (
                      <div
                        key={img.src}
                        className={`overflow-hidden bg-[#E5E0CE] ${imgAspect} ${
                          step.scale === 'lg' && idx === 1 ? 'self-center aspect-[4/3.6]' : ''
                        }`}
                      >
                        <SafeImage
                          src={img.src}
                          alt={img.alt}
                          fallbackLabel={step.title}
                          className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-[18px] font-bold text-[#525B55] tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="font-display text-[24px] sm:text-[26px] font-extrabold uppercase tracking-[0.02em] text-[#1C2420] leading-none">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#525B55] max-w-[220px]">
                    {step.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Centered CTA Below Timeline */}
        <div className="mt-12 text-center">
          <a
            href={`${BRAND_CONTACT.mailto}?subject=Order%20%26%20Visit%20Enquiry%20%E2%80%94%20Yum-Yum`}
            className="inline-block px-6 py-3 bg-[#1C2420] text-[#F3EFE0] text-[13px] font-semibold rounded-[3px] hover:bg-[#2C3933] transition-colors whitespace-nowrap shrink-0"
          >
            Enquire via email
          </a>
        </div>
      </div>
    </section>
  );
}
