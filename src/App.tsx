/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PartnersSection } from './components/PartnersSection';
import { DualJurisdictionSection } from './components/DualJurisdictionSection';
import { ProcessSection } from './components/ProcessSection';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { ReferencesSection } from './components/ReferencesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [preselectedDomainId, setPreselectedDomainId] = useState<string>('');
  const [preselectedPartnerId, setPreselectedPartnerId] = useState<string>('');

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectDomainForContact = useCallback(
    (domainIdOrTitle: string) => {
      setPreselectedDomainId(domainIdOrTitle);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleBookWithPartner = useCallback(
    (partnerId: string) => {
      setPreselectedPartnerId(partnerId);
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1D36] overflow-x-clip">
        <Header onNavigateContact={scrollToContact} />
        <main className="flex-1">
          <HeroSection onRequestConsultation={scrollToContact} />
          <AboutSection />
          <PartnersSection onBookWithPartner={handleBookWithPartner} />
          <DualJurisdictionSection />
          <ProcessSection />
          <PracticeAreasSection onSelectDomainForContact={handleSelectDomainForContact} />
          <ReferencesSection />
          <ContactSection
            preselectedDomain={preselectedDomainId}
            preselectedPartner={preselectedPartnerId}
          />
        </main>
        <Footer onSelectDomain={handleSelectDomainForContact} />
      </div>
    </LanguageProvider>
  );
}
