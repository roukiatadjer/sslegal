import { useState } from 'react';
import { FIRM_IMAGES } from '../data/firmData';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { getJurisdictions } from '../data/localizedData';
import { ResilientImage } from './ResilientImage';

export function DualJurisdictionSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].dual;
  const jurisdictions = getJurisdictions(lang);

  const [activeId, setActiveId] = useState<'algerie' | 'canada' | 'transfrontalier'>(
    'transfrontalier'
  );

  const active =
    jurisdictions.find((item) => item.id === activeId) ?? jurisdictions[0];

  return (
    <section
      id="algerie-canada"
      className="bg-[#0B1D36] text-[#FAF9F6] py-20 md:py-28 border-b border-[#1B3B66]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#1B3B66]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#D7B97B] mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] font-medium text-[#FFFFFF]">
              {copy.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={copy.tablistAria}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#071222] border border-[#1B3B66] shrink-0"
          >
            {jurisdictions.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`px-3.5 sm:px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#C49E57] text-[#0B1D36]'
                      : 'text-[#CBD5E1] hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#D7B97B] mb-3">
                {active.eyebrow}
              </p>
              <h3 className="font-serif text-3xl md:text-[34px] leading-[1.2] font-medium text-[#FFFFFF] mb-5">
                {active.title}
              </h3>
              <p className="text-base leading-[1.72] text-[#D1DAE6] max-w-[60ch] mb-10">
                {active.description}
              </p>
            </div>

            <div className="divide-y divide-[#1B3B66] border-y border-[#1B3B66]">
              {active.points.map((point) => (
                <div key={point.title} className="py-5">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="h-px w-3 bg-[#D7B97B] shrink-0" aria-hidden="true" />
                    <h4 className="font-sans text-sm font-semibold tracking-wide text-[#FFFFFF]">
                      {point.title}
                    </h4>
                  </div>
                  <p className="ps-6 text-sm leading-[1.65] text-[#C6D1E0]">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            {active.id === 'transfrontalier' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full min-h-[360px]">
                <div className="overflow-hidden bg-[#071222] border border-[#C49E57]/30 aspect-[4/3] sm:aspect-auto sm:h-full">
                  <ResilientImage
                    src={FIRM_IMAGES.algiers}
                    alt={copy.algiersAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="overflow-hidden bg-[#071222] border border-[#C49E57]/30 aspect-[4/3] sm:aspect-auto sm:h-full">
                  <ResilientImage
                    src={FIRM_IMAGES.canada}
                    alt={copy.canadaAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden bg-[#071222] border border-[#C49E57]/30 aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[380px]">
                <ResilientImage
                  src={active.image}
                  alt={active.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
