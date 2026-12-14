/*
PROGRAM NAME: projects.js
DESCRIPTION: Curated case study projects and system-layer categories.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/13/2026         Added PDF paper links & RevTech                RMP         
  12/14/2026    Restored UTF-8 dashes & dots in project metadata      RMP         
================================================================================
*/
export const SYSTEM_LAYERS = ['All', 'Web & UI/UX', 'Python & Java', 'Systems & Process'];

export const PROJECTS = [
  {
    id: 'navig8-tech',
    featured: true,
    title: 'Navig8.tech — IT Specialization & Roadmap Platform',
    course: 'USERDES / WEBPROG',
    category: 'Web & UI/UX',
    year: '2026',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript ES6+', 'SVG Badges'],
    isCompleted: true,
    summary:
      'Interactive career-track quiz and structured roadmap platform helping IT students compare specializations and track milestone readiness.',
    problem:
      'IT students often choose electives without seeing the prerequisite skills, certifications, or learning sequence each specialization requires.',
    architecture:
      'Extracted tracks, quiz weights, and roadmap steps into modular data arrays rendered dynamically with React state lifting, localStorage persistence, and client-side SVG badges.',
    outcome:
      'Shipped a responsive prototype on GitHub Pages and rebuilt the architecture in React + Vite + Tailwind v4 with zero lint errors.',
    liveUrl:
      'https://rpprudenciado.github.io/Structured-Career-Roadmap-Platform-To-Support-IT-Specialization-Decisions/',
    repoUrl:
      'https://github.com/rpprudenciado/Structured-Career-Roadmap-Platform-To-Support-IT-Specialization-Decisions',
    paperUrl: 'papers/navig8-research-paper.pdf',
    paperLabel: 'Read Research Paper (PDF)',
  },
  {
    id: 'motopulse',
    featured: false,
    title: 'MotoPulse — Motorcycle Maintenance & Alert System',
    course: 'DASTRUC',
    category: 'Python & Java',
    year: '2026',
    techStack: ['Python', 'Min-Heaps', 'Stacks', 'Hash Maps'],
    isCompleted: true,
    summary:
      'Priority-driven motorcycle service tracker that schedules overdue parts and logs maintenance history using core data structures.',
    problem:
      'Riders miss critical oil, brake, and chain service intervals when maintenance logs sit in flat spreadsheets without urgency ranking.',
    architecture:
      'Used a Min-Heap to surface the most urgent upcoming service task in O(1) peek time, Hash Maps for O(1) lookup, and a Stack for undoable logs.',
    outcome:
      'Delivered a deterministic CLI engine with clear Big-O complexity guarantees and documented architecture diagrams.',
    liveUrl: null,
    repoUrl: 'https://github.com/rpprudenciado/Motorcycle-Maintenance-Tracker-and-Alert-System',
    paperUrl: 'papers/motopulse-idea-paper.pdf',
    paperLabel: 'Read Idea Paper (PDF)',
  },
  {
    id: 'bank-secure',
    featured: false,
    title: 'Bank Secure — OOP Desktop Banking Simulation',
    course: 'INPROLA',
    category: 'Python & Java',
    year: '2026',
    techStack: ['Java 11+', 'OOP', 'Java Swing', 'Encapsulation'],
    isCompleted: true,
    summary:
      'Desktop banking application demonstrating encapsulated account models, transaction validation, and Swing dialog workflows.',
    problem:
      'Unvalidated account mutations allow negative balances, invalid transfers, and inconsistent transaction states in naive procedural programs.',
    architecture:
      'Modeled accounts with strict Java encapsulation, validation guards on deposits and withdrawals, and modular Swing GUI components.',
    outcome:
      'Completed an end-to-end OOP desktop simulation handling multi-step account operations cleanly.',
    liveUrl: null,
    repoUrl: 'https://github.com/rpprudenciado/Bank-Secure-Banking-System',
  },
  {
    id: 'tracker-expense',
    featured: false,
    title: 'Tracker Expense — Daily Spending Monitor',
    course: 'WEBPROG',
    category: 'Web & UI/UX',
    year: '2026',
    techStack: ['HTML5', 'JavaScript ES6+', 'Tailwind CSS', 'localStorage'],
    isCompleted: true,
    summary:
      'Lightweight client-side expense logger supporting custom categories, instant filtering, and live spending totals.',
    problem:
      'Quick daily spending logs break flow when forms require heavy setup or reload the entire page on every entry.',
    architecture:
      'Built a two-file ES6+ and Tailwind CSS app using state-driven DOM updates and localStorage persistence.',
    outcome:
      'Deployed live on GitHub Pages with responsive mobile layout and instant category totals.',
    liveUrl: 'https://rpprudenciado.github.io/Tracker-Expense/',
    repoUrl: 'https://github.com/rpprudenciado/Tracker-Expense',
  },
  {
    id: 'throttle-therapy',
    featured: false,
    title: 'Throttle Therapy — Motorbike Travel Blog',
    course: 'USERDES / Web Foundations',
    category: 'Web & UI/UX',
    year: '2025',
    techStack: ['HTML5', 'CSS3', 'CSS Grid', 'Flexbox'],
    isCompleted: true,
    summary:
      'Responsive editorial travel blog showcasing multi-column CSS Grid and Flexbox layouts without heavy JavaScript frameworks.',
    problem:
      'Image-heavy route journals often break column alignment and overflow on narrow mobile viewports.',
    architecture:
      'Structured semantic HTML5 sections paired with fluid CSS Grid templates and Flexbox navigation breakpoints.',
    outcome:
      'Shipped live on GitHub Pages with clean responsive reading flow across phone and desktop viewports.',
    liveUrl: 'https://rpprudenciado.github.io/Throttle-Therapy-Motorbike-Travel-Blog/',
    repoUrl: 'https://github.com/rpprudenciado/Throttle-Therapy-Motorbike-Travel-Blog',
  },
  {
    id: 'revtech-process',
    featured: false,
    title: 'RevTech — MotoKit Smart Motor Shop Process Model',
    course: 'BUSPROS',
    category: 'Systems & Process',
    year: '2026',
    techStack: ['Process Flowcharts', 'Swimlane Diagrams', 'Systems Analysis', 'Subscription Modeling'],
    isCompleted: true,
    summary:
      'Integrated business process architecture and three-tier MotoKit subscription workflow modeling for digitalized motor shop operations.',
    problem:
      'Traditional motor shops rely on disconnected manual booking and tracking, making it difficult to scale support, diagnostics, and recurring service tiers.',
    architecture:
      'Mapped an integrated Head Office control flow across Operations, HR, Finance, and Admin alongside role-based Swimlane and Process Flowcharts for Basic Drive, Standard Elite, and Premium F1 tiers.',
    outcome:
      'Documented a complete 21-page business process specification covering customer acquisition, onboarding, cloud monitoring, and subscription lifecycle feedback.',
    liveUrl: null,
    repoUrl: null,
    paperUrl: 'papers/revtech-final-paper.pdf',
    paperLabel: 'Read Final Paper (PDF)',
  },
];

export const buildPaperPreview = (project) => {
  const resolvedUrl = `${import.meta.env.BASE_URL}${project.paperUrl}`;
  return {
    kind: 'media',
    data: {
      title: project.title,
      subtitle: `${project.category} · ${project.course} · ${project.year}`,
      pdfUrl: resolvedUrl,
      caption: project.summary,
      externalUrl: resolvedUrl,
      externalLabel: 'Open PDF in New Tab',
    },
  };
};
