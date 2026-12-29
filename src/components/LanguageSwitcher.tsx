import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';

interface LangOption {
  code: Language;
  short: string;
  label: string;
}

const LANG_OPTIONS: LangOption[] = [
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'ar', short: 'AR', label: 'العربية' },
];

function FlagFR() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-[18px] h-[12px] shrink-0 rounded-[1px] ring-1 ring-white/20"
      aria-hidden="true"
    >
      <rect width="8" height="16" fill="#002654" />
      <rect x="8" width="8" height="16" fill="#FFFFFF" />
      <rect x="16" width="8" height="16" fill="#CE1126" />
    </svg>
  );
}

function FlagEN() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-[18px] h-[12px] shrink-0 rounded-[1px] ring-1 ring-white/20"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="5.2" />
      <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}

function FlagAR() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-[18px] h-[12px] shrink-0 rounded-[1px] ring-1 ring-white/20"
      aria-hidden="true"
    >
      <rect width="12" height="16" fill="#006233" />
      <rect x="12" width="12" height="16" fill="#FFFFFF" />
      <circle cx="12" cy="8" r="4.2" fill="#D21034" />
      <circle cx="13.2" cy="8" r="3.4" fill="#FFFFFF" />
      <path
        d="M12.2 8 A3.4 3.4 0 0 1 12 4.8 A4.2 4.2 0 0 0 12 11.2 A3.4 3.4 0 0 1 12.2 8 Z"
        fill="#D21034"
      />
      <polygon
        points="14.7,6.2 15.1,7.4 16.4,7.4 15.35,8.15 15.75,9.35 14.7,8.6 13.65,9.35 14.05,8.15 13.0,7.4 14.3,7.4"
        fill="#D21034"
      />
    </svg>
  );
}

function CountryFlag({ code }: { code: Language }) {
  if (code === 'fr') return <FlagFR />;
  if (code === 'en') return <FlagEN />;
  return <FlagAR />;
}

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = LANG_OPTIONS.find((o) => o.code === lang) ?? LANG_OPTIONS[0];

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Changer de langue"
        className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium tracking-wide text-[#EDE0C4] bg-[#071222]/80 border border-[#C49E57]/35 hover:border-[#C49E57] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <CountryFlag code={current.code} />
        <span>{current.short}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#D7B97B] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Langues disponibles"
          className="absolute end-0 mt-2 w-40 bg-[#071222] border border-[#C49E57]/45 shadow-xl py-1 z-50"
        >
          {LANG_OPTIONS.map((option) => {
            const isSelected = option.code === lang;
            return (
              <li key={option.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(option.code);
                    setOpen(false);
                  }}
                  className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#122A4C] text-[#D7B97B]'
                      : 'text-[#EDE0C4] hover:bg-[#122A4C]/70 hover:text-[#FFFFFF]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <CountryFlag code={option.code} />
                    <span>{option.label}</span>
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#D7B97B]" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function LanguageMobileRow({ onSelected }: { onSelected?: () => void }) {
  const { lang, setLang } = useLanguage();

  return (
    <div className="grid grid-cols-3 gap-2 pt-3 pb-1 border-b border-[#1B3B66]/70">
      {LANG_OPTIONS.map((option) => {
        const isSelected = option.code === lang;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => {
              setLang(option.code);
              onSelected?.();
            }}
            className={`py-2.5 px-2 flex items-center justify-center gap-2 text-xs font-medium border transition-colors cursor-pointer ${
              isSelected
                ? 'bg-[#122A4C] text-[#D7B97B] border-[#C49E57]'
                : 'bg-[#0B1D36] text-[#EDE0C4] border-[#1B3B66] hover:border-[#C49E57]/60'
            }`}
          >
            <CountryFlag code={option.code} />
            <span>{option.short}</span>
          </button>
        );
      })}
    </div>
  );
}
