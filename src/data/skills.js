/*
PROGRAM NAME: skills.js
DESCRIPTION: Engineering focus, grouped technical stack, and preferred combinations.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026     Created engineering focus & skills data            RMP         
  12/14/2026      Added grouped mastery levels & stacks             RMP         
  12/14/2026      Updated service-framed focus summaries            RMP         
  12/14/2026   Removed percentages; Blu-style role metadata         RMP         
================================================================================
*/
export const ENGINEERING_FOCUS = [
  {
    id: 'cloud-linux',
    title: 'Cloud & Linux Foundations',
    summary:
      'Configuring AWS and Azure lab environments, Linux CLI workflows, and Cisco Packet Tracer network diagnostics for reliable system deployments.',
    tags: ['AWS', 'Azure', 'Linux', 'Cisco Packet Tracer'],
  },
  {
    id: 'uiux-frontend',
    title: 'UI/UX & Frontend Engineering',
    summary:
      'Building responsive React and Tailwind interfaces from structured wireframes with high-contrast color tokens and accessible component boundaries.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Figma'],
  },
  {
    id: 'data-software',
    title: 'Databases & Core Software',
    summary:
      'Designing normalized relational schemas, Python data-structure utilities, and encapsulated Java OOP applications for predictable data workflows.',
    tags: ['Python', 'Java OOP', 'SQL', 'ERD Modeling'],
  },
  {
    id: 'embedded-iot',
    title: 'Embedded Hardware Prototyping',
    summary:
      'Assembling Arduino Uno circuits with PWM actuation, analog voltage dividers, I2C LCD telemetry, and safe motor-driver isolation.',
    tags: ['Arduino C/C++', 'PWM', 'I2C LCD', 'L293D'],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'web-uiux',
    domain: 'Web & UI/UX',
    summary: 'Component-driven interfaces, semantic markup, and responsive styling.',
    items: [
      {
        name: 'React 19',
        role: 'SPA Architecture, Hooks & Portals',
      },
      {
        name: 'Vite 8',
        role: 'Chunk Splitting & Pages Builds',
      },
      {
        name: 'JavaScript (ES6+)',
        role: 'Async/Await APIs & State Logic',
      },
      {
        name: 'Tailwind CSS',
        role: 'Light/Dark Tokens & Responsive Grids',
      },
      {
        name: 'Sass / CSS Modules',
        role: 'Component-Scoped Styles & Variables',
      },
      {
        name: 'HTML5 / CSS3',
        role: 'Semantic Markup, Grid & Flexbox',
      },
      {
        name: 'Figma & UI/UX Wireframing',
        role: 'Information Architecture & Contrast',
      },
    ],
  },
  {
    id: 'programming-data',
    domain: 'Programming & Data',
    summary: 'Structured algorithms, object-oriented design, and relational modeling.',
    items: [
      {
        name: 'Python',
        role: 'Min-Heaps, Stacks & Hash Maps',
      },
      {
        name: 'MySQL / ERD Modeling',
        role: 'Normalized Schemas & SQL Queries',
      },
      {
        name: 'Systems & Process Modeling',
        role: 'Swimlane Diagrams & Workflow Specs',
      },
      {
        name: 'Java (OOP & Swing)',
        role: 'Encapsulated Models & Validation UI',
      },
    ],
  },
  {
    id: 'cloud-networking',
    domain: 'Cloud & Networking',
    summary: 'Version control, Linux administration, packet tracing, and cloud labs.',
    items: [
      {
        name: 'Git & GitHub',
        role: 'Feature Branching, PRs & Pages',
      },
      {
        name: 'Linux CLI (LFS101)',
        role: 'Shell Navigation & Permissions',
      },
      {
        name: 'Cisco Packet Tracer',
        role: 'Network Topologies & Diagnostics',
      },
      {
        name: 'GitHub Actions',
        role: 'Automated Lint, Build & Deploy',
      },
      {
        name: 'AWS Academy',
        role: 'Cloud Architecture Fundamentals',
      },
      {
        name: 'Azure for Students',
        role: 'Cloud Resource Provisioning Labs',
      },
    ],
  },
  {
    id: 'embedded-hardware',
    domain: 'Embedded Hardware',
    summary: 'Microcontroller circuits, analog sensing, telemetry, and motor control.',
    items: [
      {
        name: 'Arduino Uno (C / C++)',
        role: 'Microcontroller Sketches & Serial',
      },
      {
        name: 'PWM & Analog Sensors',
        role: 'Potentiometers & LDR Dividers',
      },
      {
        name: 'I2C LCD & L293D Drivers',
        role: '16x2 Telemetry & DC Motor Control',
      },
    ],
  },
];

export const TECHNICAL_STACK_GROUPS = SKILL_CATEGORIES.map((group) => ({
  domain: group.domain,
  items: group.items.map((skill) => skill.name),
}));

export const PREFERRED_STACKS = [
  {
    id: 'modern-frontend',
    title: 'Modern Frontend Stack',
    badge: 'Live Web Delivery',
    tools: ['React 19', 'Vite 8', 'Tailwind CSS', 'React Router', 'CSS Modules'],
    summary:
      'Used for multi-page client-side SPAs with persistent theme state, accessible modals, and automated GitHub Pages deployment.',
  },
  {
    id: 'systems-data',
    title: 'Systems & Data Stack',
    badge: 'Core Engineering',
    tools: ['Python', 'Java (OOP)', 'MySQL / ERD', 'Git & GitHub', 'Arduino C/C++'],
    summary:
      'Combines deterministic data structures, encapsulated OOP validation, relational schemas, and hardware telemetry logging.',
  },
];
