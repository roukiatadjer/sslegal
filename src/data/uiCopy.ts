import type { Language } from '../i18n/LanguageContext';

export interface UICopy {
  nav: {
    home: string;
    about: string;
    competences: string;
    references: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    ariaMain: string;
    ariaMobile: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    valuesStrip: string;
    imageAlt: string;
    markers: { label: string; value: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    sideNote: string;
    leadLabel: string;
    p1: string;
    p2: string;
    p3: string;
    quote: string;
    p4: string;
    p5: string;
    p6: string;
    valuesEyebrow: string;
    foundersEyebrow: string;
    discoverProfiles: string;
  };
  partners: {
    eyebrow: string;
    title: string;
    intro: string;
    focusLabel: string;
    bookBtn: string;
    confidentialNote: string;
  };
  dual: {
    eyebrow: string;
    title: string;
    tablistAria: string;
    algiersAlt: string;
    canadaAlt: string;
  };
  process: {
    eyebrow: string;
    title: string;
  };
  practices: {
    eyebrow: string;
    title: string;
    tablistAria: string;
    jurisdictionTag: string;
    discussBtn: string;
    interventionsTitle: string;
    crossBorderTitle: string;
    clientsTitle: string;
  };
  references: {
    eyebrow: string;
    title: string;
    tablistAria: string;
    filters: { id: 'all' | 'Algérie' | 'Canada' | 'Transfrontalier'; label: string }[];
    sectorPrefix: string;
    sectorsHeading: string;
    anonymizedNote: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    savedAppointmentsTitle: string;
    cancelAria: string;
    tablistAria: string;
    tabBooking: string;
    tabMessage: string;
    formats: { value: 'Visioconférence' | 'Bureau d’Alger' | 'Bureau de Montréal' | 'Téléphone'; label: string }[];
    formatLabel: string;
    partnerLabel: string;
    firstAvailability: string;
    domainLabel: string;
    otherDomain: string;
    chooseDateLabel: string;
    timeSlotLabel: string;
    tzAlgiers: string;
    tzMontreal: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    bookingConsent: string;
    confirmBookingBtn: string;
    confirm24h: string;
    confirmedTitle: string;
    confirmedIntro: (name: string) => string;
    refLabel: string;
    dateTimeLabel: string;
    partnerFieldLabel: string;
    domainFieldLabel: string;
    downloadIcsBtn: string;
    bookAnotherBtn: string;
    orgLabel: string;
    orgPlaceholder: string;
    workEmailLabel: string;
    jurisdictionLabel: string;
    jurisdictionOptions: { value: string; label: string }[];
    msgBodyLabel: string;
    msgBodyPlaceholder: string;
    msgConsent: string;
    sendMsgBtn: string;
    requiredNote: string;
    msgSentTitle: string;
    msgSentIntro: (name: string) => string;
    sendAnotherMsgBtn: string;
    errors: {
      name: string;
      email: string;
      phone: string;
      message: string;
      bookingConsent: string;
      msgConsent: string;
    };
  };
  footer: {
    tagline: string;
    locations: string;
    navTitle: string;
    partnersLink: string;
    appointmentLink: string;
    expertiseTitle: string;
    contactTitle: string;
    algiersCity: string;
    montrealCity: string;
    rights: string;
    legalNotice: string;
    privacy: string;
    closeAria: string;
    closeBtn: string;
    legalModalTitle: string;
    privacyModalTitle: string;
    legalParagraphs: string[];
    privacyParagraphs: { before: string; after?: string };
  };
}

export const UI_COPY: Record<Language, UICopy> = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'Présentation',
      competences: 'Compétences',
      references: 'Références',
      contact: 'Contact',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      ariaMain: 'Navigation principale',
      ariaMobile: 'Navigation mobile',
    },
    hero: {
      eyebrow: 'Avocats & Conseil Juridique · Alger — Montréal',
      title: 'Une alliance juridique entre l’Algérie et le Canada.',
      subtitle:
        'Nous accompagnons les entreprises nationales et étrangères, les investisseurs et les particuliers dans la sécurisation de leurs projets, la prévention des risques et le règlement de leurs différends.',
      ctaPrimary: 'Solliciter une consultation',
      ctaSecondary: 'Découvrir nos compétences',
      valuesStrip: 'Rigueur · Disponibilité · Confidentialité · Confiance',
      imageAlt: 'Balance de la justice dorée sur socle en marbre bleu marine',
      markers: [
        { label: 'Implantation', value: 'Alger & Montréal' },
        { label: 'Expertises dédiées', value: '7 domaines de droit' },
        { label: 'Clientèle', value: 'Entreprises, investisseurs & particuliers' },
        { label: 'Intervention', value: 'Conseil, prévention & contentieux' },
      ],
    },
    about: {
      eyebrow: 'Présentation',
      title: 'Une double culture juridique bâtie sur la pratique internationale',
      sideNote:
        'Une alliance née d’années de pratique en cabinet et en entreprise entre Alger et Montréal, au service de la sécurité juridique de nos clients.',
      leadLabel: 'Avocats & Associés :',
      p1: 'S&S Legal Conseil est né de notre volonté de réunir nos compétences et nos expériences respectives, acquises au cours de plusieurs années de pratique juridique en Algérie et au Canada.',
      p2: 'Ayant exercé au sein de cabinets d’avocats reconnus en Algérie ainsi que de groupes d’envergure internationale, nous avons été amenées à intervenir sur des dossiers complexes dans différents domaines du droit, notamment le droit des affaires, le droit des contrats, le droit du travail et le droit de la construction.',
      p3: 'Notre parcours s’est également enrichi d’une expérience professionnelle au Canada, tant en cabinet d’avocats qu’en entreprise, notamment dans les domaines de la négociation et de la révision contractuelles, de la conformité juridique et de la gestion des risques liés aux projets de construction.',
      quote:
        '« Cette connaissance des environnements juridiques algérien et canadien constitue un véritable atout dans l’accompagnement de nos clients, particulièrement les entreprises et les investisseurs souhaitant développer leurs activités à l’international. »',
      p4: 'Nous accompagnons les entreprises nationales et étrangères, les investisseurs et les particuliers dans leurs démarches juridiques, la réalisation de leurs projets, la prévention des risques et le règlement de leurs différends.',
      p5: 'Nous privilégions une approche à la fois juridique et pratique, fondée sur l’écoute, la compréhension des enjeux propres à chaque client et la recherche de solutions adaptées à ses besoins.',
      p6: 'La rigueur, la disponibilité, la confidentialité et la confiance sont au cœur de notre engagement professionnel.',
      valuesEyebrow: 'Nos engagements professionnels',
      foundersEyebrow: 'Direction & Co-fondatrices',
      discoverProfiles: 'Découvrir les profils',
    },
    partners: {
      eyebrow: 'Avocats associés',
      title: 'Deux co-fondatrices engagées à vos côtés',
      intro:
        'Une implication directe dans chaque dossier, conjuguant exigence technique, écoute et vision pratique des enjeux en Algérie comme au Canada.',
      focusLabel: 'Axes d’intervention privilégiés',
      bookBtn: 'Prendre rendez-vous',
      confidentialNote: 'Consultation confidentielle',
    },
    dual: {
      eyebrow: 'Présentation · Axe Algérie — Canada',
      title: 'Ancrage à Alger et à Montréal, une vision stratégique unifiée',
      tablistAria: 'Choisir une juridiction',
      algiersAlt: 'Monument Maqam Echahid à Alger le matin',
      canadaAlt: 'Vue matinale de Montréal et du fleuve Saint-Laurent',
    },
    process: {
      eyebrow: 'Présentation · Mode d’intervention',
      title: 'Une approche juridique et pratique, orientée solutions',
    },
    practices: {
      eyebrow: 'Compétences',
      title: 'Sept domaines de droit complémentaires',
      tablistAria: 'Filtrer les domaines de compétence',
      jurisdictionTag: 'Algérie & Canada',
      discussBtn: 'Échanger sur ce domaine',
      interventionsTitle: 'Interventions principales',
      crossBorderTitle: 'Dimension transfrontalière',
      clientsTitle: 'Clients accompagnés',
    },
    references: {
      eyebrow: 'Références',
      title: 'Exemples d’interventions et secteurs accompagnés',
      tablistAria: 'Filtrer les références par juridiction',
      filters: [
        { id: 'all', label: 'Toutes' },
        { id: 'Algérie', label: 'Algérie' },
        { id: 'Canada', label: 'Canada' },
        { id: 'Transfrontalier', label: 'Transfrontalier' },
      ],
      sectorPrefix: 'Secteur :',
      sectorsHeading: 'Profils et secteurs accompagnés',
      anonymizedNote: 'Exemples anonymisés dans le respect strict du secret professionnel.',
    },
    contact: {
      eyebrow: 'Contact & rendez-vous',
      title: 'Planifier un entretien confidentiel',
      subtitle:
        'Réservez directement un créneau en ligne avec nos avocates associées ou adressez-nous votre demande écrite.',
      savedAppointmentsTitle: 'Vos rendez-vous enregistrés',
      cancelAria: 'Annuler le rendez-vous',
      tablistAria: 'Choisir le mode de contact',
      tabBooking: 'Prise de rendez-vous en ligne',
      tabMessage: 'Envoyer un message',
      formats: [
        { value: 'Visioconférence', label: 'Visioconférence' },
        { value: 'Bureau d’Alger', label: 'Bureau d’Alger' },
        { value: 'Bureau de Montréal', label: 'Bureau de Montréal' },
        { value: 'Téléphone', label: 'Téléphone' },
      ],
      formatLabel: 'Format de consultation',
      partnerLabel: 'Avocate associée souhaitée',
      firstAvailability: 'Première disponibilité',
      domainLabel: 'Domaine juridique',
      otherDomain: 'Autre demande juridique',
      chooseDateLabel: 'Choisir une date',
      timeSlotLabel: 'Créneau horaire disponible',
      tzAlgiers: 'CET · Alger',
      tzMontreal: 'EST · Montréal',
      nameLabel: 'Nom et prénom *',
      namePlaceholder: 'Votre nom complet',
      emailLabel: 'Courriel *',
      emailPlaceholder: 'nom@entreprise.com',
      phoneLabel: 'Téléphone',
      phonePlaceholder: '+1 / +213 ...',
      notesLabel: 'Objet succinct de la consultation',
      notesPlaceholder: 'Optionnel : précisez votre contexte juridique ou votre projet...',
      bookingConsent:
        'J’accepte que mes informations soient traitées de manière strictement confidentielle par S&S Legal Conseil afin de préparer ce rendez-vous.',
      confirmBookingBtn: 'Confirmer le rendez-vous',
      confirm24h: 'Confirmation par courriel sous 24h ouvrées',
      confirmedTitle: 'Rendez-vous pré-confirmé',
      confirmedIntro: (name) =>
        `Merci ${name}. Votre demande de rendez-vous a été enregistrée. Une confirmation définitive vous sera envoyée à `,
      refLabel: 'Référence',
      dateTimeLabel: 'Date & heure',
      partnerFieldLabel: 'Avocate associée',
      domainFieldLabel: 'Domaine juridique',
      downloadIcsBtn: 'Ajouter à mon agenda (.ics)',
      bookAnotherBtn: 'Planifier un autre créneau',
      orgLabel: 'Société / Organisation',
      orgPlaceholder: 'Optionnel',
      workEmailLabel: 'Courriel professionnel *',
      jurisdictionLabel: 'Juridiction concernée',
      jurisdictionOptions: [
        { value: 'Algérie', label: 'Algérie' },
        { value: 'Canada', label: 'Canada' },
        { value: 'Transfrontalier (Algérie & Canada)', label: 'Transfrontalier (Algérie & Canada)' },
      ],
      msgBodyLabel: 'Objet et contexte de votre demande *',
      msgBodyPlaceholder:
        'Présentez brièvement votre projet, votre contrat ou la situation nécessitant notre accompagnement...',
      msgConsent:
        'J’accepte que mes coordonnées et les éléments transmis soient utilisés exclusivement par S&S Legal Conseil afin de répondre à ma demande, dans le respect strict du secret professionnel.',
      sendMsgBtn: 'Transmettre ma demande',
      requiredNote: '* Champs obligatoires',
      msgSentTitle: 'Votre message a bien été enregistré',
      msgSentIntro: (name) => `Merci ${name}. Notre équipe vous recontactera à l’adresse `,
      sendAnotherMsgBtn: 'Envoyer un autre message',
      errors: {
        name: 'Veuillez indiquer votre nom complet.',
        email: 'Veuillez saisir une adresse courriel valide.',
        phone: 'Format de numéro invalide.',
        message: 'Veuillez décrire brièvement votre besoin (au moins 15 caractères).',
        bookingConsent: 'Veuillez accepter le traitement confidentiel de votre demande.',
        msgConsent: 'Veuillez confirmer votre accord de confidentialité.',
      },
    },
    footer: {
      tagline:
        'Cabinet d’avocats et de conseil juridique opérant à Alger et à Montréal. Rigueur, disponibilité, confidentialité et confiance.',
      locations: 'Alger · Montréal',
      navTitle: 'Navigation',
      partnersLink: 'Avocats associés',
      appointmentLink: 'Rendez-vous',
      expertiseTitle: 'Expertises',
      contactTitle: 'Coordonnées',
      algiersCity: 'Alger',
      montrealCity: 'Montréal',
      rights: 'S&S Legal Conseil. Tous droits réservés.',
      legalNotice: 'Mentions légales',
      privacy: 'Confidentialité & Données',
      closeAria: 'Fermer la fenêtre',
      closeBtn: 'Fermer',
      legalModalTitle: 'Mentions légales',
      privacyModalTitle: 'Confidentialité & Protection des données',
      legalParagraphs: [
        'S&S Legal Conseil est un cabinet d’avocats et de conseil juridique intervenant à Alger (Algérie) et au Canada.',
        'Les informations présentées sur ce site ont un caractère strictement informatif et général. Elles ne constituent en aucun cas une consultation juridique personnalisée ni une offre de services contraignante.',
        'Toute reproduction, représentation ou diffusion, totale ou partielle, du contenu éditorial de ce site sans autorisation écrite préalable est interdite.',
      ],
      privacyParagraphs: {
        before:
          'S&S Legal Conseil attache une importance primordiale à la protection de la vie privée et au respect du secret professionnel applicable aux échanges avec ses clients et prospects. Les données saisies dans le formulaire de consultation sont utilisées uniquement afin d’analyser votre demande et de reprendre contact avec vous. Elles ne sont jamais cédées ni transmises à des tiers commerciaux. Vous disposez d’un droit d’accès, de rectification et de suppression en écrivant à ',
        after: '.',
      },
    },
  },

  en: {
    nav: {
      home: 'Home',
      about: 'About',
      competences: 'Practice Areas',
      references: 'References',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      ariaMain: 'Main navigation',
      ariaMobile: 'Mobile navigation',
    },
    hero: {
      eyebrow: 'Attorneys & Legal Counsel · Algiers — Montreal',
      title: 'A legal alliance between Algeria and Canada.',
      subtitle:
        'We advise domestic and international businesses, investors, and individuals on securing their projects, preventing risks, and resolving disputes.',
      ctaPrimary: 'Request a consultation',
      ctaSecondary: 'Explore our expertise',
      valuesStrip: 'Rigor · Availability · Confidentiality · Trust',
      imageAlt: 'Golden scales of justice on a dark navy marble pedestal',
      markers: [
        { label: 'Locations', value: 'Algiers & Montreal' },
        { label: 'Dedicated practices', value: '7 areas of law' },
        { label: 'Clients', value: 'Businesses, investors & individuals' },
        { label: 'Scope', value: 'Advisory, prevention & litigation' },
      ],
    },
    about: {
      eyebrow: 'About the firm',
      title: 'A dual legal culture built on international practice',
      sideNote:
        'An alliance forged through years of law firm and in-house experience between Algiers and Montreal, dedicated to securing our clients’ legal interests.',
      leadLabel: 'Attorneys & Partners:',
      p1: 'S&S Legal Conseil was born from our shared determination to bring together the skills and experience gained over many years of legal practice in Algeria and Canada.',
      p2: 'Having practiced within leading law firms in Algeria as well as international corporate groups, we have handled complex mandates across multiple areas of law, including business law, contract law, employment law, and construction law.',
      p3: 'Our background has also been enriched by professional experience in Canada, both in private practice and in-house, particularly in contract negotiation and review, legal compliance, and risk management for construction projects.',
      quote:
        '“This command of both the Algerian and Canadian legal environments is a decisive asset in supporting our clients, especially businesses and investors seeking to grow internationally.”',
      p4: 'We assist domestic and foreign companies, investors, and individuals with their legal proceedings, project execution, risk prevention, and dispute resolution.',
      p5: 'We favor a legal and practical approach grounded in attentive listening, a clear understanding of each client’s stakes, and tailored solutions.',
      p6: 'Rigor, availability, confidentiality, and trust stand at the core of our professional commitment.',
      valuesEyebrow: 'Our professional commitments',
      foundersEyebrow: 'Leadership & Co-Founders',
      discoverProfiles: 'View profiles',
    },
    partners: {
      eyebrow: 'Managing Partners',
      title: 'Two co-founders committed by your side',
      intro:
        'Hands-on involvement in every mandate, uniting technical rigor, attentive listening, and a practical view of business realities in Algeria and Canada.',
      focusLabel: 'Core areas of focus',
      bookBtn: 'Book an appointment',
      confidentialNote: 'Confidential consultation',
    },
    dual: {
      eyebrow: 'About · Algeria — Canada Desk',
      title: 'Rooted in Algiers and Montreal, one unified strategic vision',
      tablistAria: 'Select a jurisdiction',
      algiersAlt: 'Maqam Echahid monument in Algiers in morning light',
      canadaAlt: 'Morning view of Montreal and the Saint Lawrence River',
    },
    process: {
      eyebrow: 'About · How we work',
      title: 'A legal and practical approach focused on solutions',
    },
    practices: {
      eyebrow: 'Practice Areas',
      title: 'Seven complementary areas of law',
      tablistAria: 'Filter practice areas',
      jurisdictionTag: 'Algeria & Canada',
      discussBtn: 'Discuss this practice area',
      interventionsTitle: 'Key services',
      crossBorderTitle: 'Cross-border dimension',
      clientsTitle: 'Clients advised',
    },
    references: {
      eyebrow: 'References',
      title: 'Selected mandates and industries advised',
      tablistAria: 'Filter references by jurisdiction',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'Algérie', label: 'Algeria' },
        { id: 'Canada', label: 'Canada' },
        { id: 'Transfrontalier', label: 'Cross-border' },
      ],
      sectorPrefix: 'Sector:',
      sectorsHeading: 'Client profiles and sectors served',
      anonymizedNote: 'Anonymized matters presented in strict compliance with legal privilege.',
    },
    contact: {
      eyebrow: 'Contact & appointments',
      title: 'Schedule a confidential meeting',
      subtitle:
        'Book a time slot online directly with our managing partners or send us a written inquiry.',
      savedAppointmentsTitle: 'Your saved appointments',
      cancelAria: 'Cancel appointment',
      tablistAria: 'Select contact method',
      tabBooking: 'Online appointment booking',
      tabMessage: 'Send a message',
      formats: [
        { value: 'Visioconférence', label: 'Video call' },
        { value: 'Bureau d’Alger', label: 'Algiers office' },
        { value: 'Bureau de Montréal', label: 'Montreal office' },
        { value: 'Téléphone', label: 'Phone call' },
      ],
      formatLabel: 'Consultation format',
      partnerLabel: 'Preferred partner',
      firstAvailability: 'First available partner',
      domainLabel: 'Practice area',
      otherDomain: 'Other legal matter',
      chooseDateLabel: 'Choose a date',
      timeSlotLabel: 'Available time slot',
      tzAlgiers: 'CET · Algiers',
      tzMontreal: 'EST · Montreal',
      nameLabel: 'Full name *',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email *',
      emailPlaceholder: 'name@company.com',
      phoneLabel: 'Phone',
      phonePlaceholder: '+1 / +213 ...',
      notesLabel: 'Brief subject of consultation',
      notesPlaceholder: 'Optional: outline your legal context or project...',
      bookingConsent:
        'I agree that my information will be handled strictly confidentially by S&S Legal Conseil to prepare this meeting.',
      confirmBookingBtn: 'Confirm appointment',
      confirm24h: 'Email confirmation within 24 business hours',
      confirmedTitle: 'Appointment pre-confirmed',
      confirmedIntro: (name) =>
        `Thank you, ${name}. Your appointment request has been recorded. Final confirmation will be sent to `,
      refLabel: 'Reference',
      dateTimeLabel: 'Date & time',
      partnerFieldLabel: 'Managing partner',
      domainFieldLabel: 'Practice area',
      downloadIcsBtn: 'Add to calendar (.ics)',
      bookAnotherBtn: 'Schedule another slot',
      orgLabel: 'Company / Organization',
      orgPlaceholder: 'Optional',
      workEmailLabel: 'Business email *',
      jurisdictionLabel: 'Relevant jurisdiction',
      jurisdictionOptions: [
        { value: 'Algérie', label: 'Algeria' },
        { value: 'Canada', label: 'Canada' },
        { value: 'Transfrontalier (Algérie & Canada)', label: 'Cross-border (Algeria & Canada)' },
      ],
      msgBodyLabel: 'Subject and context of your request *',
      msgBodyPlaceholder:
        'Briefly outline your project, contract, or situation requiring our counsel...',
      msgConsent:
        'I agree that my contact details and submitted information will be used exclusively by S&S Legal Conseil to respond to my inquiry, under strict professional confidentiality.',
      sendMsgBtn: 'Submit inquiry',
      requiredNote: '* Required fields',
      msgSentTitle: 'Your message has been received',
      msgSentIntro: (name) => `Thank you, ${name}. Our team will get back to you at `,
      sendAnotherMsgBtn: 'Send another message',
      errors: {
        name: 'Please enter your full name.',
        email: 'Please enter a valid email address.',
        phone: 'Invalid phone number format.',
        message: 'Please briefly describe your matter (at least 15 characters).',
        bookingConsent: 'Please confirm confidentiality consent.',
        msgConsent: 'Please confirm your confidentiality agreement.',
      },
    },
    footer: {
      tagline:
        'Law firm and legal advisory practice operating in Algiers and Montreal. Rigor, availability, confidentiality, and trust.',
      locations: 'Algiers · Montreal',
      navTitle: 'Navigation',
      partnersLink: 'Managing Partners',
      appointmentLink: 'Appointments',
      expertiseTitle: 'Expertise',
      contactTitle: 'Contact',
      algiersCity: 'Algiers',
      montrealCity: 'Montreal',
      rights: 'S&S Legal Conseil. All rights reserved.',
      legalNotice: 'Legal notice',
      privacy: 'Privacy & Data',
      closeAria: 'Close window',
      closeBtn: 'Close',
      legalModalTitle: 'Legal notice',
      privacyModalTitle: 'Privacy & Data Protection',
      legalParagraphs: [
        'S&S Legal Conseil is a law firm and legal advisory practice operating in Algiers (Algeria) and Canada.',
        'The information published on this website is strictly general and informational. It does not constitute individualized legal advice or a binding offer of services.',
        'Any reproduction, representation, or distribution of the editorial content on this site, in whole or in part, without prior written authorization is prohibited.',
      ],
      privacyParagraphs: {
        before:
          'S&S Legal Conseil attaches paramount importance to privacy protection and attorney-client confidentiality. Data submitted via the consultation form is used solely to review your request and respond to you, and is never sold or disclosed to commercial third parties. You may request access, correction, or deletion by writing to ',
        after: '.',
      },
    },
  },

  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'تقديم المكتب',
      competences: 'الاختصاصات',
      references: 'المراجع',
      contact: 'اتصل بنا',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      ariaMain: 'التنقل الرئيسي',
      ariaMobile: 'قائمة الهاتف',
    },
    hero: {
      eyebrow: 'محامون ومستشارون قانونيون · الجزائر — مونتريال',
      title: 'شراكة قانونية تجمع بين الجزائر وكندا.',
      subtitle:
        'نرافق المؤسسات الوطنية والأجنبية والمستثمرين والأفراد في تأمين مشاريعهم، والوقاية من المخاطر، وتسوية النزاعات.',
      ctaPrimary: 'طلب استشارة قانونية',
      ctaSecondary: 'استكشاف مجالات اختصاصنا',
      valuesStrip: 'الدقة · الإتاحة · السرية · الثقة',
      imageAlt: 'ميزان العدالة الذهبي على قاعدة رخامية كحلية',
      markers: [
        { label: 'التواجد', value: 'الجزائر ومونتريال' },
        { label: 'خبرات متخصصة', value: '7 مجالات قانونية' },
        { label: 'العملاء', value: 'الشركات والمستثمرون والأفراد' },
        { label: 'نطاق التدخل', value: 'الاستشارة والوقاية والتقاضي' },
      ],
    },
    about: {
      eyebrow: 'تقديم المكتب',
      title: 'ثقافة قانونية مزدوجة مبنية على الممارسة الدولية',
      sideNote:
        'تحالف قانوني نشأ من سنوات من العمل في مكاتب المحاماة والمؤسسات بين الجزائر ومونتريال، خدمةً للأمن القانوني لعملائنا.',
      leadLabel: 'المحاميتان الشريكتان:',
      p1: 'وُلد مكتب S&S Legal Conseil من إرادتنا المشتركة في الجمع بين كفاءاتنا وخبراتنا المكتسبة عبر سنوات من الممارسة القانونية في الجزائر وكندا.',
      p2: 'بعد أن مارسنا المهنة في مكاتب محاماة مرموقة بالجزائر ومجموعات ذات طابع دولي، عالجنا ملفات معقدة في مختلف فروع القانون، لا سيما قانون الأعمال، وقانون العقود، وقانون العمل، وقانون البناء.',
      p3: 'كما أُغني مسارنا المهني بتجربة في كندا، سواء داخل مكاتب المحاماة أو ضمن الإدارات القانونية للشركات، لا سيما في التفاوض ومراجعة العقود، والامتثال القانوني، وإدارة المخاطر المرتبطة بمشاريع البناء.',
      quote:
        '« يشكّل هذا الإلمام بالبيئتين القانونيتين الجزائرية والكندية ميزة حقيقية في مرافقة عملائنا، وخاصة الشركات والمستثمرين الراغبين في تطوير أنشطتهم دولياً. »',
      p4: 'نرافق المؤسسات الوطنية والأجنبية والمستثمرين والأفراد في إجراءاتهم القانونية، وإنجاز مشاريعهم، والوقاية من المخاطر، وتسوية نزاعاتهم.',
      p5: 'نعتمد مقاربة قانونية وعملية في آنٍ واحد، تقوم على الإصغاء الجيد، وفهم خصوصية كل عميل، واقتراح حلول مصممة حسب احتياجاته.',
      p6: 'تُعدّ الدقة، والإتاحة، والسرية، والثقة في صميم التزامنا المهني.',
      valuesEyebrow: 'التزاماتنا المهنية',
      foundersEyebrow: 'الإدارة والمؤسِّستان الشريكتان',
      discoverProfiles: 'الاطلاع على السير الذاتية',
    },
    partners: {
      eyebrow: 'المحاميتان الشريكتان',
      title: 'مؤسِّستان شريكتان ملتزمتان إلى جانبكم',
      intro:
        'متابعة مباشرة لكل ملف، تجمع بين الصرامة التقنية، والإصغاء، والرؤية العملية للرهانات في الجزائر وكندا.',
      focusLabel: 'محاور التدخل الرئيسية',
      bookBtn: 'حجز موعد',
      confidentialNote: 'استشارة سرية',
    },
    dual: {
      eyebrow: 'تقديم المكتب · محور الجزائر — كندا',
      title: 'تجذّر في الجزائر ومونتريال ورؤية استراتيجية موحّدة',
      tablistAria: 'اختيار الولاية القضائية',
      algiersAlt: 'مقام الشهيد في الجزائر العاصمة صباحاً',
      canadaAlt: 'إطلالة صباحية على مونتريال ونهر سانت لورانس',
    },
    process: {
      eyebrow: 'تقديم المكتب · منهجية العمل',
      title: 'مقاربة قانونية وعملية موجّهة نحو الحلول',
    },
    practices: {
      eyebrow: 'الاختصاصات',
      title: 'سبعة مجالات قانونية متكاملة',
      tablistAria: 'تصفية مجالات الاختصاص',
      jurisdictionTag: 'الجزائر وكندا',
      discussBtn: 'التواصل حول هذا المجال',
      interventionsTitle: 'مجالات التدخل الرئيسية',
      crossBorderTitle: 'البُعد العابر للحدود',
      clientsTitle: 'العملاء الذين نرافقهم',
    },
    references: {
      eyebrow: 'المراجع',
      title: 'نماذج من التدخلات والقطاعات المرافَقة',
      tablistAria: 'تصفية المراجع حسب البلد',
      filters: [
        { id: 'all', label: 'الكل' },
        { id: 'Algérie', label: 'الجزائر' },
        { id: 'Canada', label: 'كندا' },
        { id: 'Transfrontalier', label: 'عابر للحدود' },
      ],
      sectorPrefix: 'القطاع:',
      sectorsHeading: 'الجهات والقطاعات المرافَقة',
      anonymizedNote: 'نماذج مجهولة الهوية التزاماً بالسر المهني الصارم.',
    },
    contact: {
      eyebrow: 'التواصل والمواعيد',
      title: 'تحديد موعد لاستشارة سرية',
      subtitle:
        'احجز موعداً مباشرة عبر الإنترنت مع المحاميتين الشريكتين أو أرسل لنا طلبك كتابياً.',
      savedAppointmentsTitle: 'مواعيدك المحفوظة',
      cancelAria: 'إلغاء الموعد',
      tablistAria: 'اختيار وسيلة التواصل',
      tabBooking: 'حجز موعد عبر الإنترنت',
      tabMessage: 'إرسال رسالة',
      formats: [
        { value: 'Visioconférence', label: 'اجتماع مرئي' },
        { value: 'Bureau d’Alger', label: 'مكتب الجزائر' },
        { value: 'Bureau de Montréal', label: 'مكتب مونتريال' },
        { value: 'Téléphone', label: 'مكالمة هاتفية' },
      ],
      formatLabel: 'صيغة الاستشارة',
      partnerLabel: 'المحامية الشريكة المطلوبة',
      firstAvailability: 'أول موعد متاح',
      domainLabel: 'المجال القانوني',
      otherDomain: 'استشارة قانونية أخرى',
      chooseDateLabel: 'اختيار التاريخ',
      timeSlotLabel: 'التوقيت المتاح',
      tzAlgiers: 'CET · الجزائر',
      tzMontreal: 'EST · مونتريال',
      nameLabel: 'الاسم الكامل *',
      namePlaceholder: 'اسمك ولقبك',
      emailLabel: 'البريد الإلكتروني *',
      emailPlaceholder: 'name@company.com',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: '+213 / +1 ...',
      notesLabel: 'ملخص موضوع الاستشارة',
      notesPlaceholder: 'اختياري: وضّح السياق القانوني أو المشروع...',
      bookingConsent:
        'أوافق على معالجة بياناتي بسرية تامة من قبل مكتب S&S Legal Conseil لإعداد هذا الموعد.',
      confirmBookingBtn: 'تأكيد الموعد',
      confirm24h: 'تأكيد عبر البريد الإلكتروني خلال 24 ساعة عمل',
      confirmedTitle: 'تم الحجز المبدئي للموعد',
      confirmedIntro: (name) =>
        `شكراً ${name}. تم تسجيل طلب موعدك بنجاح. سيصلك التأكيد النهائي إلى العنوان `,
      refLabel: 'رقم المرجع',
      dateTimeLabel: 'التاريخ والتوقيت',
      partnerFieldLabel: 'المحامية الشريكة',
      domainFieldLabel: 'المجال القانوني',
      downloadIcsBtn: 'إضافة إلى التقويم (.ics)',
      bookAnotherBtn: 'حجز موعد آخر',
      orgLabel: 'الشركة / المؤسسة',
      orgPlaceholder: 'اختياري',
      workEmailLabel: 'البريد الإلكتروني المهني *',
      jurisdictionLabel: 'البلد المعني',
      jurisdictionOptions: [
        { value: 'Algérie', label: 'الجزائر' },
        { value: 'Canada', label: 'كندا' },
        { value: 'Transfrontalier (Algérie & Canada)', label: 'عابر للحدود (الجزائر وكندا)' },
      ],
      msgBodyLabel: 'موضوع وسياق الطلب *',
      msgBodyPlaceholder: 'قدّم بإيجاز مشروعك أو العقد أو الوضع الذي يستدعي مرافقتنا...',
      msgConsent:
        'أوافق على استخدام بيانات الاتصال الخاصة بي والعناصر المرسلة حصرياً من قبل S&S Legal Conseil للرد على طلبي في إطار الالتزام الصارم بالسر المهني.',
      sendMsgBtn: 'إرسال الطلب',
      requiredNote: '* حقول إلزامية',
      msgSentTitle: 'تم تسجيل رسالتك بنجاح',
      msgSentIntro: (name) => `شكراً ${name}. سيتواصل معك فريقنا عبر العنوان `,
      sendAnotherMsgBtn: 'إرسال رسالة أخرى',
      errors: {
        name: 'يرجى إدخال اسمك الكامل.',
        email: 'يرجى إدخال بريد إلكتروني صحيح.',
        phone: 'صيغة رقم الهاتف غير صحيحة.',
        message: 'يرجى توضيح طلبك بإيجاز (15 حرفاً على الأقل).',
        bookingConsent: 'يرجى الموافقة على شرط السرية.',
        msgConsent: 'يرجى تأكيد الموافقة على السرية.',
      },
    },
    footer: {
      tagline:
        'مكتب محاماة واستشارات قانونية ينشط في الجزائر ومونتريال. الدقة، الإتاحة، السرية، والثقة.',
      locations: 'الجزائر · مونتريال',
      navTitle: 'روابط سريعة',
      partnersLink: 'المحاميتان الشريكتان',
      appointmentLink: 'المواعيد',
      expertiseTitle: 'الاختصاصات',
      contactTitle: 'بيانات الاتصال',
      algiersCity: 'الجزائر',
      montrealCity: 'مونتريال',
      rights: 'S&S Legal Conseil. جميع الحقوق محفوظة.',
      legalNotice: 'الإشعار القانوني',
      privacy: 'السرية وحماية البيانات',
      closeAria: 'إغلاق النافذة',
      closeBtn: 'إغلاق',
      legalModalTitle: 'الإشعار القانوني',
      privacyModalTitle: 'السرية وحماية البيانات',
      legalParagraphs: [
        'S&S Legal Conseil هو مكتب محاماة واستشارات قانونية يعمل في الجزائر العاصمة (الجزائر) وكندا.',
        'المعلومات المعروضة في هذا الموقع ذات طابع إعلامي وعام حصراً، ولا تُشكّل بأي حال استشارة قانونية شخصية أو عرض خدمات ملزماً.',
        'يُمنع أي نسخ أو إعادة نشر أو توزيع كلي أو جزئي لمحتوى هذا الموقع دون إذن كتابي مسبق.',
      ],
      privacyParagraphs: {
        before:
          'يولي مكتب S&S Legal Conseil أهمية قصوى لحماية الخصوصية واحترام السر المهني. تُستعمل البيانات المُدخلة في نموذج التواصل حصراً لدراسة طلبك والرد عليك، ولا تُباع أو تُنقل إلى أي طرف تجاري ثالث. يمكنك طلب الاطلاع عليها أو تصحيحها أو حذفها بمراسلتنا على ',
        after: '.',
      },
    },
  },
};
