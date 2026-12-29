import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { getCoreValues, getFounders } from '../data/localizedData';

export function AboutSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].about;
  const values = getCoreValues(lang);
  const founders = getFounders(lang);

  return (
    <section id="presentation" className="bg-[#FAF9F6] py-20 md:py-28 border-b border-[#E5E0D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-medium tracking-wider text-[#9E7835] mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.15] font-medium text-[#0B1D36] mb-6">
              {copy.title}
            </h2>
            <div className="h-px w-20 bg-[#C49E57] mb-6" aria-hidden="true" />
            <p className="text-sm leading-[1.75] text-[#465366] max-w-sm">
              {copy.sideNote}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="max-w-[68ch] space-y-6 text-[16px] leading-[1.8] text-[#223044]">
              <p className="drop-cap">
                <span className="font-semibold text-[#0B1D36]">{copy.leadLabel}</span>{' '}
                {copy.p1}
              </p>

              <p>{copy.p2}</p>

              <p>{copy.p3}</p>

              <blockquote className="my-10 py-7 border-y border-[#C49E57]/45">
                <p className="font-serif italic rtl:not-italic text-2xl md:text-[26px] leading-[1.45] text-[#0B1D36]">
                  {copy.quote}
                </p>
              </blockquote>

              <p>{copy.p4}</p>

              <p>{copy.p5}</p>

              <p className="font-medium text-[#0B1D36]">{copy.p6}</p>
            </div>

            <div className="mt-14 pt-10 border-t border-[#E5E0D5]">
              <p className="text-xs font-medium tracking-wider text-[#9E7835] mb-8">
                {copy.valuesEyebrow}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                {values.map((val) => (
                  <div key={val.index} className="pt-4 border-t border-[#C49E57]/40">
                    <h3 className="font-serif text-2xl font-medium text-[#0B1D36] mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm leading-[1.7] text-[#465366]">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14 pt-10 border-t border-[#C49E57]/55">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
                <p className="text-xs font-medium tracking-wider text-[#9E7835]">
                  {copy.foundersEyebrow}
                </p>
                <a
                  href="#associees"
                  className="text-xs font-medium text-[#0B1D36] border-b border-[#C49E57] pb-0.5 hover:text-[#9E7835] transition-colors"
                >
                  {copy.discoverProfiles}
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {founders.map((founder) => (
                  <a
                    key={founder.id}
                    href={`#partner-${founder.id}`}
                    className="block bg-[#0B1D36] text-[#FAF9F6] px-7 py-6 border border-[#C49E57]/35 hover:border-[#D7B97B] hover:bg-[#122A4C] transition-colors duration-150"
                  >
                    <h3 className="font-serif text-[26px] leading-snug font-medium text-[#FFFFFF] mb-1.5">
                      {founder.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#DEC285] mb-2">{founder.role}</p>
                    <p className="text-xs text-[#C6D1E0]">{founder.jurisdictions}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
