/*
PROGRAM NAME: skills.js
DESCRIPTION: Core engineering focus areas and CV capability groups.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
export const ENGINEERING_FOCUS = [
  {
    id: 'cloud-linux',
    title: 'Cloud & Linux Foundations',
    summary:
      'Exploring AWS Academy and Azure infrastructure fundamentals alongside Linux CLI workflows and Cisco Packet Tracer networking labs.',
    tags: ['AWS', 'Azure', 'Linux', 'Cisco Packet Tracer'],
  },
  {
    id: 'uiux-frontend',
    title: 'UI/UX & Frontend Engineering',
    summary:
      'Designing wireframes, high-contrast color systems, and accessible React + Tailwind interfaces backed by clean component boundaries.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Figma'],
  },
  {
    id: 'data-software',
    title: 'Databases & Core Software',
    summary:
      'Applying relational modeling, Python data structures (heaps, stacks, trees, hash maps), and Java OOP to solve structured problems.',
    tags: ['Python', 'Java OOP', 'SQL', 'ERD Modeling'],
  },
  {
    id: 'embedded-iot',
    title: 'Embedded Hardware Prototyping',
    summary:
      'Wiring and programming Arduino Uno circuits using PWM actuation, analog voltage dividers, I2C bus scanning, and DHT11 telemetry.',
    tags: ['Arduino C/C++', 'PWM', 'I2C LCD', 'L293D'],
  },
];

export const TECHNICAL_STACK_GROUPS = [
  {
    domain: 'Web & UI/UX',
    items: ['React 19', 'Vite', 'Tailwind CSS', 'HTML5 / CSS3', 'Sass / CSS Modules', 'Figma'],
  },
  {
    domain: 'Cloud & Networking',
    items: ['AWS Academy', 'Azure for Students', 'Linux CLI', 'Cisco Packet Tracer', 'GitHub Actions'],
  },
  {
    domain: 'Programming & Data',
    items: ['Python', 'Java (OOP)', 'JavaScript (ES6+)', 'MySQL / ERD Modeling', 'Git & Pull Requests'],
  },
  {
    domain: 'Embedded Hardware',
    items: ['Arduino Uno', 'C / C++ Firmware', 'I2C Peripherals', 'PWM & Sensors', 'L293D Motor Drivers'],
  },
];
