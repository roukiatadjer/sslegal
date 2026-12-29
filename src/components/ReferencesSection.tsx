import { useState } from 'react';
import { type ReferenceJurisdiction } from '../data/firmData';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import {
  getClientSectors,
  getJurisdictionBadgeLabel,
  getReferenceMandates,
} from '../data/localizedData';

export function ReferencesSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].references;
  const mandates = getReferenceMandates(lang);
  const sectors = getClientSectors(lang);

  const [filter, setFilter] = useState<ReferenceJurisdiction>('all');

  const visibleMandates =
    filter === 'all'
      ? mandates
      : mandates.filter((m) => m.jurisdiction === filter);

  return (
    <section
      id="references"
      className="bg-[#FAF9F6] py-20 md:py-28 border-b border-[#E5E0D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E5E0D5]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#9E7835] mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] font-medium text-[#0B1D36]">
              {copy.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={copy.tablistAria}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] shrink-0"
          >
            {copy.filters.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0B1D36] text-[#FAF9F6]'
                      : 'text-[#465366] hover:text-[#0B1D36]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-12 pb-16 border-b border-[#E5E0D5]">
          {visibleMandates.map((mandate) => (
            <article
              key={mandate.id}
              className="flex flex-col justify-between pt-6 border-t border-[#C49E57]/45"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#465366] mb-4">
                  <span className="font-medium text-[#9E7835]">
                    {getJurisdictionBadgeLabel(mandate.jurisdiction, lang)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{mandate.domain}</span>
                </div>

                <h3 className="font-serif text-[25px] leading-[1.25] font-medium text-[#0B1D36] mb-3">
                  {mandate.title}
                </h3>

                <p className="text-sm leading-[1.7] text-[#465366] mb-5">
                  {mandate.description}
                </p>
              </div>

              <p className="text-xs font-medium text-[#0B1D36] pt-4 border-t border-[#E5E0D5]">
                {copy.sectorPrefix} {mandate.sector}
              </p>
            </article>
          ))}
        </div>

        <div className="pt-14">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-10">
            <h3 className="font-serif text-2xl md:text-3xl font-medium text-[#0B1D36]">
              {copy.sectorsHeading}
            </h3>
            <p className="text-xs text-[#465366]">
              {copy.anonymizedNote}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sectors.map((sector) => (
              <div key={sector.index} className="pt-5 border-t border-[#C49E57]/65">
                <h4 className="font-sans text-sm font-semibold text-[#0B1D36] mb-2">
                  {sector.title}
                </h4>
                <p className="text-sm leading-[1.65] text-[#465366]">
                  {sector.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
