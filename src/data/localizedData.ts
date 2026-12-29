import {
  CLIENT_SECTORS,
  CORE_VALUES,
  FIRM_IMAGES,
  FOUNDERS,
  JURISDICTIONS,
  OFFICES,
  PRACTICE_AREAS,
  PRACTICE_CATEGORIES,
  PROCESS_STEPS,
  REFERENCE_MANDATES,
  type ClientSector,
  type CoreValue,
  type JurisdictionPerspective,
  type PartnerProfile,
  type PracticeArea,
  type PracticeCategory,
  type ProcessStep,
  type ReferenceMandate,
} from './firmData';
import type { Language } from '../i18n/LanguageContext';

export function getFounders(lang: Language): PartnerProfile[] {
  if (lang === 'fr') return FOUNDERS;
  if (lang === 'en') {
    return [
      {
        id: 'benabid-selma',
        monogram: 'SB',
        name: 'Me Selma Benabid',
        role: 'Attorney – Business Law Advisory & Litigation',
        jurisdictions: 'Algeria & Canada',
        summary:
          'With over 16 years of professional experience in Algeria and Canada, gained in law firms and corporate environments, Me Selma Benabid assists domestic and international clients in preventing, managing, and resolving their legal challenges.',
        bio: [
          'With over 16 years of professional experience in Algeria and Canada, gained in law firms and corporate environments, Me Selma Benabid assists domestic and international clients in preventing, managing, and resolving their legal challenges.',
          'She advises and represents individuals, professionals, businesses, and investors alike, ensuring the protection of their interests and the legal security of their operations.',
          'Her expertise notably spans corporate and investment law, commercial law, employment law, insurance law, and construction law, as well as civil and commercial litigation. She also advises on legal audits, debt recovery proceedings, recognition and enforcement of foreign judgments (exequatur), and international professional mobility.',
          'Her Canadian experience enabled her to develop deep expertise in contract negotiation, legal compliance, and risk management, strengthening her ability to address legal issues in both domestic and international contexts.',
          'Educated in Algeria and at the Université de Montréal, Me Selma Benabid is fluent in Arabic, French, and English. Her approach is built on legal rigor, availability, and practical solutions tailored to each client’s stakes and objectives.',
        ],
        commitmentLabel: 'Her commitment',
        commitment:
          'To deliver personalized, strategic, and effective legal support grounded in trust, competence, and the steadfast defense of her clients’ interests.',
        focusAreas: [
          'Corporate & investment law',
          'Commercial law & litigation',
          'Employment & insurance law',
          'Construction law',
          'Legal audits & debt recovery',
          'Exequatur & international mobility',
        ],
        languages: 'Arabic · French · English',
      },
      {
        id: 'hamza-selma',
        monogram: 'SH',
        name: 'Me Selma Hamza',
        role: 'Attorney – Business Law, Intellectual Property & International Arbitration',
        jurisdictions: 'Algeria & Canada',
        summary:
          'A member of the Algiers Bar since 2010, Me Selma Hamza brings more than fifteen years of experience advising domestic and international businesses.',
        bio: [
          'A member of the Algiers Bar since 2010, Me Selma Hamza brings more than fifteen years of experience advising domestic and international businesses.',
          'She practices primarily in business law, corporate law, contract negotiation, intellectual property and information technology (IP/IT), as well as international commercial litigation and arbitration.',
          'Her career is marked by expertise in handling complex matters involving international groups in the pharmaceutical, IT, and audiovisual sectors, as well as experience with Osler, Hoskin & Harcourt in Montreal and serving as Legal Counsel within a multinational pharmaceutical company.',
          'Holding law degrees from Algeria and Canada and having completed specialized studies in technology law at the Université de Montréal, she practices in Arabic, French, English, and Spanish.',
        ],
        focusAreas: [
          'Business & corporate law',
          'Contract negotiation',
          'Intellectual property & IP/IT',
          'International litigation & arbitration',
        ],
        languages: 'Arabic · French · English · Spanish',
      },
    ];
  }
  return [
    {
      id: 'benabid-selma',
      monogram: 'SB',
      name: 'الأستاذة سلمى بن عابد',
      role: 'محامية – استشارات ومنازعات قانون الأعمال',
      jurisdictions: 'الجزائر وكندا',
      summary:
        'تتمتع الأستاذة سلمى بن عابد بأكثر من 16 عاماً من الخبرة المهنية في الجزائر وكندا، اكتسبتها في مكاتب المحاماة وبيئات الشركات، وترافق عملاء وطنيين ودوليين في الوقاية من إشكالياتهم القانونية وإدارتها وتسويتها.',
      bio: [
        'تتمتع الأستاذة سلمى بن عابد بأكثر من 16 عاماً من الخبرة المهنية في الجزائر وكندا، اكتسبتها في مكاتب المحاماة وبيئات الشركات، وترافق عملاء وطنيين ودوليين في الوقاية من إشكالياتهم القانونية وإدارتها وتسويتها.',
        'تقدّم الاستشارة والتمثيل للأفراد والمهنيين والشركات والمستثمرين على حدّ سواء، حرصاً على حماية مصالحهم وتأمين عملياتهم.',
        'تمتد خبرتها خصوصاً إلى قانون الشركات والاستثمارات، والقانون التجاري، وقانون العمل، وقانون التأمينات، وقانون البناء، فضلاً عن المنازعات المدنية والتجارية. كما تتدخل في إطار التدقيق القانوني، وإجراءات تحصيل الديون، والاعتراف بالأحكام القضائية الأجنبية وتنفيذها (الصيغة التنفيذية)، إضافة إلى قضايا التنقل المهني الدولي.',
        'وقد أتاحت لها تجربتها الكندية تطوير خبرة معمّقة في التفاوض التعاقدي، والامتثال القانوني، وإدارة المخاطر، مما عزز قدرتها على معالجة الرهانات القانونية في السياقات الوطنية والدولية.',
        'تلقت الأستاذة سلمى بن عابد تكوينها في الجزائر وجامعة مونتريال، وتتقن العربية والفرنسية والإنجليزية. وتقوم مقاربتها على الصرامة القانونية، والإتاحة، والبحث عن حلول عملية ملموسة، مع إيلاء عناية خاصة لرهانات وأهداف كل عميل.',
      ],
      commitmentLabel: 'التزامها',
      commitment:
        'تقديم مرافقة قانونية شخصية واستراتيجية وفعّالة، قائمة على الثقة والكفاءة والدفاع عن مصالح عملائها.',
      focusAreas: [
        'قانون الشركات والاستثمارات',
        'القانون التجاري والمنازعات',
        'قانون العمل والتأمينات',
        'قانون البناء',
        'التدقيق القانوني وتحصيل الديون',
        'الصيغة التنفيذية والتنقل الدولي',
      ],
      languages: 'العربية · الفرنسية · الإنجليزية',
    },
    {
      id: 'hamza-selma',
      monogram: 'SH',
      name: 'الأستاذة سلمى حمزة',
      role: 'محامية – قانون الأعمال والملكية الفكرية والتحكيم الدولي',
      jurisdictions: 'الجزائر وكندا',
      summary:
        'محامية مقيدة بنقابة المحامين بالجزائر منذ عام 2010، تمتلك الأستاذة سلمى حمزة أكثر من خمسة عشر عاماً من الخبرة في المرافقة القانونية للمؤسسات الوطنية والدولية.',
      bio: [
        'محامية مقيدة بنقابة المحامين بالجزائر منذ عام 2010، تمتلك الأستاذة سلمى حمزة أكثر من خمسة عشر عاماً من الخبرة في المرافقة القانونية للمؤسسات الوطنية والدولية.',
        'تتدخل أساساً في قانون الأعمال، وقانون الشركات، والتفاوض التعاقدي، والملكية الفكرية وتكنولوجيا المعلومات (IP/IT)، فضلاً عن المنازعات والتحكيم التجاري الدولي.',
        'يتميز مسارها بخبرة في إدارة الملفات المعقدة التي تشمل خصوصاً مجموعات دولية في القطاعات الصيدلانية والمعلوماتية والسمعية البصرية، إضافة إلى تجربة ضمن مكتب Osler, Hoskin & Harcourt في مونتريال، وعملها كمستشارة قانونية (Legal Counsel) لدى شركة صيدلانية متعددة الجنسيات.',
        'تحمل الأستاذة سلمى حمزة شهادات في القانون من الجزائر وكندا، وقد تابعت تخصصاً في قانون التكنولوجيا بجامعة مونتريال، وتمارس عملها بالعربية والفرنسية والإنجليزية والإسبانية.',
      ],
      focusAreas: [
        'قانون الأعمال والشركات',
        'التفاوض التعاقدي',
        'الملكية الفكرية وIP/IT',
        'المنازعات والتحكيم الدولي',
      ],
      languages: 'العربية · الفرنسية · الإنجليزية · الإسبانية',
    },
  ];
}

