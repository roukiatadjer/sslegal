import { Calendar } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { getFounders } from '../data/localizedData';

interface PartnersSectionProps {
  onBookWithPartner: (partnerId: string) => void;
}

export function PartnersSection({ onBookWithPartner }: PartnersSectionProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].partners;
  const founders = getFounders(lang);

  return (
    <section
      id="associees"
      className="bg-[#FFFFFF] py-20 md:py-24 border-b border-[#E5E0D5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E0D5]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#9E7835] mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.9rem)] leading-[1.15] font-medium text-[#0B1D36]">
              {copy.title}
            </h2>
          </div>
          <p className="text-sm leading-[1.7] text-[#465366] max-w-md">
            {copy.intro}
          </p>
        </div>

        <div className="divide-y divide-[#E5E0D5]">
          {founders.map((partner, idx) => (
            <article
              id={`partner-${partner.id}`}
              key={partner.id}
              className="py-12 md:py-14 first:pt-12 last:pb-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-24"
            >
              {/* Left / Identity rail */}
              <div className="lg:col-span-4 bg-[#FAF9F6] border border-[#C49E57]/45 p-6 sm:p-7 flex flex-col justify-between gap-7">
                <div>
                  <div className="flex items-start gap-4 pb-5 mb-5 border-b border-[#E5E0D5]">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 bg-[#0B1D36] border border-[#C49E57]/60 flex items-center justify-center shrink-0"
                    >
                      <span
                        className="font-serif text-xl font-medium tracking-wider text-[#EDE0C4]"
                        dir="ltr"
                      >
                        {partner.monogram}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-wider text-[#9E7835] tabular-nums mb-1" dir="ltr">
                        0{idx + 1}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-[26px] leading-[1.18] font-medium text-[#0B1D36]">
                        {partner.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm font-medium leading-relaxed text-[#9E7835] mb-3">
                    {partner.role}
                  </p>

                  <div className="space-y-1 text-xs text-[#465366] mb-6">
                    <p>{partner.jurisdictions}</p>
                    <p className="text-[#0B1D36]/80">{partner.languages}</p>
                  </div>

                  <div className="pt-5 border-t border-[#E5E0D5]">
                    <p className="text-[11px] font-semibold tracking-wider text-[#9E7835] mb-3">
                      {copy.focusLabel}
                    </p>
                    <ul className="space-y-2">
                      {partner.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2.5 text-[13px] leading-snug text-[#0B1D36]"
                        >
                          <span
                            className="h-px w-3 bg-[#C49E57] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E5E0D5] flex flex-col items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => onBookWithPartner(partner.id)}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-sm font-medium text-[#FAF9F6] bg-[#0B1D36] hover:bg-[#122A4C] border border-[#C49E57]/40 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#D7B97B]" aria-hidden="true" />
                    <span>{copy.bookBtn}</span>
                  </button>
                  <span className="text-xs text-[#465366] self-center">
                    {copy.confidentialNote}
                  </span>
                </div>
              </div>

              {/* Right / Full biography */}
              <div className="lg:col-span-8 lg:pt-1">
                <div className="max-w-[68ch] space-y-5 text-[15.5px] leading-[1.82] text-[#223044]">
                  {partner.bio.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className={
                        pIdx === 0
                          ? 'text-[16.5px] leading-[1.78] text-[#0B1D36] font-medium'
                          : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  ))}

                  {partner.commitment && (
                    <div className="mt-7 pt-5 pb-5 ps-5 pe-4 border-s-2 border-[#C49E57] bg-[#FAF9F6]">
                      {partner.commitmentLabel && (
                        <p className="text-xs font-semibold tracking-wider text-[#9E7835] mb-1.5">
                          {partner.commitmentLabel}
                        </p>
                      )}
                      <p className="font-serif italic rtl:not-italic text-xl leading-[1.5] text-[#0B1D36]">
                        {partner.commitment}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
