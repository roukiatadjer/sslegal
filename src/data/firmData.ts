export type PracticeCategory = 'all' | 'projets' | 'corporate' | 'public_tech';

export interface PracticeArea {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<PracticeCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  description: string;
  interventions: string[];
  jurisdictionNote: string;
  typicalClients: string;
  image: string;
  imageAlt: string;
}

export interface JurisdictionPerspective {
  id: 'algerie' | 'canada' | 'transfrontalier';
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  points: { title: string; detail: string }[];
  image: string;
  imageAlt: string;
}

export interface CoreValue {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export type ReferenceJurisdiction = 'all' | 'Algérie' | 'Canada' | 'Transfrontalier';

export interface ReferenceMandate {
  id: string;
  index: string;
  jurisdiction: Exclude<ReferenceJurisdiction, 'all'>;
  domain: string;
  sector: string;
  title: string;
  description: string;
}

export interface ClientSector {
  index: string;
  title: string;
  detail: string;
}

export const FIRM_IMAGES = {
  hero: '/src/assets/images/hero_balance_justice_1798282721958.jpg',
  algiers: '/src/assets/images/maqam_echahid_three_ribs_1798282722506.jpg',
  canada: '/src/assets/images/montreal_morning_1798282722782.jpg',
  construction: '/src/assets/images/domain_construction_blueprint_1798282984188.jpg',
  assurances: '/src/assets/images/domain_assurances_finances_clean_1798286292939.jpg',
  affaires: '/src/assets/images/domain_affaires_contrat_1798286133258.jpg',
  travail: '/src/assets/images/domain_travail_new_1798282723869.jpg',
  cybersecurite: '/src/assets/images/domain_cyber_shield_no_people_1798283207607.jpg',
  proprieteIntellectuelle: '/src/assets/images/domain_pi_new_1798282724430.jpg',
  marchesPublics: '/src/assets/images/domain_marches_publics_tender_1798282986682.jpg',
};

export interface PartnerProfile {
  id: string;
  monogram: string;
  name: string;
  role: string;
  jurisdictions: string;
  summary: string;
  bio: string[];
  commitmentLabel?: string;
  commitment?: string;
  focusAreas: string[];
  languages: string;
}

export const FOUNDERS: PartnerProfile[] = [
  {
    id: 'benabid-selma',
    monogram: 'SB',
    name: 'Maître Selma Benabid',
    role: 'Avocate – Conseil et contentieux en droit des affaires',
    jurisdictions: 'Algérie & Canada',
    summary:
      'Forte de plus de 16 années d’expérience professionnelle en Algérie et au Canada, acquises au sein de cabinets d’avocats et d’environnements d’entreprise, Maître Selma Benabid accompagne une clientèle nationale et internationale dans la prévention, la gestion et la résolution de ses problématiques juridiques.',
    bio: [
      'Forte de plus de 16 années d’expérience professionnelle en Algérie et au Canada, acquises au sein de cabinets d’avocats et d’environnements d’entreprise, Maître Selma Benabid accompagne une clientèle nationale et internationale dans la prévention, la gestion et la résolution de ses problématiques juridiques.',
      'Elle conseille et représente aussi bien les particuliers que les professionnels, les entreprises et les investisseurs, en veillant à la protection de leurs intérêts et à la sécurisation de leurs opérations.',
      'Son expertise s’étend notamment au droit des sociétés et des investissements, au droit commercial, au droit du travail, au droit des assurances et au droit de la construction, ainsi qu’au contentieux civil et commercial. Elle intervient également dans le cadre d’audits juridiques, de procédures de recouvrement de créances, de reconnaissance et d’exécution des décisions judiciaires étrangères (exequatur), ainsi qu’en matière de mobilité professionnelle internationale.',
      'Son expérience canadienne lui a permis de développer une expertise approfondie en négociation contractuelle, conformité juridique et gestion des risques, renforçant ainsi sa capacité à appréhender des enjeux juridiques dans des contextes nationaux et internationaux.',
      'Formée en Algérie et à l’Université de Montréal, Maître Selma Benabid maîtrise l’arabe, le français et l’anglais. Elle fonde son approche sur la rigueur juridique, la disponibilité et la recherche de solutions concrètes, en accordant une attention particulière aux enjeux et aux objectifs de chaque client.',
    ],
    commitmentLabel: 'Son engagement',
    commitment:
      'Offrir un accompagnement juridique personnalisé, stratégique et efficace, fondé sur la confiance, la compétence et la défense des intérêts de ses clients.',
    focusAreas: [
      'Droit des sociétés & investissements',
      'Droit commercial & contentieux',
      'Droit du travail & assurances',
      'Droit de la construction',
      'Audits juridiques & recouvrement',
      'Exequatur & mobilité internationale',
    ],
    languages: 'Arabe · Français · Anglais',
  },
  {
    id: 'hamza-selma',
    monogram: 'SH',
    name: 'Maître Selma Hamza',
    role: 'Avocate – Droit des affaires, propriété intellectuelle et arbitrage international',
    jurisdictions: 'Algérie & Canada',
    summary:
      'Avocate au Barreau d’Alger depuis 2010, Maître Selma Hamza possède plus de quinze ans d’expérience dans l’accompagnement juridique des entreprises nationales et internationales.',
    bio: [
      'Avocate au Barreau d’Alger depuis 2010, Maître Selma Hamza possède plus de quinze ans d’expérience dans l’accompagnement juridique des entreprises nationales et internationales.',
      'Elle intervient principalement en droit des affaires, droit des sociétés, négociation contractuelle, propriété intellectuelle et technologies de l’information (IP/IT), ainsi qu’en contentieux et arbitrage commercial international.',
      'Son parcours se distingue par une expertise dans la gestion de dossiers complexes impliquant notamment des groupes internationaux des secteurs pharmaceutique, informatique et audiovisuel, ainsi que par une expérience au sein du cabinet Osler, Hoskin & Harcourt à Montréal et en qualité de Legal Counsel au sein d’une multinationale pharmaceutique.',
      'Titulaire de diplômes en droit obtenus en Algérie et au Canada, et ayant poursuivi une spécialisation en droit des technologies à l’Université de Montréal, elle intervient en arabe, français, anglais et espagnol.',
    ],
    focusAreas: [
      'Droit des affaires & sociétés',
      'Négociation contractuelle',
      'Propriété intellectuelle & IP/IT',
      'Contentieux & arbitrage international',
    ],
    languages: 'Arabe · Français · Anglais · Espagnol',
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    title: 'Rigueur',
    description:
      'Analyse juridique approfondie et maîtrise précise des textes applicables en Algérie comme au Canada pour sécuriser chaque décision.',
  },
  {
    index: '02',
    title: 'Disponibilité',
    description:
      'Présence constante aux côtés des dirigeants, équipes projets et particuliers, avec une réactivité adaptée aux fuseaux horaires d’Alger et d’Amérique du Nord.',
  },
  {
    index: '03',
    title: 'Confidentialité',
    description:
      'Protection absolue des informations sensibles, des stratégies commerciales et des échanges privilégiés couverts par le secret professionnel.',
  },
  {
    index: '04',
    title: 'Confiance',
    description:
      'Relation durable bâtie sur la transparence des honoraires, la clarté des avis juridiques et l’écoute des enjeux opérationnels propres à chaque client.',
  },
];

export const PRACTICE_CATEGORIES: { id: PracticeCategory; label: string }[] = [
  { id: 'all', label: 'Tous les domaines' },
  { id: 'projets', label: 'Construction & Assurances' },
  { id: 'corporate', label: 'Affaires & Social' },
  { id: 'public_tech', label: 'Tech, PI & Marchés Publics' },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'construction',
    index: '01',
    title: 'Droit de la construction',
    shortTitle: 'Construction',
    category: 'projets',
    categoryLabel: 'Projets & Infrastructures',
    summary:
      'Sécurisation contractuelle, gestion des risques de chantier, réclamations et résolution des litiges liés aux projets immobiliers et d’infrastructures.',
    description:
      'Forts d’une double pratique acquise en Algérie et au Canada en cabinet et en entreprise, nous accompagnons maîtres d’ouvrage, entrepreneurs généraux, bureaux d’études et sous-traitants tout au long du cycle de vie des projets de construction.',
    interventions: [
      'Rédaction, révision et négociation de contrats EPC, clé en main, maîtrise d’œuvre et sous-traitance (modèles locaux et standards FIDIC)',
      'Gestion des risques contractuels, avenants, retards d’exécution et réclamations financières',
      'Suivi juridique des réceptions provisoires et définitives, garanties légales et responsabilité décennale',
      'Prévention et règlement des différends : médiation, arbitrage commercial et contentieux judiciaire',
    ],
    jurisdictionNote:
      'Maîtrise des contrats de travaux publics et privés en droit algérien ainsi que des pratiques contractuelles et de gestion des risques au Canada.',
    typicalClients: 'Promoteurs, entreprises BTP, groupes d’ingénierie, investisseurs immobiliers',
    image: FIRM_IMAGES.construction,
    imageAlt: 'Casque de chantier blanc et doré posé sur des plans d’architecture et de construction',
  },
  {
    id: 'assurances',
    index: '02',
    title: 'Droit des assurances',
    shortTitle: 'Assurances',
    category: 'projets',
    categoryLabel: 'Risques & Garanties',
    summary:
      'Audit de polices, couverture des grands risques industriels et de construction, accompagnement lors de sinistres et contentieux d’indemnisation.',
    description:
      'Nous intervenons aux côtés des entreprises et des particuliers pour structurer une protection assurantielle cohérente avec leurs expositions réelles et défendre leurs droits face aux compagnies d’assurances et réassureurs.',
    interventions: [
      'Analyse et audit de polices d’assurance tous risques chantier, responsabilité civile professionnelle et décennale',
      'Accompagnement lors de sinistres majeurs : déclarations, expertises amiables ou judiciaires et négociation des indemnités',
      'Conseil sur les clauses d’exclusion, franchises, plafonds de garantie et transfert de risques dans les contrats commerciaux',
      'Contentieux de la garantie, recours subrogatoires et gestion des litiges entre assurés, courtiers et assureurs',
    ],
    jurisdictionNote:
      'Accompagnement coordonné avec les réglementations assurantielles algériennes et les standards de gestion des sinistres nord-américains.',
    typicalClients: 'Assurés industriels, maîtres d’ouvrage, dirigeants, particuliers',
    image: FIRM_IMAGES.assurances,
    imageAlt: 'Dossier financier et graphique ouvert sur bureau en marbre bleu marine avec calculatrice, stylo et portefeuille en cuir',
  },
  {
    id: 'affaires',
    index: '03',
    title: 'Droit des affaires',
    shortTitle: 'Droit des affaires',
    category: 'corporate',
    categoryLabel: 'Corporate & Contrats',
    summary:
      'Structuration sociétaire, négociation de contrats commerciaux, investissements internationaux, gouvernance et prévention des contentieux d’entreprise.',
    description:
      'Nous assistons les sociétés nationales et étrangères dans leur implantation, leur développement quotidien et leurs opérations stratégiques, avec une approche pragmatique orientée vers la sécurité juridique et la fluidité des affaires.',
    interventions: [
      'Constitution de sociétés, filiales, succursales et partenariats stratégiques (joint-ventures et pactes d’associés)',
      'Rédaction, audit et négociation de contrats commerciaux complexes (distribution, prestation de services, approvisionnement, NDA)',
      'Accompagnement des investisseurs étrangers et audits juridiques préalables (due diligence)',
      'Suivi juridique de la gouvernance, secrétariat corporatif et règlement des litiges entre associés ou partenaires',
    ],
    jurisdictionNote:
      'Conseil biculturel permettant d’harmoniser les exigences de droit civil algérien avec les standards contractuels canadiens et internationaux.',
    typicalClients: 'PME, groupes internationaux, fonds et investisseurs, fondateurs',
    image: FIRM_IMAGES.affaires,
    imageAlt: 'Contrat relié d’un ruban bleu marine avec stylo plume et sceau de cire sur sous-main en cuir',
  },
  {
    id: 'travail',
    index: '04',
    title: 'Droit du travail',
    shortTitle: 'Droit du travail',
    category: 'corporate',
    categoryLabel: 'Relations Sociales',
    summary:
      'Relations individuelles et collectives, mobilité internationale, conformité sociale, réorganisations et gestion des contentieux prud’homaux.',
    description:
      'Le capital humain constitue un levier stratégique majeur. Nous accompagnons les employeurs et les cadres dans la sécurisation de leurs relations contractuelles, la conformité réglementaire et la résolution apaisée ou contentieuse des conflits.',
    interventions: [
      'Rédaction et révision des contrats de travail locaux et d’expatriation, clauses de confidentialité et de non-concurrence',
      'Audit de conformité sociale, règlements intérieurs, chartes internes et politiques de ressources humaines',
      'Accompagnement en matière de discipline, licenciements, ruptures négociées et gestion de la mobilité Algérie–Canada',
      'Représentation devant les juridictions sociales et négociation de protocoles transactionnels',
    ],
    jurisdictionNote:
      'Expertise opérationnelle sur le droit social algérien et sensibilisation aux normes d’emploi et de conformité au Canada.',
    typicalClients: 'Directions des ressources humaines, groupes industriels, cadres dirigeants',
    image: FIRM_IMAGES.travail,
    imageAlt: 'Signature et révision d’un contrat de travail entre dirigeants',
  },
  {
    id: 'cybersecurite',
    index: '05',
    title: 'Cybersécurité',
    shortTitle: 'Cybersécurité & Données',
    category: 'public_tech',
    categoryLabel: 'Numérique & Conformité',
    summary:
      'Conformité en protection des données personnelles, gouvernance cyber, réponse juridique aux incidents et encadrement contractuel des technologies.',
    description:
      'Face à la numérisation accélérée des activités et au durcissement des cadres législatifs, nous aidons les organisations à anticiper les risques juridiques liés aux systèmes d’information, à la donnée et aux cyberincidents.',
    interventions: [
      'Mise en conformité avec les législations relatives à la protection des données personnelles (notamment cadre algérien et exigences canadiennes)',
      'Élaboration de politiques de confidentialité, chartes informatiques et protocoles de gouvernance de la donnée',
      'Rédaction et négociation de contrats technologiques : cloud, SaaS, hébergement, infogérance et clauses de sécurité',
      'Accompagnement de crise et gestion des obligations de notification en cas d’incident de cybersécurité ou de violation de données',
    ],
    jurisdictionNote:
      'Prise en compte des flux transfrontaliers de données et des obligations de conformité entre l’Algérie et l’Amérique du Nord.',
    typicalClients: 'Entreprises technologiques, établissements financiers, groupes multisites',
    image: FIRM_IMAGES.cybersecurite,
    imageAlt: 'Bouclier de sécurité numérique doré avec cadenas et réseau géométrique sur fond bleu marine',
  },
  {
    id: 'propriete-intellectuelle',
    index: '06',
    title: 'Propriété intellectuelle',
    shortTitle: 'Propriété intellectuelle',
    category: 'public_tech',
    categoryLabel: 'Actifs Immatériels',
    summary:
      'Protection, valorisation et défense des marques, brevets, logiciels, savoir-faire et créations face à la contrefaçon et la concurrence déloyale.',
    description:
      'Les actifs immatériels représentent une part décisive de la valeur d’une entreprise. Nous structurons des stratégies de protection pragmatiques et défendons efficacement vos droits en Algérie et à l’international.',
    interventions: [
      'Stratégie de dépôt, enregistrement et surveillance de marques, noms commerciaux, dessins et modèles',
      'Protection des créations logicielles, droits d’auteur, bases de données et secrets d’affaires',
      'Rédaction de contrats de licence, cession de droits, franchise et partenariats de recherche et développement',
      'Actions de lutte contre la contrefaçon, la concurrence déloyale et le parasitisme commercial',
    ],
    jurisdictionNote:
      'Coordination des portefeuilles de titres et des stratégies de défense devant les offices nationaux et régionaux compétents.',
    typicalClients: 'Marques, studios numériques, groupes pharmaceutiques, industriels innovants',
    image: FIRM_IMAGES.proprieteIntellectuelle,
    imageAlt: 'Compas doré, prisme et plans techniques symbolisant la propriété intellectuelle',
  },
  {
    id: 'marches-publics',
    index: '07',
    title: 'Droit des marchés publics',
    shortTitle: 'Marchés publics',
    category: 'public_tech',
    categoryLabel: 'Commande Publique',
    summary:
      'Accompagnement complet des soumissionnaires et partenaires publics, de la préparation des offres jusqu’à l’exécution contractuelle et aux recours.',
    description:
      'Nous sécurisons la participation des entreprises nationales et étrangères aux appels d’offres publics en veillant au respect strict des cahiers des charges, des procédures de passation et des règles d’exécution.',
    interventions: [
      'Analyse juridique des dossiers d’appel d’offres, cahiers des charges et montage des groupements d’entreprises',
      'Préparation et sécurisation des offres techniques et financières ainsi que des demandes d’éclaircissement',
      'Suivi juridique de l’exécution : avenants, actualisation des prix, pénalités de retard, résiliation et décomptes',
      'Recours gracieux, saisine des commissions compétentes et contentieux administratif de la commande publique',
    ],
    jurisdictionNote:
      'Accompagnement approfondi des évolutions réglementaires des marchés publics en Algérie et des principes de transparence canadiens.',
    typicalClients: 'Soumissionnaires internationaux, entreprises d’infrastructures, fournisseurs de services',
    image: FIRM_IMAGES.marchesPublics,
    imageAlt: 'Dossiers d’appels d’offres scellés de rubans bleu marine devant une institution publique',
  },
];