export function getCoreValues(lang: Language): CoreValue[] {
  if (lang === 'fr') return CORE_VALUES;
  if (lang === 'en') {
    return [
      {
        index: '01',
        title: 'Rigor',
        description:
          'In-depth legal analysis and precise command of applicable legislation in both Algeria and Canada to secure every decision.',
      },
      {
        index: '02',
        title: 'Availability',
        description:
          'Consistent presence alongside executives, project teams, and individuals, with responsiveness aligned to Algiers and North American time zones.',
      },
      {
        index: '03',
        title: 'Confidentiality',
        description:
          'Absolute protection of sensitive information, commercial strategies, and privileged communications.',
      },
      {
        index: '04',
        title: 'Trust',
        description:
          'Lasting relationships built on fee transparency, clarity of legal opinions, and attentiveness to each client’s operational realities.',
      },
    ];
  }
  return [
    {
      index: '01',
      title: 'الدقة',
      description:
        'تحليل قانوني معمّق وتحكم دقيق في النصوص المعمول بها في الجزائر وكندا لتأمين كل قرار.',
    },
    {
      index: '02',
      title: 'الإتاحة',
      description:
        'حضور دائم إلى جانب المسيرين وفرق المشاريع والأفراد مع استجابة تتلاءم مع توقيت الجزائر وأمريكا الشمالية.',
    },
    {
      index: '03',
      title: 'السرية',
      description:
        'حماية مطلقة للمعلومات الحساسة والاستراتيجيات التجارية والمراسلات المشمولة بالسر المهني.',
    },
    {
      index: '04',
      title: 'الثقة',
      description:
        'علاقة مستدامة تقوم على شفافية الأتعاب، ووضوح الآراء القانونية، والاستماع الفعلي لرهانات كل عميل.',
    },
  ];
}

export function getPracticeCategories(
  lang: Language
): { id: PracticeCategory; label: string }[] {
  if (lang === 'fr') return PRACTICE_CATEGORIES;
  if (lang === 'en') {
    return [
      { id: 'all', label: 'All areas' },
      { id: 'projets', label: 'Construction & Insurance' },
      { id: 'corporate', label: 'Corporate & Employment' },
      { id: 'public_tech', label: 'Tech, IP & Public Tenders' },
    ];
  }
  return [
    { id: 'all', label: 'جميع المجالات' },
    { id: 'projets', label: 'البناء والتأمينات' },
    { id: 'corporate', label: 'الأعمال والعمل' },
    { id: 'public_tech', label: 'الرقمنة والملكية والصفقات' },
  ];
}

