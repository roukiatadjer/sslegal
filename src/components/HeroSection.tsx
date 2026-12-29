import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { FIRM_IMAGES } from '../data/firmData';
import { UI_COPY } from '../data/uiCopy';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRequestConsultation: () => void;
}

export function HeroSection({ onRequestConsultation }: HeroSectionProps) {
  const { lang, setLang } = useLanguage();
  const copy = UI_COPY[lang].hero;

  return (
    <section id="accueil" className="bg-[#0B1D36] text-[#FAF9F6] border-b border-[#1B3B66]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-10 md:pt-16 pb-12 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs md:text-sm font-medium tracking-wider text-[#D7B97B] mb-5">
                {copy.eyebrow}
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,4.4vw,3.9rem)] leading-[1.08] font-medium tracking-tight text-[#FFFFFF] mb-6">
                {copy.title}
              </h1>

              <p className="text-base md:text-[17px] leading-[1.7] text-[#D1DAE6] max-w-xl mb-9">
                {copy.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-5 sm:gap-6">
                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#0B1D36] bg-[#C49E57] hover:bg-[#D7B97B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{copy.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>

                <a
                  href="#competences"
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#EDE0C4] border-b border-[#C49E57] hover:text-[#FFFFFF] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{copy.ctaSecondary}</span>
                  <ArrowDownRight className="w-4 h-4 rtl:rotate-90" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-10 mt-10 border-t border-[#1B3B66] hidden lg:flex items-center justify-between text-xs text-[#C6D1E0]">
              <span>{copy.valuesStrip}</span>
              <span className="inline-flex items-center gap-1.5 tabular-nums" dir="ltr">
                {(['fr', 'en', 'ar'] as const).map((code, idx) => (
                  <span key={code} className="inline-flex items-center gap-1.5">
                    {idx > 0 && <span className="text-[#465366]">/</span>}
                    <button
                      type="button"
                      onClick={() => setLang(code)}
                      className={`uppercase transition-colors cursor-pointer ${
                        lang === code
                          ? 'text-[#D7B97B] font-semibold'
                          : 'text-[#A8B7CC] hover:text-[#FFFFFF]'
                      }`}
                    >
                      {code}
                    </button>
                  </span>
                ))}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="relative overflow-hidden bg-[#071222] border border-[#C49E57]/30 aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[430px]">
              <ResilientImage
                src={FIRM_IMAGES.hero}
                alt={copy.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#1B3B66] bg-[#071222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-[#1B3B66]">
            {copy.markers.map((item, idx) => (
              <div
                key={item.label}
                className={`py-6 ${
                  idx % 2 === 1 ? 'ps-5 md:ps-8 border-s border-[#1B3B66] lg:border-s' : 'pe-5 md:pe-8'
                } ${
                  idx >= 1 ? 'lg:border-s lg:border-[#1B3B66]' : 'lg:border-s-0'
                } ${idx >= 1 && idx < 3 ? 'lg:px-8' : ''} ${idx === 0 ? 'lg:ps-0' : ''} ${
                  idx === 3 ? 'lg:pe-0 lg:ps-8' : ''
                }`}
              >
                <div className="mb-1.5">
                  <span className="text-xs font-medium text-[#D7B97B]">
                    {item.label}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#FFFFFF] leading-snug">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