export const JURISDICTIONS: JurisdictionPerspective[] = [
  {
    id: 'algerie',
    label: 'Algérie',
    eyebrow: 'Bureau d’Alger',
    title: 'Ancrage juridique local au service des grands dossiers nationaux et étrangers',
    description:
      'Notre expérience au sein de cabinets d’avocats reconnus en Algérie et de groupes internationaux nous permet d’intervenir avec précision dans l’environnement réglementaire, judiciaire et administratif algérien.',
    points: [
      {
        title: 'Investissement & implantation',
        detail: 'Constitution de sociétés, structuration de partenariats et sécurisation réglementaire des projets en Algérie.',
      },
      {
        title: 'Commande publique & grands travaux',
        detail: 'Maîtrise de la réglementation des marchés publics, des contrats de construction et du contentieux d’exécution.',
      },
      {
        title: 'Représentation & prévention',
        detail: 'Conseil opérationnel continu, audits juridiques et défense des intérêts devant les juridictions compétentes.',
      },
    ],
    image: FIRM_IMAGES.algiers,
    imageAlt: 'Monument Maqam Echahid dominant la baie d’Alger au lever du jour',
  },
  {
    id: 'canada',
    label: 'Canada',
    eyebrow: 'Présence au Canada',
    title: 'Expertise contractuelle, conformité et gestion des risques à l’échelle nord-américaine',
    description:
      'Enrichie par une pratique en cabinet et au sein de directions juridiques d’entreprise au Canada, notre approche intègre les standards rigoureux de négociation, de gouvernance et de prévention des risques propres au marché canadien.',
    points: [
      {
        title: 'Négociation & révision contractuelle',
        detail: 'Encadrement de contrats commerciaux, partenariats technologiques et accords industriels exigeants.',
      },
      {
        title: 'Gestion des risques construction',
        detail: 'Analyse préventive des contrats de chantier, suivi des modifications, réclamations et garanties.',
      },
      {
        title: 'Conformité & gouvernance',
        detail: 'Structuration de politiques internes, protection des données personnelles et cybersécurité d’entreprise.',
      },
    ],
    image: FIRM_IMAGES.canada,
    imageAlt: 'Vue matinale lumineuse du centre-ville de Montréal et du fleuve Saint-Laurent',
  },
  {
    id: 'transfrontalier',
    label: 'Opérations transfrontalières',
    eyebrow: 'Passerelle Algérie — Canada',
    title: 'Un interlocuteur unique pour sécuriser vos projets entre deux systèmes juridiques',
    description:
      'La connaissance croisée des environnements juridiques algérien et canadien évite les angles morts culturels et contractuels lors des opérations d’expansion, de co-développement ou de sous-traitance internationale.',
    points: [
      {
        title: 'Harmonisation des contrats internationaux',
        detail: 'Clauses de droit applicable, arbitrage, partage des risques et conformité adaptées aux deux juridictions.',
      },
      {
        title: 'Développement & mobilité d’affaires',
        detail: 'Accompagnement des entrepreneurs, filiales et cadres opérant simultanément entre Alger et le Canada.',
      },
      {
        title: 'Coordination stratégique des différends',
        detail: 'Prévention des litiges multi-juridictionnels et défense cohérente dans un souci d’efficacité économique.',
      },
    ],
    image: FIRM_IMAGES.hero,
    imageAlt: 'Salle de conseil internationale de S&S Legal Conseil conçue pour les réunions transfrontalières',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Écoute & compréhension des enjeux',
    description:
      'Chaque mandat débute par un échange confidentiel visant à cerner précisément le contexte économique, technique et humain de votre situation.',
  },
  {
    index: '02',
    title: 'Diagnostic juridique structuré',
    description:
      'Identification méthodique des obligations applicables, des risques contractuels ou réglementaires et des marges de manœuvre en Algérie comme au Canada.',
  },
  {
    index: '03',
    title: 'Stratégie juridique et pratique',
    description:
      'Formulation d’options claires, hiérarchisées et immédiatement actionnables, privilégant la sécurité juridique sans freiner vos décisions.',
  },
  {
    index: '04',
    title: 'Exécution & suivi durable',
    description:
      'Rédaction, négociation, représentation contentieuse ou arbitrale avec un point d’avancement régulier jusqu’à la résolution du dossier.',
  },
];