export function getPracticeAreas(lang: Language): PracticeArea[] {
  if (lang === 'fr') return PRACTICE_AREAS;
  if (lang === 'en') {
    return [
      {
        id: 'construction',
        index: '01',
        title: 'Construction Law',
        shortTitle: 'Construction',
        category: 'projets',
        categoryLabel: 'Projects & Infrastructure',
        summary:
          'Contractual structuring, site risk management, claims handling, and dispute resolution for real estate and infrastructure projects.',
        description:
          'Drawing on dual practice acquired in Algeria and Canada in law firms and industry, we assist project owners, general contractors, engineering firms, and subcontractors throughout the lifecycle of construction projects.',
        interventions: [
          'Drafting, reviewing, and negotiating EPC, turnkey, design-build, and subcontract agreements (local models and FIDIC standards)',
          'Contract risk management, amendments, execution delays, and financial claims',
          'Legal follow-up on provisional and final handovers, statutory warranties, and decennial liability',
          'Dispute prevention and resolution: mediation, commercial arbitration, and litigation',
        ],
        jurisdictionNote:
          'Command of public and private works contracts under Algerian law as well as Canadian construction contracting and risk management practices.',
        typicalClients: 'Developers, construction firms, engineering groups, real estate investors',
        image: FIRM_IMAGES.construction,
        imageAlt: 'White and gold hard hat resting on architectural construction blueprints',
      },
      {
        id: 'assurances',
        index: '02',
        title: 'Insurance Law',
        shortTitle: 'Insurance',
        category: 'projets',
        categoryLabel: 'Risks & Coverage',
        summary:
          'Policy audits, coverage for major industrial and construction risks, claims assistance, and indemnity litigation.',
        description:
          'We stand alongside businesses and individuals to structure insurance coverage consistent with their actual risk exposure and defend their rights before insurers and reinsurers.',
        interventions: [
          'Review and audit of contractors’ all-risks, professional liability, and decennial insurance policies',
          'Major claims support: notifications, amicable or court-ordered appraisals, and indemnity negotiations',
          'Advisory on exclusion clauses, deductibles, coverage limits, and risk allocation in commercial contracts',
          'Coverage litigation, subrogation claims, and disputes between policyholders, brokers, and insurers',
        ],
        jurisdictionNote:
          'Coordinated counsel aligned with Algerian insurance regulations and North American claims-handling standards.',
        typicalClients: 'Industrial policyholders, project owners, executives, individuals',
        image: FIRM_IMAGES.assurances,
        imageAlt: 'Financial and insurance analysis folder on a dark navy marble desk with calculator and leather binder',
      },
      {
        id: 'affaires',
        index: '03',
        title: 'Business Law',
        shortTitle: 'Business Law',
        category: 'corporate',
        categoryLabel: 'Corporate & Contracts',
        summary:
          'Corporate structuring, commercial contract negotiation, international investments, governance, and prevention of business disputes.',
        description:
          'We advise domestic and foreign companies on market entry, daily operations, and strategic transactions with a pragmatic focus on legal certainty and business continuity.',
        interventions: [
          'Incorporation of companies, subsidiaries, branches, and strategic partnerships (joint ventures and shareholders’ agreements)',
          'Drafting, auditing, and negotiating complex commercial contracts (distribution, services, supply, NDAs)',
          'Support for foreign investors and legal due diligence reviews',
          'Corporate governance, company secretarial support, and shareholder or partner dispute resolution',
        ],
        jurisdictionNote:
          'Bicultural counsel bridging Algerian civil law requirements with Canadian and international contracting standards.',
        typicalClients: 'SMEs, international groups, funds and investors, founders',
        image: FIRM_IMAGES.affaires,
        imageAlt: 'Ribbon-bound contract dossier with fountain pen and wax seal on a navy leather desk pad',
      },
      {
        id: 'travail',
        index: '04',
        title: 'Employment Law',
        shortTitle: 'Employment Law',
        category: 'corporate',
        categoryLabel: 'Workplace Relations',
        summary:
          'Individual and collective labor relations, international mobility, workplace compliance, reorganizations, and labor litigation.',
        description:
          'Human capital is a decisive strategic lever. We advise employers and executives on securing employment agreements, regulatory compliance, and amicable or contentious dispute resolution.',
        interventions: [
          'Drafting and reviewing local and expatriate employment contracts, confidentiality, and non-compete clauses',
          'Labor compliance audits, internal regulations, workplace policies, and HR charters',
          'Guidance on disciplinary matters, dismissals, negotiated exits, and Algeria–Canada mobility',
          'Representation before labor courts and negotiation of settlement agreements',
        ],
        jurisdictionNote:
          'Operational command of Algerian labor law alongside awareness of Canadian employment and compliance standards.',
        typicalClients: 'HR departments, industrial groups, senior executives',
        image: FIRM_IMAGES.travail,
        imageAlt: 'Review and signing of an executive employment agreement',
      },
      {
        id: 'cybersecurite',
        index: '05',
        title: 'Cybersecurity',
        shortTitle: 'Cybersecurity & Data',
        category: 'public_tech',
        categoryLabel: 'Digital & Compliance',
        summary:
          'Personal data protection compliance, cyber governance, legal incident response, and technology contract structuring.',
        description:
          'As business digitization accelerates and regulations tighten, we help organizations anticipate legal risks involving information systems, data protection, and cyber incidents.',
        interventions: [
          'Compliance with personal data protection legislation (Algerian framework and Canadian requirements)',
          'Drafting privacy policies, IT acceptable-use charters, and data governance protocols',
          'Negotiating technology contracts: cloud, SaaS, hosting, managed services, and security clauses',
          'Crisis response and legal notification obligations following cybersecurity incidents or data breaches',
        ],
        jurisdictionNote:
          'Focus on cross-border data flows and compliance obligations between Algeria and North America.',
        typicalClients: 'Tech companies, financial institutions, multi-site corporate groups',
        image: FIRM_IMAGES.cybersecurite,
        imageAlt: 'Brushed-gold digital padlock shield and geometric circuits over dark navy background',
      },
      {
        id: 'propriete-intellectuelle',
        index: '06',
        title: 'Intellectual Property',
        shortTitle: 'Intellectual Property',
        category: 'public_tech',
        categoryLabel: 'Intangible Assets',
        summary:
          'Protection, valuation, and enforcement of trademarks, patents, software, know-how, and creations against infringement and unfair competition.',
        description:
          'Intangible assets represent a decisive share of enterprise value. We build pragmatic protection strategies and vigorously defend your rights in Algeria and abroad.',
        interventions: [
          'Filing, registration, and monitoring strategies for trademarks, trade names, and industrial designs',
          'Protection of software, copyright, databases, and trade secrets',
          'Drafting licensing, assignment, franchising, and R&D partnership agreements',
          'Enforcement actions against counterfeiting, unfair competition, and commercial passing off',
        ],
        jurisdictionNote:
          'Coordinated portfolio management and enforcement before competent national and regional IP offices.',
        typicalClients: 'Brands, software studios, pharmaceutical groups, innovative manufacturers',
        image: FIRM_IMAGES.proprieteIntellectuelle,
        imageAlt: 'Gold compass, prism, and technical drawings symbolizing intellectual property',
      },
      {
        id: 'marches-publics',
        index: '07',
        title: 'Public Procurement Law',
        shortTitle: 'Public Procurement',
        category: 'public_tech',
        categoryLabel: 'Public Contracting',
        summary:
          'End-to-end support for bidders and public partners, from tender preparation to contract execution and procurement appeals.',
        description:
          'We secure domestic and foreign companies’ participation in public tenders by ensuring strict adherence to tender specifications, award procedures, and execution rules.',
        interventions: [
          'Legal review of tender dossiers, technical specifications, and consortium structuring',
          'Preparation and risk-proofing of technical and financial bids as well as clarification requests',
          'Execution follow-up: amendments, price revisions, delay penalties, terminations, and final accounts',
          'Administrative reviews, petitions before competent commissions, and procurement litigation',
        ],
        jurisdictionNote:
          'Deep familiarity with evolving Algerian public procurement regulations and Canadian transparency principles.',
        typicalClients: 'International bidders, infrastructure contractors, service suppliers',
        image: FIRM_IMAGES.marchesPublics,
        imageAlt: 'Sealed public tender dossiers tied with navy ribbons before a civic colonnade',
      },
    ];
  }
  return [
    {
      id: 'construction',
      index: '01',
      title: 'قانون البناء',
      shortTitle: 'البناء',
      category: 'projets',
      categoryLabel: 'المشاريع والبنى التحتية',
      summary:
        'تأمين العقود، إدارة مخاطر الورشات، المطالبات، وتسوية النزاعات المرتبطة بالمشاريع العقارية والبنى التحتية.',
      description:
        'انطلاقاً من خبرة مزدوجة مكتسبة في الجزائر وكندا داخل مكاتب المحاماة والشركات، نرافق أصحاب المشاريع والمقاولين العامين ومكاتب الدراسات والمناولين طوال دورة حياة مشاريع البناء.',
      interventions: [
        'تحرير ومراجعة والتفاوض على عقود تسليم المفتاح وEPC والمناولة (النماذج المحلية ومعايير فيديك FIDIC)',
        'إدارة المخاطر التعاقدية، الملاحق، التأخرات في التنفيذ، والمطالبات المالية',
        'المتابعة القانونية للاستلام المؤقت والنهائي والضمانات القانونية والمسؤولية العشرية',
        'الوقاية من النزاعات وتسويتها عبر الوساطة والتحكيم التجاري والتقاضي',
      ],
      jurisdictionNote:
        'إتقان عقود الأشغال العمومية والخاصة في القانون الجزائري إضافة إلى الممارسات التعاقدية وإدارة المخاطر في كندا.',
      typicalClients: 'المرقون العقاريون، شركات البناء، مجموعات الهندسة، المستثمرون العقاريون',
      image: FIRM_IMAGES.construction,
      imageAlt: 'خوذة ورشة بيضاء وذهبية فوق مخططات معمارية وإنشائية',
    },
    {
      id: 'assurances',
      index: '02',
      title: 'قانون التأمينات',
      shortTitle: 'التأمينات',
      category: 'projets',
      categoryLabel: 'المخاطر والضمانات',
      summary:
        'تدقيق وثائق التأمين، تغطية المخاطر الصناعية والإنشائية الكبرى، المرافقة عند وقوع الحوادث ونزاعات التعويض.',
      description:
        'نتدخل إلى جانب المؤسسات والأفراد لهيكلة تغطية تأمينية تتلاءم مع حجم المخاطر الفعلية والدفاع عن حقوقهم أمام شركات التأمين وإعادة التأمين.',
      interventions: [
        'تحليل وتدقيق وثائق التأمين الشامل للورشات والمسؤولية المدنية المهنية والعشرية',
        'المرافقة أثناء الحوادث الكبرى: التصريحات، الخبرات الودية والقضائية، والتفاوض على التعويضات',
        'تقديم الاستشارة حول بنود الاستثناء وسقوف الضمان ونقل المخاطر في العقود التجارية',
        'نزاعات الضمان ودعاوى الحلول وإدارة الخلافات بين المؤمَّن لهم والوسطاء وشركات التأمين',
      ],
      jurisdictionNote:
        'مرافقة منسّقة تراعي التشريعات التأمينية الجزائرية ومعايير إدارة المطالبات في أمريكا الشمالية.',
      typicalClients: 'المؤمَّن لهم الصناعيون، أصحاب المشاريع، المسيرون، الأفراد',
      image: FIRM_IMAGES.assurances,
      imageAlt: 'ملف تحليلي مالي ورسوم بيانية على مكتب رخامي كحلي مع حاسبة ومحفظة جلدية',
    },
    {
      id: 'affaires',
      index: '03',
      title: 'قانون الأعمال',
      shortTitle: 'قانون الأعمال',
      category: 'corporate',
      categoryLabel: 'الشركات والعقود',
      summary:
        'هيكلة الشركات، التفاوض على العقود التجارية، الاستثمارات الدولية، الحوكمة، والوقاية من نزاعات الأعمال.',
      description:
        'نساعد الشركات الوطنية والأجنبية في التأسيس والنمو اليومي والعمليات الاستراتيجية، وفق مقاربة عملية تهدف إلى الأمن القانوني وانسيابية الأعمال.',
      interventions: [
        'تأسيس الشركات والفروع والمكاتب والشراكات الاستراتيجية (المشاريع المشتركة واتفاقيات الشركاء)',
        'تحرير وتدقيق والتفاوض على العقود التجارية المعقدة (التوزيع، الخدمات، التوريد، السرية)',
        'مرافقة المستثمرين الأجانب وإجراء الفحوصات القانونية المسبقة',
        'متابعة الحوكمة وأمانة سر الشركات وتسوية النزاعات بين الشركاء',
      ],
      jurisdictionNote:
        'استشارة ثنائية الثقافة تُمكّن من التوفيق بين متطلبات القانون المدني الجزائري والمعايير التعاقدية الكندية والدولية.',
      typicalClients: 'المؤسسات الصغيرة والمتوسطة، المجموعات الدولية، المستثمرون، المؤسسون',
      image: FIRM_IMAGES.affaires,
      imageAlt: 'ملف عقد مربوط بشريط كحلي مع قلم حبر وختم شمعي فوق مكتب جلدي',
    },
    {
      id: 'travail',
      index: '04',
      title: 'قانون العمل',
      shortTitle: 'قانون العمل',
      category: 'corporate',
      categoryLabel: 'علاقات العمل',
      summary:
        'علاقات العمل الفردية والجماعية، التنقل الدولي، الامتثال الاجتماعي، إعادة الهيكلة، ونزاعات العمل.',
      description:
        'يمثل رأس المال البشري رافعة استراتيجية أساسية. نرافق أرباب العمل والإطارات في تأمين علاقاتهم التعاقدية وضمان الامتثال القانوني وتسوية الخلافات ودياً أو قضائياً.',
      interventions: [
        'تحرير ومراجعة عقود العمل المحلية وعقود الاغتراب وبنود السرية وعدم المنافسة',
        'تدقيق الامتثال الاجتماعي، الأنظمة الداخلية، المواثيق، وسياسات الموارد البشرية',
        'المرافقة في الإجراءات التأديبية والتسريح والإنهاء التوافقي وحركية الإطارات بين الجزائر وكندا',
        'التمثيل أمام القضاء الاجتماعي والتفاوض على بروتوكولات الصلح',
      ],
      jurisdictionNote:
        'خبرة عملية في قانون العمل الجزائري مع إلمام بمعايير التشغيل والامتثال في كندا.',
      typicalClients: 'مديريات الموارد البشرية، المجموعات الصناعية، الإطارات المسيرة',
      image: FIRM_IMAGES.travail,
      imageAlt: 'مراجعة وتوقيع عقد عمل بين مسؤولين تنفيذيين',
    },
    {
      id: 'cybersecurite',
      index: '05',
      title: 'الأمن السيبراني',
      shortTitle: 'الأمن السيبراني والبيانات',
      category: 'public_tech',
      categoryLabel: 'الرقمنة والامتثال',
      summary:
        'الامتثال في مجال حماية البيانات الشخصية، الحوكمة السيبرانية، الاستجابة القانونية للحوادث، والتأطير التعاقدي للتقنيات.',
      description:
        'مع تسارع التحول الرقمي وتشديد الأطر القانونية، نساعد المؤسسات على استباق المخاطر القانونية المتعلقة بأنظمة المعلومات والبيانات والحوادث السيبرانية.',
      interventions: [
        'تحقيق الامتثال لتشريعات حماية البيانات الشخصية (الإطار الجزائري والمتطلبات الكندية)',
        'إعداد سياسات الخصوصية ومواثيق استعمال الأنظمة المعلوماتية وبروتوكولات حوكمة البيانات',
        'تحرير ومراجعة عقود التكنولوجيا: الحوسبة السحابية، البرمجيات كخدمة، الاستضافة، وبنود الأمان',
        'مرافقة الأزمات وإدارة التزامات الإشعار القانوني في حال وقوع حوادث سيبرانية أو خرق للبيانات',
      ],
      jurisdictionNote:
        'مراعاة تدفقات البيانات العابرة للحدود والتزامات الامتثال بين الجزائر وأمريكا الشمالية.',
      typicalClients: 'الشركات التقنية، المؤسسات المالية، المجموعات متعددة المواقع',
      image: FIRM_IMAGES.cybersecurite,
      imageAlt: 'درع أمان رقمي ذهبي مع قفل وشبكة هندسية على خلفية كحلية',
    },
    {
      id: 'propriete-intellectuelle',
      index: '06',
      title: 'الملكية الفكرية',
      shortTitle: 'الملكية الفكرية',
      category: 'public_tech',
      categoryLabel: 'الأصول غير المادية',
      summary:
        'حماية وتثمين والدفاع عن العلامات التجارية وبراءات الاختراع والبرمجيات والمهارات ضد التقليد والمنافسة غير المشروعة.',
      description:
        'تشكل الأصول غير المادية جزءاً حاسماً من قيمة أي مؤسسة. نبني استراتيجيات حماية عملية وندافع بفعالية عن حقوقكم في الجزائر وعلى الصعيد الدولي.',
      interventions: [
        'استراتيجية إيداع وتسجيل ومراقبة العلامات التجارية والأسماء التجارية والرسوم والنماذج',
        'حماية البرمجيات وحقوق المؤلف وقواعد البيانات والأسرار التجارية',
        'تحرير عقود الترخيص والتنازل عن الحقوق والامتياز وشراكات البحث والتطوير',
        'إجراءات مكافحة التقليد والمنافسة غير المشروعة والتطفل التجاري',
      ],
      jurisdictionNote:
        'تنسيق محافظ الحقوق واستراتيجيات الدفاع أمام الهيئات الوطنية والإقليمية المختصة.',
      typicalClients: 'العلامات التجارية، شركات البرمجيات، المجموعات الصيدلانية، الصناعيون المبتكرون',
      image: FIRM_IMAGES.proprieteIntellectuelle,
      imageAlt: 'بوصلة ذهبية ومخططات تقنية ترمز إلى الملكية الفكرية',
    },
    {
      id: 'marches-publics',
      index: '07',
      title: 'قانون الصفقات العمومية',
      shortTitle: 'الصفقات العمومية',
      category: 'public_tech',
      categoryLabel: 'الطلب العمومي',
      summary:
        'مرافقة شاملة للمتعهدين والشركاء العموميين من إعداد العروض حتى تنفيذ العقود والطعون.',
      description:
        'نؤمّن مشاركة المؤسسات الوطنية والأجنبية في المناقصات العمومية مع الحرص الصارم على احترام دفاتر الشروط وإجراءات الإبرام وقواعد التنفيذ.',
      interventions: [
        'التحليل القانوني لملفات المناقصات ودفاتر الشروط وهيكلة تجمعات الشركات',
        'إعداد وتأمين العروض التقنية والمالية وطلبات التوضيح',
        'المتابعة القانونية للتنفيذ: الملاحق، مراجعة الأسعار، غرامات التأخير، الفسخ، والكشوف النهائية',
        'الطعون الإدارية واللجوء إلى اللجان المختصة ومنازعات الطلب العمومي',
      ],
      jurisdictionNote:
        'مرافقة دقيقة لتطورات تنظيم الصفقات العمومية في الجزائر ومبادئ الشفافية الكندية.',
      typicalClients: 'المتعهدون الدوليون، شركات البنى التحتية، مزودو الخدمات',
      image: FIRM_IMAGES.marchesPublics,
      imageAlt: 'ملفات مناقصات عمومية مختومة بأشرطة كحلية أمام واجهة مؤسسة عمومية',
    },
  ];
}

