/*
PROGRAM NAME: profile.js
DESCRIPTION: Personal profile details, verifiable metrics, milestones, and OJT FAQs.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/14/2026     Updated PUBLIC REPOSITORIES stat to 10+            RMP         
  12/14/2026   Added academic milestones & OJT FAQ entries          RMP         
  12/14/2026   Uniformized Education labels for About & CV          RMP         
  12/14/2026      Refined connected 5-item FAQ sequence             RMP         
  12/14/2026   Restored UTF-8 dashes & middle dots in metadata        RMP         
================================================================================
*/
import portraitImg from '../assets/portfolio-portrait.jpg';

export const PROFILE = {
  initials: 'RMP',
  fullName: 'Rhona-Mae P. Prudenciado',
  shortName: 'RM Prudenciado',
  degree: 'Bachelor of Science in Information Technology',
  standing: '2nd-Year BSIT Student',
  collegeHonor: "Director's List (Freshman Year)",
  institution: 'Asia Pacific College',
  location: 'Taguig City / Makati City, Metro Manila, Philippines',
  languages: 'English · Filipino',
  ojtRoles: 'Cloud, Security, UI/UX Design & Hardware Systems',
  ojtAvailability: '3rd–4th Year · Makati / BGC / Taguig (Hybrid)',
  email: 'prudenciadorhonamae@gmail.com',
  githubUsername: 'rpprudenciado',
  githubUrl: 'https://github.com/rpprudenciado',
  linkedinUrl: 'https://www.linkedin.com/in/rpprudenciado/',
  portrait: portraitImg,
  tagline: 'I build structured web apps, reliable data systems, and hands-on hardware prototypes.',
  subTagline:
    '2nd-year Bachelor of Science in Information Technology student at Asia Pacific College working across cloud foundations, relational databases, UI/UX engineering, and microcontroller systems.',
};

export const VERIFIABLE_STATS = [
  { label: 'ARDUINO HARDWARE LABS', value: '6' },
  { label: 'PUBLIC REPOSITORIES', value: '10+' },
  { label: 'VERIFIED CERTIFICATES', value: '30+' },
];

export const ACADEMIC_MILESTONES = [
  {
    id: 'apc-college',
    period: '2025–Present',
    institution: 'Asia Pacific College',
    program: 'Bachelor of Science in Information Technology',
    detail: "Sophomore · Director's List",
  },
  {
    id: 'pccr-shs',
    period: '2023–2025',
    institution: 'Philippine College of Criminology',
    program: 'Senior High School · Humanities and Social Sciences',
    detail: 'With High Honors · Class Rank 1',
  },
  {
    id: 'mbhs-jhs',
    period: '2019–2023',
    institution: 'Muntinlupa Business High School Main',
    program: 'Junior High School · Computer System Servicing',
    detail: 'With High Honors · Overall Class of 2022-2023 Rank 8',
  },
];

export const RECRUITER_FAQS = [
  {
    id: 'faq-workstyle',
    question: 'How do you work individually and in a team?',
    answer:
      'I like working with a clear structure first, then adapting my approach depending on what the task needs. On solo work, I stay organized through clean documentation and steady Git habits shaped by my past academic and student-publication experience. In a team, I make sure everyone\'s ideas are heard and included whenever possible so the final output reflects the whole group.',
  },
  {
    id: 'faq-learning',
    question: 'What are you currently learning next?',
    answer:
      'I am focusing on honing my skills in cloud, networking, and security (working with AWS Academy, Azure for Students, Linux CLI workflows, Cisco Packet Tracer, and security fundamentals), since those are the areas that interest me most.',
  },
  {
    id: 'faq-collaborations',
    question: 'Are you open to part-time student collaborations or freelance opportunities right now?',
    answer:
      'Yes, very much. While preparing for my 3rd- to 4th-year OJT placement, I welcome part-time student or organization collaborations and freelance work across my areas of interest (cloud, networking, security, UI/UX, software, and hardware builds) so I can immerse myself in real workflows, sharpen my skills, and be well prepared before graduating.',
  },
  {
    id: 'faq-ojt',
    question: 'What OJT roles and work setup are you targeting?',
    answer:
      'I am targeting 3rd- to 4th-year internships in cloud engineering, networking, cybersecurity, UI/UX design, or embedded hardware systems, ideally in a hybrid setup around Makati, BGC, or Taguig.',
  },
  {
    id: 'faq-contact',
    question: 'What is the best way to contact you for collaborations or OJT?',
    answer:
      'You can email me directly at prudenciadorhonamae@gmail.com, connect on LinkedIn, or send a note through the Contact & Guestbook page.',
  },
];
