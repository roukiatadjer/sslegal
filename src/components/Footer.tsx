import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { getPracticeAreas } from '../data/localizedData';

interface FooterProps {
  onSelectDomain: (domainId: string) => void;
}

type LegalModalType = 'mentions' | 'confidentialite' | null;

export function Footer({ onSelectDomain }: FooterProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].footer;
  const nav = UI_COPY[lang].nav;
  const practiceAreas = getPracticeAreas(lang);

  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    if (legalModal) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [legalModal]);

  return (
    <footer className="bg-[#071222] text-[#C6D1E0] pt-16 pb-10 border-t border-[#C49E57]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#1B3B66]">
          <div className="lg:col-span-4">
            <a
              href="#accueil"
              dir="ltr"
              className="font-serif text-2xl font-semibold text-[#EDE0C4] tracking-tight inline-block mb-4"
            >
              S&amp;S Legal Conseil
            </a>
            <p className="text-sm leading-[1.7] text-[#A8B7CC] max-w-xs mb-5">
              {copy.tagline}
            </p>
            <p className="text-xs text-[#D7B97B]">{copy.locations}</p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#D7B97B] mb-4">
              {copy.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#accueil" className="hover:text-[#FFFFFF] transition-colors">
                  {nav.home}
                </a>
              </li>
              <li>
                <a href="#presentation" className="hover:text-[#FFFFFF] transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#associees" className="hover:text-[#FFFFFF] transition-colors">
                  {copy.partnersLink}
                </a>
              </li>
              <li>
                <a href="#competences" className="hover:text-[#FFFFFF] transition-colors">
                  {nav.competences}
                </a>
              </li>
              <li>
                <a href="#references" className="hover:text-[#FFFFFF] transition-colors">
                  {nav.references}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FFFFFF] transition-colors">
                  {copy.appointmentLink}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#D7B97B] mb-4">
              {copy.expertiseTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {practiceAreas.map((area) => (
                <li key={area.id}>
                  <button
                    type="button"
                    onClick={() => onSelectDomain(area.id)}
                    className="text-start hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    {area.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#D7B97B] mb-4">
              {copy.contactTitle}
            </h3>
            <div className="space-y-4 text-sm text-[#A8B7CC]">
              <div className="space-y-1.5">
                <p className="text-[#FFFFFF] font-medium">{copy.algiersCity}</p>
                <p className="text-[#FFFFFF] font-medium">{copy.montrealCity}</p>
              </div>
              <div className="pt-3 border-t border-[#1B3B66] space-y-1">
                <p>
                  <a
                    href="tel:+15147583615"
                    dir="ltr"
                    className="tabular-nums text-[#EDE0C4] hover:text-[#D7B97B] transition-colors inline-block"
                  >
                    +1(514)758-3615
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:ss-legalconseil@gmail.com"
                    dir="ltr"
                    className="hover:text-[#FFFFFF] transition-colors inline-block break-all"
                  >
                    ss-legalconseil@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9AA8BA]">
          <p>
            © <span className="tabular-nums">{new Date().getFullYear()}</span> {copy.rights}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('mentions')}
              className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              {copy.legalNotice}
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('confidentialite')}
              className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              {copy.privacy}
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09131F]/80 backdrop-blur-[2px]"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-[#FFFFFF] text-[#111C2A] w-full max-w-xl border border-[#E2E5E9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 sm:px-7 py-5 border-b border-[#E2E5E9] flex items-center justify-between gap-4">
              <h3 className="font-serif text-2xl font-medium text-[#0F1D2E]">
                {legalModal === 'mentions' ? copy.legalModalTitle : copy.privacyModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label={copy.closeAria}
                className="w-9 h-9 inline-flex items-center justify-center text-[#4A5564] hover:text-[#0F1D2E] hover:bg-[#F1F3F5] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 sm:px-7 py-6 space-y-4 text-sm leading-[1.7] text-[#4A5564]">
              {legalModal === 'mentions' ? (
                copy.legalParagraphs.map((p) => <p key={p}>{p}</p>)
              ) : (
                <p>
                  {copy.privacyParagraphs.before}
                  <a
                    href="mailto:ss-legalconseil@gmail.com"
                    dir="ltr"
                    className="text-[#0F1D2E] underline decoration-[#D5D9DF] underline-offset-4"
                  >
                    ss-legalconseil@gmail.com
                  </a>
                  {copy.privacyParagraphs.after}
                </p>
              )}
            </div>
            <div className="px-6 sm:px-7 py-4 border-t border-[#E2E5E9] flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2 text-sm font-medium text-white bg-[#0F1D2E] hover:bg-[#172A40] cursor-pointer"
              >
                {copy.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