export function getJurisdictions(lang: Language): JurisdictionPerspective[] {
  if (lang === 'fr') return JURISDICTIONS;
  if (lang === 'en') {
    return [
      {
        id: 'algerie',
        label: 'Algeria',
        eyebrow: 'Algiers Office',
        title: 'Local legal grounding supporting major domestic and foreign matters',
        description:
          'Our experience within established Algerian law firms and international groups enables precise navigation of Algeria’s regulatory, judicial, and administrative landscape.',
        points: [
          {
            title: 'Investment & market entry',
            detail: 'Company formation, partnership structuring, and regulatory clearance for projects in Algeria.',
          },
          {
            title: 'Public procurement & major works',
            detail: 'Mastery of public tendering rules, construction contracts, and execution disputes.',
          },
          {
            title: 'Representation & prevention',
            detail: 'Ongoing operational counsel, legal audits, and advocacy before competent courts.',
          },
        ],
        image: FIRM_IMAGES.algiers,
        imageAlt: 'Maqam Echahid monument overlooking the Bay of Algiers at sunrise',
      },
      {
        id: 'canada',
        label: 'Canada',
        eyebrow: 'Presence in Canada',
        title: 'Contractual, compliance, and risk management expertise across North America',
        description:
          'Enriched by private practice and in-house legal experience in Canada, our approach embeds rigorous standards of negotiation, governance, and risk prevention tailored to the Canadian market.',
        points: [
          {
            title: 'Contract negotiation & review',
            detail: 'Structuring demanding commercial agreements, technology partnerships, and industrial deals.',
          },
          {
            title: 'Construction risk management',
            detail: 'Preventive analysis of works contracts, change-order tracking, claims, and warranties.',
          },
          {
            title: 'Compliance & governance',
            detail: 'Internal policy frameworks, personal data protection, and enterprise cybersecurity.',
          },
        ],
        image: FIRM_IMAGES.canada,
        imageAlt: 'Bright morning view of downtown Montreal and the Saint Lawrence River',
      },
      {
        id: 'transfrontalier',
        label: 'Cross-border operations',
        eyebrow: 'Algeria — Canada Bridge',
        title: 'A single point of contact securing projects across two legal systems',
        description:
          'Cross-disciplinary familiarity with Algerian and Canadian legal frameworks eliminates cultural and contractual blind spots during expansion, co-development, or international subcontracting.',
        points: [
          {
            title: 'Harmonizing international contracts',
            detail: 'Governing law, arbitration, risk allocation, and compliance clauses aligned to both jurisdictions.',
          },
          {
            title: 'Growth & business mobility',
            detail: 'Supporting entrepreneurs, subsidiaries, and executives operating simultaneously between Algiers and Canada.',
          },
          {
            title: 'Strategic dispute coordination',
            detail: 'Preventing multi-jurisdictional disputes and ensuring cohesive, cost-effective defense.',
          },
        ],
        image: FIRM_IMAGES.hero,
        imageAlt: 'Scales of justice representing cross-border legal advisory',
      },
    ];
  }
  return [
    {
      id: 'algerie',
      label: 'الجزائر',
      eyebrow: 'مكتب الجزائر',
      title: 'حضور قانوني محلي لخدمة الملفات الوطنية والأجنبية الكبرى',
      description:
        'تتيح لنا تجربتنا في مكاتب محاماة مرموقة بالجزائر ومجموعات دولية التدخل بدقة داخل البيئة التنظيمية والقضائية والإدارية الجزائرية.',
      points: [
        {
          title: 'الاستثمار والتأسيس',
          detail: 'تأسيس الشركات وهيكلة الشراكات والتأمين التنظيمي للمشاريع في الجزائر.',
        },
        {
          title: 'الصفقات العمومية والأشغال الكبرى',
          detail: 'التحكم في تنظيم الصفقات العمومية وعقود البناء ومنازعات التنفيذ.',
        },
        {
          title: 'التمثيل والوقاية',
          detail: 'الاستشارة العملية المستمرة والتدقيق القانوني والدفاع أمام الجهات القضائية المختصة.',
        },
      ],
      image: FIRM_IMAGES.algiers,
      imageAlt: 'مقام الشهيد مطلاً على خليج الجزائر عند الصباح',
    },
    {
      id: 'canada',
      label: 'كندا',
      eyebrow: 'التواجد في كندا',
      title: 'خبرة تعاقدية وامتثال وإدارة مخاطر على مستوى أمريكا الشمالية',
      description:
        'تستمد مقاربتنا قوتها من الممارسة في مكاتب المحاماة والإدارات القانونية للشركات في كندا، وتُدمج أعلى معايير التفاوض والحوكمة والوقاية من المخاطر.',
      points: [
        {
          title: 'التفاوض ومراجعة العقود',
          detail: 'تأطير العقود التجارية والشراكات التقنية والاتفاقيات الصناعية الدقيقة.',
        },
        {
          title: 'إدارة مخاطر البناء',
          detail: 'التحليل الوقائي لعقود الأشغال ومتابعة التعديلات والمطالبات والضمانات.',
        },
        {
          title: 'الامتثال والحوكمة',
          detail: 'هيكلة السياسات الداخلية وحماية البيانات الشخصية والأمن السيبراني للشركات.',
        },
      ],
      image: FIRM_IMAGES.canada,
      imageAlt: 'إطلالة صباحية مشرقة على وسط مدينة مونتريال ونهر سانت لورانس',
    },
    {
      id: 'transfrontalier',
      label: 'عمليات عابرة للحدود',
      eyebrow: 'جسر الجزائر — كندا',
      title: 'مخاطب واحد لتأمين مشاريعكم بين نظامين قانونيين',
      description:
        'يمنع الإلمام المتبادل بالبيئتين القانونيتين الجزائرية والكندية الثغرات الثقافية والتعاقدية أثناء عمليات التوسع أو التطوير المشترك أو المناولة الدولية.',
      points: [
        {
          title: 'توحيد العقود الدولية',
          detail: 'بنود القانون الواجب التطبيق والتحكيم وتوزيع المخاطر والامتثال المكيّفة مع البلدين.',
        },
        {
          title: 'التوسع وحركية الأعمال',
          detail: 'مرافقة رواد الأعمال والفروع والإطارات العاملة في آنٍ واحد بين الجزائر وكندا.',
        },
        {
          title: 'التنسيق الاستراتيجي للنزاعات',
          detail: 'الوقاية من النزاعات متعددة الاختصاصات وضمان دفاع متماسك وفعّال اقتصادياً.',
        },
      ],
      image: FIRM_IMAGES.hero,
      imageAlt: 'ميزان العدالة رمزاً للاستشارة القانونية العابرة للحدود',
    },
  ];
}

