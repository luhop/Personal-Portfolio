import type { L } from '../contexts/LanguageContext';

export const contact = {
  email: 'lukas@hoppenberg.de',
  location: { de: 'Lemgo, Deutschland', en: 'Lemgo, Germany' } as L,
};

export const nav = {
  work: { de: 'Projekte', en: 'Work' } as L,
  skills: { de: 'Skills', en: 'Skills' } as L,
  resume: { de: 'Lebenslauf', en: 'Resume' } as L,
  contact: { de: 'Kontakt', en: 'Contact' } as L,
  menu: { de: 'Menü', en: 'Menu' } as L,
  close: { de: 'Schließen', en: 'Close' } as L,
  back: { de: 'Zurück zur Übersicht', en: 'Back to overview' } as L,
};

export const hero = {
  label: { de: 'Sales Operations · Internal Tooling · Design', en: 'Sales Operations · Internal Tooling · Design' } as L,
  title: { de: 'Ich baue die Werkzeuge, die Teams wirklich benutzen.', en: 'I build the tools teams actually use.' } as L,
  /** Wort-Indizes, die im Titel hervorgehoben werden (0-basiert, je Sprache) */
  text: {
    de: 'Bei Rehasense verbinde ich Vertrieb, Service Center und IT. Ich nehme manuelle Abläufe auf, übersetze sie in klare Anforderungen und baue daraus Software. Vom automatisierten Excel-Report bis zur Web-App.',
    en: 'At Rehasense I connect sales, the service center and IT. I capture manual workflows, translate them into clear requirements and turn them into software. From automated Excel reports to web apps.',
  } as L,
  ctaWork: { de: 'Projekte ansehen', en: 'View work' } as L,
  ctaResume: { de: 'Lebenslauf', en: 'Resume' } as L,
  status: { de: 'Seit 04/2026 bei Rehasense · Lemgo', en: 'At Rehasense since 04/2026 · Lemgo' } as L,
  chipReport: { de: '9 Reports erzeugt', en: '9 reports generated' } as L,
  chipSearch: { de: 'Rampe 2 m', en: 'Ramp 2 m' } as L,
  chipHits: { de: '4 Treffer in 17 Gruppen', en: '4 hits in 17 groups' } as L,
  chipCheck: { de: '0 Formelfehler', en: '0 formula errors' } as L,
};

export const statement = {
  de: 'Die meisten Abläufe leben in Excel-Listen, E-Mails und Köpfen. Ich höre zu, schreibe auf, was wirklich passiert, und baue daraus ein Werkzeug. Mit dem Blick eines Designers und den Händen eines Entwicklers.',
  en: 'Most workflows live in Excel sheets, emails and people\'s heads. I listen, write down what really happens and build a tool from it. With a designer\'s eye and a developer\'s hands.',
} as L;

export const peak = {
  label: { de: 'So arbeite ich', en: 'How I work' } as L,
  title: { de: 'Aus der Liste wird ein Werkzeug.', en: 'The spreadsheet becomes a tool.' } as L,
  steps: [
    {
      title: { de: 'Aufnehmen', en: 'Capture' } as L,
      text: {
        de: 'Ich setze mich dazu und sehe mir an, wie der Ablauf heute wirklich läuft. Mit allen Umwegen, Sonderfällen und Fehlern.',
        en: 'I sit down with the team and watch how the workflow really runs today. With every detour, edge case and error.',
      } as L,
    },
    {
      title: { de: 'Übersetzen', en: 'Translate' } as L,
      text: {
        de: 'Aus Beobachtungen werden Struktur, Regeln und Anforderungen, die Fachabteilung und IT gleich verstehen.',
        en: 'Observations turn into structure, rules and requirements that both the department and IT read the same way.',
      } as L,
    },
    {
      title: { de: 'Bauen', en: 'Build' } as L,
      text: {
        de: 'Daraus entsteht ein Werkzeug, das die Kolleginnen und Kollegen im Alltag wirklich benutzen.',
        en: 'The result is a tool colleagues actually use every day.',
      } as L,
    },
  ],
  windowBefore: 'Preisliste_final_NEU(3).xlsx',
  windowAfter: 'Artikelfinder',
};

export const work = {
  label: { de: 'Projekte', en: 'Work' } as L,
  title: { de: 'Gebaut, um benutzt zu werden.', en: 'Built to be used.' } as L,
  current: { de: 'Aktuell bei Rehasense', en: 'Current work at Rehasense' } as L,
  earlier: { de: 'Frühere Arbeit bei Jobware', en: 'Earlier work at Jobware' } as L,
  also: { de: 'Außerdem', en: 'Also' } as L,
  colYear: { de: 'Jahr', en: 'Year' } as L,
  colName: { de: 'Projekt', en: 'Project' } as L,
  colType: { de: 'Art', en: 'Type' } as L,
  open: { de: 'Ansehen', en: 'View' } as L,
};

