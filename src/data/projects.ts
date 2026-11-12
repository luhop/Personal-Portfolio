import type { L } from '../contexts/LanguageContext';

export type VisualKey =
  | 'reports'
  | 'artikelfinder'
  | 'desk'
  | 'design-system'
  | 'vertragstool'
  | 'jobware-apps'
  | 'bewerbung2go';

export interface Project {
  id: string;
  /** Aktuelle Arbeit bei Rehasense oder frühere Arbeit bei Jobware */
  group: 'current' | 'earlier';
  period: string;
  company: string;
  title: L;
  type: L;
  /** Ein Satz für Liste und Seitenkopf */
  tagline: L;
  problem: L;
  solution: L;
  /** Was konkret gebaut oder geliefert wurde */
  built: L[];
  /** Nur belegte Zahlen und Fakten. Keine Schätzungen. */
  facts: { value: string; label: L }[];
  role: L[];
  stack: string[];
  visual: VisualKey;
}

export const projects: Project[] = [
  {
    id: 'vertriebs-reports',
    group: 'current',
    period: '2026',
    company: 'Rehasense',
    title: { de: 'Automatisierte Vertriebs-Reports', en: 'Automated sales reports' },
    type: { de: 'KI-Pipeline', en: 'AI pipeline' },
    tagline: {
      de: 'Aus einem monatlichen Umsatzexport entstehen neun fertige Excel-Reports. Ohne Handarbeit.',
      en: 'One monthly revenue export becomes nine finished Excel reports. No manual work.',
    },
    problem: {
      de: 'Jeden Monat wurde der Umsatzexport von Hand bereinigt und in neun Reports übertragen, jeder im Format, das die jeweilige Kundengruppe verlangt. Das kostete Zeit, und Encoding-Fehler in Kundennamen sorgten regelmäßig für falsche Zuordnungen.',
      en: 'Every month the revenue export was cleaned by hand and copied into nine reports, each in the format its customer group requires. It took time, and encoding errors in customer names regularly caused wrong matches.',
    },
    solution: {
      de: 'Eine Pipeline auf Basis von Claude Skills überführt den Export in eine bereinigte, einheitliche Datenbasis und erzeugt daraus alle neun Reports automatisch, inklusive Jahresvergleich und Prozentauswertungen.',
      en: 'A pipeline built on Claude Skills turns the export into one clean, consistent data set and generates all nine reports automatically, including year-over-year comparison and percentage analysis.',
    },
    built: [
      {
        de: 'Bereinigung und Normalisierung des monatlichen Umsatzexports',
        en: 'Cleaning and normalising the monthly revenue export',
      },
      {
        de: 'Neun kundengruppenspezifische Excel-Reports im jeweils geforderten Format',
        en: 'Nine customer-group-specific Excel reports in the required formats',
      },
      {
        de: 'Eine Konfiguration als Single Source of Truth für alle Reports',
        en: 'One configuration as the single source of truth for all reports',
      },
      {
        de: 'Fuzzy-Name-Resolver, der Encoding-Fehler in Namen auflöst',
        en: 'Fuzzy name resolver that fixes encoding errors in names',
      },
    ],
    facts: [
      { value: '9', label: { de: 'Reports pro Monat, automatisch erzeugt', en: 'reports per month, generated automatically' } },
      { value: '0', label: { de: 'Formelfehler in der Validierung', en: 'formula errors in validation' } },
      { value: '1', label: { de: 'Konfiguration als Single Source of Truth', en: 'configuration as single source of truth' } },
    ],
    role: [
      { de: 'Anforderungsanalyse', en: 'Requirements analysis' },
      { de: 'Konzeption', en: 'Concept' },
      { de: 'Umsetzung', en: 'Implementation' },
    ],
    stack: ['Claude Skills', 'Excel'],
    visual: 'reports',
  },
  {
    id: 'artikelfinder',
    group: 'current',
    period: '2026',
    company: 'Rehasense',
    title: { de: 'Rehasense Artikelfinder', en: 'Rehasense Article Finder' },
    type: { de: 'Web-App', en: 'Web app' },
    tagline: {
      de: 'Das Service Center findet jeden Artikel und jeden Preis in Sekunden statt in Preislisten.',
      en: 'The service center finds any article and price in seconds instead of in price lists.',
    },
    problem: {
      de: 'Artikel, Kundengruppen und Preise lagen in komplex aufgebauten Excel-Preislisten. Wer im Service Center eine Auskunft brauchte, musste die richtige Liste kennen und darin suchen.',
      en: 'Articles, customer groups and prices lived in complex Excel price lists. Anyone in the service center who needed an answer had to know the right list and search through it.',
    },
    solution: {
      de: 'Eine Web-App mit Suche, Filtern und Detailansicht über den gesamten Artikelstamm. Neue Preislisten werden per Excel-Upload eingelesen, ein Parser mit State-Machine versteht ihre Struktur.',
      en: 'A web app with search, filters and a detail view across the whole article base. New price lists are imported by Excel upload, and a state-machine parser understands their structure.',
    },
    built: [
      {
        de: 'Unscharfe Suche, Filter und Detailansicht über alle Artikel',
        en: 'Fuzzy search, filters and detail view across all articles',
      },
      {
        de: 'Excel-Upload zur Datenaktualisierung durch die Fachabteilung',
        en: 'Excel upload so the department can update the data itself',
      },
      {
        de: 'Parser mit State-Machine für komplex strukturierte Preislisten',
        en: 'State-machine parser for complex price list layouts',
      },
      {
        de: 'Austauschbare Auth- und Daten-Provider, Migration zu Microsoft Entra ID und Azure SQL vollständig dokumentiert',
        en: 'Swappable auth and data providers, migration to Microsoft Entra ID and Azure SQL fully documented',
      },
    ],
    facts: [
      { value: '≈370', label: { de: 'Artikel durchsuchbar', en: 'searchable articles' } },
      { value: '17', label: { de: 'Kundengruppen', en: 'customer groups' } },
      { value: '7', label: { de: 'Kategorien', en: 'categories' } },
    ],
    role: [
      { de: 'Konzeption', en: 'Concept' },
      { de: 'UI/UX-Design', en: 'UI/UX design' },
      { de: 'Entwicklung', en: 'Development' },
      { de: 'Architektur', en: 'Architecture' },
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Fuse.js', 'ExcelJS'],
    visual: 'artikelfinder',
  },
  {
    id: 'desk',
    group: 'current',
    period: '2026',
    company: 'Rehasense',
    title: { de: 'Rehasense Desk', en: 'Rehasense Desk' },
    type: { de: 'Internes Tool', en: 'Internal tool' },
    tagline: {
      de: 'Ein Werkzeug für das Service Center, das verstreute Excel-Listen ablöst.',
      en: 'One tool for the service center that replaces scattered Excel lists.',
    },
    problem: {
      de: 'Im Service Center liefen Abläufe über einzelne Excel-Listen, zum Beispiel die Verwaltung von Demogeräten beim Kunden. Listen wurden doppelt gepflegt, und der Stand war nie für alle derselbe.',
      en: 'Service center workflows ran on separate Excel lists, such as tracking demo devices at customers. Lists were maintained twice, and nobody shared the same state.',
    },
    solution: {
      de: 'Rehasense Desk bündelt diese Abläufe in einem internen Tool. Die Demoliste ist der erste Baustein, dazu kommt der nutzergesteuerte Versand rechnungsbezogener E-Mails.',
      en: 'Rehasense Desk brings these workflows into one internal tool. The demo list is the first module, joined by user-triggered sending of invoice-related emails.',
    },
    built: [
      {
        de: 'Demoliste: Verwaltung von Demogeräten beim Kunden',
        en: 'Demo list: tracking demo devices at customers',
      },
      {
        de: 'Nutzergesteuerter Versand rechnungsbezogener E-Mails wie Zahlungserinnerungen',
        en: 'User-triggered sending of invoice-related emails such as payment reminders',
      },
      {
        de: 'Gemeinsamer Datenstand statt paralleler Listen',
        en: 'One shared state instead of parallel lists',
      },
    ],
    facts: [],
    role: [
      { de: 'Prozessanalyse', en: 'Process analysis' },
      { de: 'Projektleitung', en: 'Project lead' },
      { de: 'Entwicklung', en: 'Development' },
    ],
    stack: [],
    visual: 'desk',
  },
  {
    id: 'design-system',
    group: 'current',
    period: '2026',
    company: 'Rehasense',
    title: { de: 'Rehasense Design System', en: 'Rehasense Design System' },
    type: { de: 'Design System', en: 'Design system' },
    tagline: {
      de: 'Die gemeinsame Grundlage, damit alle internen Tools wie aus einem Guss wirken.',
      en: 'The shared foundation that makes every internal tool feel like one product.',
    },
    problem: {
      de: 'Mit jedem neuen internen Tool wuchs die Gefahr, dass jedes anders aussieht und sich anders bedient. Ohne gemeinsame Regeln wird jede Oberfläche neu erfunden.',
      en: 'With every new internal tool the risk grew that each would look and behave differently. Without shared rules, every interface gets reinvented.',
    },
    solution: {
      de: 'Die erste Version eines unternehmensweiten Design Systems, inklusive Build Guide und Design-Richtlinien. Sie ist die Grundlage für ein einheitliches Erscheinungsbild aller internen Tools.',
      en: 'The first version of a company-wide design system, including a build guide and design guidelines. It is the basis for a consistent look across all internal tools.',
    },
    built: [
      {
        de: 'Erste Version des unternehmensweiten Design Systems',
        en: 'First version of the company-wide design system',
      },
      {
        de: 'Build Guide für die Umsetzung in neuen Tools',
        en: 'Build guide for implementing it in new tools',
      },
      {
        de: 'Design-Richtlinien für ein einheitliches Erscheinungsbild',
        en: 'Design guidelines for a consistent appearance',
      },
    ],
    facts: [],
    role: [
      { de: 'Design Systems', en: 'Design systems' },
      { de: 'Corporate Design', en: 'Corporate design' },
      { de: 'Dokumentation', en: 'Documentation' },
    ],
    stack: [],
    visual: 'design-system',
  },
  {
    id: 'vertragstool',
    group: 'current',
    period: '2026',
    company: 'Rehasense',
    title: { de: 'Krankenkassen-Vertragstool', en: 'Health insurance contract tool' },
    type: { de: 'KI-Tool (RAG)', en: 'AI tool (RAG)' },
    tagline: {
      de: 'Fallpauschalen und Abrechnungsbedingungen aus Verträgen, aufbereitet für den Außendienst.',
      en: 'Flat rates and billing terms pulled from contracts, prepared for the field team.',
    },
    problem: {
      de: 'Fallpauschalen und Abrechnungsbedingungen stehen in langen Vertragsdokumenten der Krankenkassen. Gebietsleiter im Außendienst brauchen genau diese Angaben, schnell und verlässlich.',
      en: 'Flat rates and billing terms are buried in long contract documents from health insurers. Area managers in the field need exactly this information, fast and reliable.',
    },
    solution: {
      de: 'Ein KI-Tool nach dem RAG-Prinzip extrahiert die relevanten Angaben aus den Verträgen und gibt sie als Excel und PDF aus. Das GKV-Hilfsmittelverzeichnis dient als Datenquelle für Hilfsmittelnummern.',
      en: 'A RAG-based AI tool extracts the relevant terms from the contracts and outputs them as Excel and PDF. The statutory health insurance aids directory serves as the data source for aid numbers.',
    },
    built: [
      {
        de: 'Extraktion von Fallpauschalen und Abrechnungsbedingungen aus Vertragsdokumenten',
        en: 'Extraction of flat rates and billing terms from contract documents',
      },
      {
        de: 'Ausgabe als Excel und PDF für Gebietsleiter im Außendienst',
        en: 'Output as Excel and PDF for area managers in the field',
      },
      {
        de: 'Recherche zum GKV-Hilfsmittelverzeichnis als Quelle für Hilfsmittelnummern',
        en: 'Research into the statutory aids directory as the source for aid numbers',
      },
    ],
    facts: [],
    role: [
      { de: 'Konzeption', en: 'Concept' },
      { de: 'RAG-Konzept', en: 'RAG concept' },
      { de: 'Umsetzung', en: 'Implementation' },
    ],
    stack: ['RAG', 'Excel', 'PDF'],
    visual: 'vertragstool',
  },
  {
    id: 'jobware-apps',
    group: 'earlier',
    period: '2023–2025',
    company: 'Jobware',
    title: { de: 'Jobware Mobile Apps', en: 'Jobware mobile apps' },
    type: { de: 'Mobile App', en: 'Mobile app' },
    tagline: {
      de: 'Das neue Hauptdesign der Jobware-Apps für iOS und Android, von der Suche bis zur Bewerbung.',
      en: 'The new main design of the Jobware apps for iOS and Android, from search to application.',
    },
    problem: {
      de: 'Die nativen Apps für Jobsuchende sollten grundlegend erneuert werden: zeitgemäße Oberfläche, klarere Wege zur Bewerbung und ein Design, das auf beiden Plattformen trägt.',
      en: 'The native apps for job seekers needed a fundamental renewal: a current interface, clearer paths to applying and a design that holds up on both platforms.',
    },
    solution: {
      de: 'Als Product Owner und Designer habe ich das Hauptdesign der Apps entwickelt: Jobsuche, Merkliste, Profil und eine Bewerbung direkt in der App mit Easy-Apply.',
      en: 'As product owner and designer I developed the main design of the apps: job search, saved jobs, profile and applying directly in the app with Easy-Apply.',
    },
    built: [
      { de: 'Hauptdesign für iOS und Android', en: 'Main design for iOS and Android' },
      { de: 'Suche, Ergebnisliste, Merkliste und Profil', en: 'Search, results, saved jobs and profile' },
      { de: 'Easy-Apply: Bewerbung direkt in der App', en: 'Easy-Apply: applying directly in the app' },
      {
        de: 'Abstimmung mit internen und externen Entwicklerteams',
        en: 'Coordination with internal and external developer teams',
      },
    ],
    facts: [],
    role: [
      { de: 'Product Owner', en: 'Product owner' },
      { de: 'UI/UX-Design', en: 'UI/UX design' },
      { de: 'Prototyping', en: 'Prototyping' },
    ],
    stack: ['Figma', 'Jira', 'Scrum'],
    visual: 'jobware-apps',
  },
  {
    id: 'bewerbung2go',
    group: 'earlier',
    period: '2024–2025',
    company: 'Jobware',
    title: { de: 'bewerbung2go', en: 'bewerbung2go' },
    type: { de: 'Konzept & Design', en: 'Concept & design' },
    tagline: {
      de: 'Eine vollständige Bewerbung auf dem Handy erstellen: Anschreiben, Lebenslauf, Anlagen.',
      en: 'Create a complete job application on your phone: cover letter, CV, attachments.',
    },
    problem: {
      de: 'Eine Bewerbung am Handy zu schreiben ist mühsam. Dokumente liegen verstreut, Formulare sind lang, und am Ende fehlt doch etwas.',
      en: 'Writing a job application on a phone is tedious. Documents are scattered, forms are long, and something is always missing in the end.',
    },
    solution: {
      de: 'Ein Bewerbungsassistent als Mobile App. Ich habe das Konzept erstellt, die App gestaltet und die frühen Projektphasen geleitet.',
      en: 'An application assistant as a mobile app. I created the concept, designed the app and led the early project phases.',
    },
    built: [
      { de: 'Konzept für den geführten Bewerbungsablauf', en: 'Concept for the guided application flow' },
      {
        de: 'Design für Lebenslauf, Anschreiben und Anlagen',
        en: 'Design for CV, cover letter and attachments',
      },
      { de: 'Leitung der frühen Projektphasen', en: 'Leading the early project phases' },
    ],
    facts: [],
    role: [
      { de: 'Konzept', en: 'Concept' },
      { de: 'UI/UX-Design', en: 'UI/UX design' },
      { de: 'Projektmanagement', en: 'Project management' },
    ],
    stack: ['Figma'],
    visual: 'bewerbung2go',
  },
];

/** Kleinere Initiativen ohne eigene Projektseite */
export const initiatives: { title: L; type: L }[] = [
  {
    title: {
      de: 'Anforderungsspezifikation Artikelstamm für das externe ERP-Team (40 Spalten, 17 Kundengruppen)',
      en: 'Requirements specification for the article master data, written for the external ERP team (40 columns, 17 customer groups)',
    },
    type: { de: 'Spezifikation', en: 'Specification' },
  },
  {
    title: {
      de: 'Anbindung von Qlik Sense an Claude über einen MCP-Server',
      en: 'Connecting Qlik Sense to Claude through an MCP server',
    },
    type: { de: 'Integration', en: 'Integration' },
  },
  {
    title: {
      de: 'Mehrsprachige Vertonung von Produkt-Tutorials mit KI-Stimmen',
      en: 'Multilingual voice-over for product tutorials with AI voices',
    },
    type: { de: 'KI-Video', en: 'AI video' },
  },
  {
    title: {
      de: 'Einführung von KI-Tools für Geschäftsführung und Vertriebsleitung',
      en: 'Rolling out AI tools for management and sales leadership',
    },
    type: { de: 'Enablement', en: 'Enablement' },
  },
];