export function getProcessSteps(lang: Language): ProcessStep[] {
  if (lang === 'fr') return PROCESS_STEPS;
  if (lang === 'en') {
    return [
      {
        index: '01',
        title: 'Listening & understanding the stakes',
        description:
          'Every mandate begins with a confidential conversation to grasp the economic, technical, and human dimensions of your situation.',
      },
      {
        index: '02',
        title: 'Structured legal diagnosis',
        description:
          'Methodical identification of applicable obligations, contractual or regulatory risks, and strategic options across Algeria and Canada.',
      },
      {
        index: '03',
        title: 'Practical legal strategy',
        description:
          'Clear, prioritized, and immediately actionable recommendations that protect your interests without slowing down business decisions.',
      },
      {
        index: '04',
        title: 'Execution & ongoing follow-up',
        description:
          'Drafting, negotiation, litigation, or arbitration representation with regular progress updates through to resolution.',
      },
    ];
  }
  return [
    {
      index: '01',
      title: 'الإصغاء وفهم الرهانات',
      description:
        'يبدأ كل ملف بمحادثة سرية تهدف إلى الإحاطة الدقيقة بالسياق الاقتصادي والتقني والإنساني لوضعيتكم.',
    },
    {
      index: '02',
      title: 'التشخيص القانوني المنهجي',
      description:
        'تحديد دقيق للالتزامات الواجبة والمخاطر التعاقدية أو التنظيمية وهامش المناورة المتاح في الجزائر وكندا.',
    },
    {
      index: '03',
      title: 'استراتيجية قانونية وعملية',
      description:
        'تقديم خيارات واضحة ومرتّبة وقابلة للتطبيق الفوري بما يضمن الأمن القانوني دون تعطيل قراراتكم.',
    },
    {
      index: '04',
      title: 'التنفيذ والمتابعة المستمرة',
      description:
        'التحرير والتفاوض والتمثيل أمام القضاء أو التحكيم مع إطلاع منتظم على التقدم حتى حسم الملف.',
    },
  ];
}