export const OFFICES = [
  {
    city: 'Alger',
    country: 'Algérie',
    regionLabel: 'Bureau d’Alger',
    phone: '+1(514)758-3615',
    email: 'ss-legalconseil@gmail.com',
    hours: 'Dimanche – Jeudi · 09h00 – 17h30 (CET)',
  },
  {
    city: 'Montréal',
    country: 'Canada',
    regionLabel: 'Bureau du Canada',
    phone: '+1(514)758-3615',
    email: 'ss-legalconseil@gmail.com',
    hours: 'Lundi – Vendredi · 09h00 – 17h30 (EST)',
  },
];

export const REFERENCE_MANDATES: ReferenceMandate[] = [
  {
    id: 'ref-construction-epc',
    index: '01',
    jurisdiction: 'Algérie',
    domain: 'Construction & Assurances',
    sector: 'BTP & Infrastructures',
    title: 'Négociation contractuelle et sécurisation d’un projet industriel clé en main',
    description:
      'Revue complète d’un contrat EPC et des contrats de sous-traitance associés, articulation des garanties de bonne exécution et audit des polices tous risques chantier.',
  },
  {
    id: 'ref-marches-publics',
    index: '02',
    jurisdiction: 'Algérie',
    domain: 'Marchés publics',
    sector: 'Énergie & Services Techniques',
    title: 'Accompagnement de soumissionnaires et gestion des avenants d’exécution',
    description:
      'Analyse juridique du cahier des charges, montage du groupement d’entreprises, suivi des ordres de service et sécurisation des demandes de révision et de prolongation de délai.',
  },
  {
    id: 'ref-canada-contrats',
    index: '03',
    jurisdiction: 'Canada',
    domain: 'Droit de la construction',
    sector: 'Immobilier & Ingénierie',
    title: 'Gestion des risques contractuels et révision d’accords en entreprise',
    description:
      'Encadrement préventif des contrats de construction et de fourniture, mise en place de procédures de gestion des changements (change orders) et suivi de la conformité interne.',
  },
  {
    id: 'ref-transfrontalier-affaires',
    index: '04',
    jurisdiction: 'Transfrontalier',
    domain: 'Droit des affaires',
    sector: 'Industrie & Distribution',
    title: 'Structuration d’un partenariat commercial entre l’Algérie et le Canada',
    description:
      'Rédaction de l’accord de partenariat et du pacte d’associés, définition des clauses de droit applicable et de règlement des différends adaptées aux deux juridictions.',
  },
  {
    id: 'ref-cyber-donnees',
    index: '05',
    jurisdiction: 'Transfrontalier',
    domain: 'Cybersécurité & PI',
    sector: 'Technologies & Numérique',
    title: 'Mise en conformité données personnelles et contrats logiciels internationaux',
    description:
      'Audit des flux transfrontaliers de données, élaboration des politiques de confidentialité, clauses de sécurité cloud/SaaS et protection des droits de propriété intellectuelle sur les logiciels.',
  },
  {
    id: 'ref-travail-mobilite',
    index: '06',
    jurisdiction: 'Algérie',
    domain: 'Droit du travail',
    sector: 'Groupes Internationaux',
    title: 'Audit de conformité sociale et sécurisation des contrats de direction',
    description:
      'Révision des contrats de travail locaux et d’expatriation, rédaction des clauses de confidentialité et de non-concurrence, et accompagnement lors de ruptures négociées.',
  },
];

export const CLIENT_SECTORS: ClientSector[] = [
  {
    index: '01',
    title: 'Construction & Infrastructures',
    detail: 'Maîtres d’ouvrage, entrepreneurs généraux, bureaux d’études et sous-traitants.',
  },
  {
    index: '02',
    title: 'Assurances & Risques Industriels',
    detail: 'Assurés professionnels, groupes industriels et dossiers de sinistres complexes.',
  },
  {
    index: '03',
    title: 'Technologies & Actifs Immatériels',
    detail: 'Éditeurs de logiciels, prestataires numériques, marques et équipes innovantes.',
  },
  {
    index: '04',
    title: 'Entreprises, Investisseurs & Particuliers',
    detail: 'Groupes internationaux, PME en croissance, dirigeants et dossiers privés.',
  },
];
