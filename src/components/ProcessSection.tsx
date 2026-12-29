import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { getProcessSteps } from '../data/localizedData';

export function ProcessSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].process;
  const steps = getProcessSteps(lang);

  return (
    <section id="methode" className="bg-[#FAF9F6] py-20 md:py-24 border-b border-[#E5E0D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-wider text-[#9E7835] mb-3">
            {copy.eyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.15] font-medium text-[#0B1D36]">
            {copy.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {steps.map((step) => (
            <div key={step.index} className="pt-6 border-t border-[#C49E57]/70">
              <h3 className="font-serif text-2xl leading-snug font-medium text-[#0B1D36] mb-3">
                {step.title}
              </h3>
              <p className="text-sm leading-[1.7] text-[#465366]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