export function getOffices(lang: Language) {
  if (lang === 'fr') return OFFICES;
  if (lang === 'en') {
    return [
      {
        city: 'Algiers',
        country: 'Algeria',
        regionLabel: 'Algiers Office',
        phone: '+1(514)758-3615',
        email: 'ss-legalconseil@gmail.com',
        hours: 'Sunday – Thursday · 09:00 – 17:30 (CET)',
      },
      {
        city: 'Montreal',
        country: 'Canada',
        regionLabel: 'Canada Office',
        phone: '+1(514)758-3615',
        email: 'ss-legalconseil@gmail.com',
        hours: 'Monday – Friday · 09:00 – 17:30 (EST)',
      },
    ];
  }
  return [
    {
      city: 'الجزائر',
      country: 'الجزائر',
      regionLabel: 'مكتب الجزائر',
      phone: '+1(514)758-3615',
      email: 'ss-legalconseil@gmail.com',
      hours: 'الأحد – الخميس · 09:00 – 17:30 (CET)',
    },
    {
      city: 'مونتريال',
      country: 'كندا',
      regionLabel: 'مكتب كندا',
      phone: '+1(514)758-3615',
      email: 'ss-legalconseil@gmail.com',
      hours: 'الإثنين – الجمعة · 09:00 – 17:30 (EST)',
    },
  ];
}