export const projectPage = {
  problem: { de: 'Ausgangslage', en: 'Starting point' } as L,
  solution: { de: 'Lösung', en: 'Solution' } as L,
  built: { de: 'Was ich gebaut habe', en: 'What I built' } as L,
  role: { de: 'Meine Rolle', en: 'My role' } as L,
  stack: { de: 'Stack', en: 'Stack' } as L,
  next: { de: 'Nächstes Projekt', en: 'Next project' } as L,
  sample: {
    de: 'Darstellung mit Beispieldaten. Echte Unternehmensdaten werden nicht gezeigt.',
    en: 'Shown with sample data. Real company data is not displayed.',
  } as L,
};

export interface SkillGroup {
  title: L;
  items: L[] | string[];
}

const same = (s: string): L => ({ de: s, en: s });

export const skills = {
  label: { de: 'Skills', en: 'Skills' } as L,
  title: { de: 'Womit ich arbeite.', en: 'What I work with.' } as L,
  groups: [
    {
      title: { de: 'Entwicklung', en: 'Development' },
      items: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'Node.js', 'Python (openpyxl, xlrd)', 'HTML/CSS'].map(same),
    },
    {
      title: { de: 'Daten & Reporting', en: 'Data & reporting' },
      items: [
        { de: 'Excel (Formeln, Pivot, VBA)', en: 'Excel (formulas, pivot, VBA)' },
        { de: 'Datenbereinigung und -normalisierung', en: 'Data cleaning and normalisation' },
        { de: 'ERP-Datenstrukturen', en: 'ERP data structures' },
        same('Qlik Sense'),
      ],
    },
    {
      title: { de: 'KI & Automatisierung', en: 'AI & automation' },
      items: [
        same('Claude (Skills, Claude Code, MCP)'),
        { de: 'RAG-Konzepte', en: 'RAG concepts' },
        same('Prompt Engineering'),
        { de: 'KI-Video- und Audiotools', en: 'AI video and audio tools' },
      ],
    },
    {
      title: { de: 'Cloud & Architektur', en: 'Cloud & architecture' },
      items: [
        { de: 'Microsoft Azure / Entra ID (Migrationsplanung)', en: 'Microsoft Azure / Entra ID (migration planning)' },
        same('Provider-Pattern'),
        same('GitHub'),
      ],
    },
    {
      title: { de: 'Design', en: 'Design' },
      items: [same('UI/UX'), same('Design Systems'), same('Corporate Design'), same('Frontend-Prototyping')],
    },
    {
      title: { de: 'Methodik', en: 'Method' },
      items: [
        { de: 'Anforderungsanalyse', en: 'Requirements analysis' },
        { de: 'Prozessanalyse', en: 'Process analysis' },
        { de: 'Technische Spezifikation', en: 'Technical specification' },
        { de: 'Stakeholder-Management', en: 'Stakeholder management' },
        { de: 'Projektleitung', en: 'Project lead' },
      ],
    },
  ] as { title: L; items: L[] }[],
  ticker: [
    'TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'Claude Code', 'MCP', 'RAG', 'Python', 'Excel', 'Qlik Sense', 'Azure', 'Figma', 'GitHub',
  ],
};

export interface CvEntry {
  period: L;
  role: L;
  company: string;
  points: L[];
}

