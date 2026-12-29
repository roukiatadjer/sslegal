import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { type PracticeCategory } from '../data/firmData';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { getPracticeAreas, getPracticeCategories } from '../data/localizedData';
import { ResilientImage } from './ResilientImage';

interface PracticeAreasSectionProps {
  onSelectDomainForContact: (domainId: string) => void;
}

export function PracticeAreasSection({
  onSelectDomainForContact,
}: PracticeAreasSectionProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].practices;
  const practiceAreas = getPracticeAreas(lang);
  const practiceCategories = getPracticeCategories(lang);

  const [activeCategory, setActiveCategory] = useState<PracticeCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(practiceAreas[0].id);

  const filteredAreas =
    activeCategory === 'all'
      ? practiceAreas
      : practiceAreas.filter((area) => area.category === activeCategory);

  const selectedArea =
    practiceAreas.find((area) => area.id === selectedId) ?? practiceAreas[0];

  const handleCategoryChange = (category: PracticeCategory) => {
    setActiveCategory(category);
    const nextList =
      category === 'all'
        ? practiceAreas
        : practiceAreas.filter((area) => area.category === category);
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleSelectCard = (id: string) => {
    setSelectedId(id);
    const panel = document.getElementById('competence-detail');
    if (panel) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section
      id="competences"
      className="bg-[#FFFFFF] py-20 md:py-28 border-b border-[#E5E0D5]"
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
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF9F6] border border-[#E5E0D5] shrink-0"
          >
            {practiceCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0B1D36] text-[#FAF9F6]'
                      : 'text-[#465366] hover:text-[#0B1D36]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 pt-12">
          {filteredAreas.map((area, index) => {
            const isSelected = area.id === selectedArea.id;
            const spanClass =
              activeCategory === 'all'
                ? index < 3
                  ? 'lg:col-span-4'
                  : 'lg:col-span-3'
                : filteredAreas.length === 2
                  ? 'lg:col-span-6'
                  : 'lg:col-span-4';

            return (
              <button
                key={area.id}
                type="button"
                onClick={() => handleSelectCard(area.id)}
                className={`${spanClass} group text-start flex flex-col cursor-pointer`}
              >
                <div
                  className={`w-full aspect-[4/3] overflow-hidden bg-[#0B1D36] mb-4 border transition-colors duration-150 ${
                    isSelected
                      ? area.id === 'construction'
                        ? 'border-[#0B1D36]'
                        : 'border-[#C49E57]'
                      : 'border-[#E5E0D5]'
                  }`}
                >
                  <ResilientImage
                    src={area.image}
                    alt={area.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div
                  className={`text-xs font-medium mb-1.5 truncate ${
                    area.id === 'construction' ? 'text-[#1B3B66]' : 'text-[#9E7835]'
                  }`}
                >
                  {area.categoryLabel}
                </div>

                <h3
                  className={`font-serif text-2xl leading-snug font-medium mb-2 transition-colors duration-150 ${
                    area.id === 'construction'
                      ? 'text-[#0B1D36] group-hover:text-[#1B3B66]'
                      : isSelected
                        ? 'text-[#9E7835]'
                        : 'text-[#0B1D36] group-hover:text-[#9E7835]'
                  }`}
                >
                  {area.title}
                </h3>

                <p className="text-sm leading-[1.6] text-[#465366] line-clamp-2">
                  {area.summary}
                </p>

                <span
                  className={`mt-4 inline-block h-px w-full transition-colors duration-150 ${
                    isSelected
                      ? area.id === 'construction'
                        ? 'bg-[#0B1D36]'
                        : 'bg-[#C49E57]'
                      : 'bg-[#E5E0D5] group-hover:bg-[#C49E57]/70'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div
          id="competence-detail"
          className="mt-14 bg-[#FAF9F6] border border-[#C49E57]/45 p-6 sm:p-8 md:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#465366] mb-4">
                <span
                  className={`font-medium ${
                    selectedArea.id === 'construction'
                      ? 'text-[#1B3B66]'
                      : 'text-[#9E7835]'
                  }`}
                >
                  {selectedArea.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{copy.jurisdictionTag}</span>
              </div>

              <h3 className="font-serif text-3xl md:text-[38px] leading-[1.15] font-medium text-[#0B1D36] mb-5">
                {selectedArea.title}
              </h3>

              <p className="text-[15px] leading-[1.74] text-[#223044] mb-8">
                {selectedArea.description}
              </p>

              <button
                type="button"
                onClick={() => onSelectDomainForContact(selectedArea.id)}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#FAF9F6] bg-[#0B1D36] hover:bg-[#122A4C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.discussBtn}</span>
                <ArrowRight
                  className="w-4 h-4 text-[#D7B97B] rtl:rotate-180"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="lg:col-span-7 lg:ps-10 lg:border-s lg:border-[#E5E0D5]">
              <h4 className="font-sans text-xs font-semibold tracking-wider text-[#9E7835] mb-5">
                {copy.interventionsTitle}
              </h4>
              <ul className="space-y-4 mb-8">
                {selectedArea.interventions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-[1.68] text-[#223044]"
                  >
                    <span
                      className="h-px w-3 bg-[#C49E57] mt-[0.72rem] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E5E0D5]">
                <div>
                  <p className="text-xs font-medium text-[#9E7835] mb-1.5">
                    {copy.crossBorderTitle}
                  </p>
                  <p className="text-sm leading-relaxed text-[#465366]">
                    {selectedArea.jurisdictionNote}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#9E7835] mb-1.5">
                    {copy.clientsTitle}
                  </p>
                  <p className="text-sm leading-relaxed text-[#465366]">
                    {selectedArea.typicalClients}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