export function getReferenceMandates(lang: Language): ReferenceMandate[] {
  if (lang === 'fr') return REFERENCE_MANDATES;
  if (lang === 'en') {
    return [
      {
        id: 'ref-construction-epc',
        index: '01',
        jurisdiction: 'Algérie',
        domain: 'Construction & Insurance',
        sector: 'Civil Works & Infrastructure',
        title: 'Contract negotiation and risk structuring for a turnkey industrial project',
        description:
          'Comprehensive review of an EPC contract and related subcontracts, alignment of performance bonds, and audit of contractors’ all-risks policies.',
      },
      {
        id: 'ref-marches-publics',
        index: '02',
        jurisdiction: 'Algérie',
        domain: 'Public Procurement',
        sector: 'Energy & Technical Services',
        title: 'Bidder advisory and execution amendment management',
        description:
          'Legal analysis of tender specifications, consortium structuring, follow-up on work orders, and securing revision and extension requests.',
      },
      {
        id: 'ref-canada-contrats',
        index: '03',
        jurisdiction: 'Canada',
        domain: 'Construction Law',
        sector: 'Real Estate & Engineering',
        title: 'Contractual risk management and in-house agreement review',
        description:
          'Preventive structuring of construction and supply agreements, change-order workflows, and internal compliance monitoring.',
      },
      {
        id: 'ref-transfrontalier-affaires',
        index: '04',
        jurisdiction: 'Transfrontalier',
        domain: 'Business Law',
        sector: 'Industry & Distribution',
        title: 'Structuring a commercial partnership between Algeria and Canada',
        description:
          'Drafting the partnership agreement and shareholders’ pact, defining governing law and dispute resolution clauses tailored to both jurisdictions.',
      },
      {
        id: 'ref-cyber-donnees',
        index: '05',
        jurisdiction: 'Transfrontalier',
        domain: 'Cybersecurity & IP',
        sector: 'Technology & Digital',
        title: 'Personal data compliance and international software contracts',
        description:
          'Audit of cross-border data flows, privacy policies, cloud/SaaS security clauses, and protection of software intellectual property rights.',
      },
      {
        id: 'ref-travail-mobilite',
        index: '06',
        jurisdiction: 'Algérie',
        domain: 'Employment Law',
        sector: 'International Groups',
        title: 'Labor compliance audit and executive contract structuring',
        description:
          'Review of local and expatriate employment agreements, confidentiality and non-compete clauses, and support during negotiated departures.',
      },
    ];
  }
  return [
    {
      id: 'ref-construction-epc',
      index: '01',
      jurisdiction: 'Algérie',
      domain: 'البناء والتأمينات',
      sector: 'الأشغال العمومية والبنى التحتية',
      title: 'التفاوض التعاقدي وتأمين مشروع صناعي بصيغة تسليم المفتاح',
      description:
        'مراجعة شاملة لعقد EPC وعقود المناولة المرتبطة به، وتنسيق ضمانات حسن التنفيذ وتدقيق وثائق التأمين الشامل للورشة.',
    },
    {
      id: 'ref-marches-publics',
      index: '02',
      jurisdiction: 'Algérie',
      domain: 'الصفقات العمومية',
      sector: 'الطاقة والخدمات التقنية',
      title: 'مرافقة المتعهدين وإدارة ملاحق تنفيذ الصفقات',
      description:
        'تحليل دفتر الشروط وتشكيل تجمع المؤسسات ومتابعة أوامر الخدمة وتأمين طلبات المراجعة وتمديد الآجال.',
    },
    {
      id: 'ref-canada-contrats',
      index: '03',
      jurisdiction: 'Canada',
      domain: 'قانون البناء',
      sector: 'العقار والهندسة',
      title: 'إدارة المخاطر التعاقدية ومراجعة اتفاقيات الشركات',
      description:
        'تأطير وقائي لعقود البناء والتوريد، وإرساء إجراءات إدارة التعديلات (Change Orders) ومتابعة الامتثال الداخلي.',
    },
    {
      id: 'ref-transfrontalier-affaires',
      index: '04',
      jurisdiction: 'Transfrontalier',
      domain: 'قانون الأعمال',
      sector: 'الصناعة والتوزيع',
      title: 'هيكلة شراكة تجارية بين الجزائر وكندا',
      description:
        'تحرير اتفاقية الشراكة وميثاق الشركاء وتحديد بنود القانون الواجب التطبيق وتسوية النزاعات الملائمة للنظامين القانونيين.',
    },
    {
      id: 'ref-cyber-donnees',
      index: '05',
      jurisdiction: 'Transfrontalier',
      domain: 'الأمن السيبراني والملكية الفكرية',
      sector: 'التكنولوجيا والرقمنة',
      title: 'الامتثال لحماية البيانات الشخصية وعقود البرمجيات الدولية',
      description:
        'تدقيق تدفقات البيانات العابرة للحدود وإعداد سياسات الخصوصية وبنود أمن السحابة وحماية حقوق الملكية الفكرية للبرمجيات.',
    },
    {
      id: 'ref-travail-mobilite',
      index: '06',
      jurisdiction: 'Algérie',
      domain: 'قانون العمل',
      sector: 'المجموعات الدولية',
      title: 'تدقيق الامتثال الاجتماعي وتأمين عقود الإطارات المسيرة',
      description:
        'مراجعة عقود العمل المحلية وعقود الاغتراب وتحرير بنود السرية وعدم المنافسة والمرافقة أثناء الإنهاء التوافقي للعقود.',
    },
  ];
}