export const cv = {
  label: { de: 'Werdegang', en: 'Background' } as L,
  title: { de: 'Vom Produktdesign zum internen Werkzeugbau.', en: 'From product design to internal tooling.' } as L,
  full: { de: 'Vollständiger Lebenslauf', en: 'Full resume' } as L,
  name: 'Lukas Hoppenberg',
  headline: {
    de: 'Sales Operations, Business Development & Internal Tooling',
    en: 'Sales Operations, Business Development & Internal Tooling',
  } as L,
  summary: {
    de: 'Digitalisierung, Sales Operations und interne Tools bei der Rehasense Deutschland GmbH, einem Anbieter von Hilfsmitteln im deutschen Medizinprodukte- und Rehamarkt. Ich verbinde Vertrieb, Service Center und IT: Ich nehme manuelle Abläufe auf, übersetze sie in strukturierte Anforderungen und baue daraus funktionierende Werkzeuge. Hintergrund: rund vier Jahre Frontend-Entwicklung und Design.',
    en: 'Digitalisation, sales operations and internal tools at Rehasense Deutschland GmbH, a supplier of mobility aids in the German medical device and rehab market. I connect sales, the service center and IT: I capture manual workflows, translate them into structured requirements and build working tools from them. Background: around four years of frontend development and design.',
  } as L,
  experienceTitle: { de: 'Berufserfahrung', en: 'Experience' } as L,
  educationTitle: { de: 'Ausbildung', en: 'Education' } as L,
  skillsTitle: { de: 'Kompetenzen', en: 'Skills' } as L,
  languagesTitle: { de: 'Sprachen', en: 'Languages' } as L,
  projectsTitle: { de: 'Ausgewählte Projekte', en: 'Selected projects' } as L,
  download: { de: 'Als PDF speichern', en: 'Save as PDF' } as L,
  experience: [
    {
      period: { de: '04/2026 bis heute', en: '04/2026 to present' },
      role: {
        de: 'Sales Operations, Business Development & Internal Tooling',
        en: 'Sales Operations, Business Development & Internal Tooling',
      },
      company: 'Rehasense Deutschland GmbH',
      points: [
        {
          de: 'Unterstützung der Vertriebsleitung mit Umsatzauswertungen und Reporting',
          en: 'Supporting sales leadership with revenue analysis and reporting',
        },
        {
          de: 'Identifikation redundanter Prozesse und Umsetzung von Automatisierungen',
          en: 'Identifying redundant processes and implementing automations',
        },
        {
          de: 'Leitung und Entwicklung interner Softwareprojekte',
          en: 'Leading and developing internal software projects',
        },
        {
          de: 'Schnittstelle zwischen Fachabteilungen, Geschäftsführung und dem externen IT-Team',
          en: 'Interface between departments, management and the external IT team',
        },
      ],
    },
    {
      period: { de: '2022 bis 03/2026', en: '2022 to 03/2026' },
      role: { de: 'Product Owner & Product Designer', en: 'Product Owner & Product Designer' },
      company: 'Jobware GmbH',
      points: [
        {
          de: 'Entwicklung neuer Produktkonzepte von der Idee bis zur Markteinführung',
          en: 'Developing new product concepts from idea to market launch',
        },
        {
          de: 'Design und Prototyping mobiler Anwendungen mit Fokus auf Nutzererfahrung',
          en: 'Designing and prototyping mobile applications with a focus on user experience',
        },
        {
          de: 'Planung und Steuerung laufender Projekte, vor allem in der Mobile-Entwicklung',
          en: 'Planning and steering ongoing projects, mainly in mobile development',
        },
        {
          de: 'Abstimmung mit internen und externen Entwicklerteams in Europa, Pflege der Produkt-Roadmap',
          en: 'Coordinating internal and external developer teams across Europe, maintaining the product roadmap',
        },
        {
          de: 'Aufbau von Design-Systemen und Komponentenbibliotheken',
          en: 'Building design systems and component libraries',
        },
      ],
    },
    {
      period: { de: '03/2022 bis 05/2022', en: '03/2022 to 05/2022' },
      role: { de: 'Praktikum Produktmanagement', en: 'Product Management Intern' },
      company: 'Alber GmbH',
      points: [
        {
          de: 'Markt- und Wettbewerbsanalysen für die Produktpositionierung',
          en: 'Market and competitor analysis for product positioning',
        },
        {
          de: 'Mitarbeit an Produktkonzepten und Funktionsbeschreibungen',
          en: 'Contributing to product concepts and feature specifications',
        },
      ],
    },
  ] as CvEntry[],
  education: [
    {
      period: { de: '2018 bis 2023', en: '2018 to 2023' },
      role: { de: 'B.Sc. Wirtschaftswissenschaften', en: 'B.Sc. Economics & Business Administration' },
      company: 'Universität Paderborn',
      points: [],
    },
    {
      period: { de: '2018', en: '2018' },
      role: { de: 'Abitur', en: 'Abitur (German university entrance qualification)' },
      company: 'Städtisches Gymnasium Barntrup',
      points: [],
    },
  ] as CvEntry[],
  languages: [
    { name: { de: 'Deutsch', en: 'German' } as L, level: { de: 'Muttersprache', en: 'Native' } as L },
    { name: { de: 'Englisch', en: 'English' } as L, level: { de: 'Verhandlungssicher', en: 'Business fluent' } as L },
  ],
};

export const closing = {
  label: { de: 'Kontakt', en: 'Contact' } as L,
  title: {
    de: 'Welche Liste soll als Nächstes ein Werkzeug werden?',
    en: 'Which spreadsheet should become a tool next?',
  } as L,
  text: {
    de: 'Schreib mir, wenn du über Automatisierung, interne Tools oder ein konkretes Projekt sprechen willst.',
    en: 'Write to me if you want to talk about automation, internal tools or a specific project.',
  } as L,
  copied: { de: 'Adresse kopiert', en: 'Address copied' } as L,
  rights: { de: 'Gestaltet und gebaut von Lukas Hoppenberg.', en: 'Designed and built by Lukas Hoppenberg.' } as L,
};
