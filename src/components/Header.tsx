import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { LanguageMobileRow, LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  onNavigateContact: () => void;
}

export function Header({ onNavigateContact }: HeaderProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].nav;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#accueil', label: copy.home },
    { href: '#presentation', label: copy.about },
    { href: '#competences', label: copy.competences },
    { href: '#references', label: copy.references },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handlePrimaryAction = () => {
    setMobileOpen(false);
    onNavigateContact();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#071222]/95 backdrop-blur-sm border-b border-[#C49E57]/30'
          : 'bg-[#0B1D36] border-b border-[#1B3B66]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#accueil"
          dir="ltr"
          className="font-serif text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-[#EDE0C4] whitespace-nowrap shrink-0"
        >
          S&amp;S Legal Conseil
        </a>

        <nav
          aria-label={copy.ariaMain}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#CBD5E1]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#FFFFFF] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:start-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C49E57] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            onClick={handlePrimaryAction}
            className="hidden md:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 text-sm font-medium text-[#0B1D36] bg-[#C49E57] hover:bg-[#D7B97B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.contact}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 text-[#EDE0C4] hover:bg-[#122A4C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label={copy.ariaMobile}
          className="lg:hidden bg-[#071222] border-t border-[#1B3B66] px-6 py-5 space-y-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block py-3 text-base font-medium text-[#EDE0C4] border-b border-[#1B3B66]/70 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <div className="md:hidden pb-2">
            <LanguageMobileRow onSelected={() => setMobileOpen(false)} />
          </div>
          <div className="pt-4 md:hidden">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="w-full py-3 px-5 text-sm font-medium text-[#0B1D36] bg-[#C49E57] hover:bg-[#D7B97B] transition-colors cursor-pointer"
            >
              {copy.contact}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