export function getClientSectors(lang: Language): ClientSector[] {
  if (lang === 'fr') return CLIENT_SECTORS;
  if (lang === 'en') {
    return [
      {
        index: '01',
        title: 'Construction & Infrastructure',
        detail: 'Project owners, general contractors, engineering firms, and subcontractors.',
      },
      {
        index: '02',
        title: 'Insurance & Industrial Risks',
        detail: 'Commercial policyholders, industrial groups, and complex claims matters.',
      },
      {
        index: '03',
        title: 'Technology & Intangible Assets',
        detail: 'Software publishers, digital providers, brands, and innovative teams.',
      },
      {
        index: '04',
        title: 'Businesses, Investors & Individuals',
        detail: 'International groups, growing SMEs, executives, and private client matters.',
      },
    ];
  }
  return [
    {
      index: '01',
      title: 'البناء والبنى التحتية',
      detail: 'أصحاب المشاريع والمقاولون العامون ومكاتب الدراسات والمناولون.',
    },
    {
      index: '02',
      title: 'التأمينات والمخاطر الصناعية',
      detail: 'المؤمَّن لهم المهنيون والمجموعات الصناعية وملفات الحوادث المعقدة.',
    },
    {
      index: '03',
      title: 'التكنولوجيا والأصول غير المادية',
      detail: 'مطوّرو البرمجيات ومقدمو الخدمات الرقمية والعلامات التجارية والفرق المبتكرة.',
    },
    {
      index: '04',
      title: 'الشركات والمستثمرون والأفراد',
      detail: 'المجموعات الدولية والمؤسسات النامية والمسيرون والملفات الخاصة.',
    },
  ];
}

export function getJurisdictionBadgeLabel(
  jurisdiction: 'Algérie' | 'Canada' | 'Transfrontalier',
  lang: Language
): string {
  if (lang === 'fr') return jurisdiction;
  if (lang === 'en') {
    if (jurisdiction === 'Algérie') return 'Algeria';
    if (jurisdiction === 'Transfrontalier') return 'Cross-border';
    return 'Canada';
  }
  if (jurisdiction === 'Algérie') return 'الجزائر';
  if (jurisdiction === 'Transfrontalier') return 'عابر للحدود';
  return 'كندا';
}
