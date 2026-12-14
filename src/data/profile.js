/*
PROGRAM NAME: profile.js
DESCRIPTION: Core personal profile details and verifiable engineering metrics.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
import portraitImg from '../assets/portfolio-portrait.jpg';

export const PROFILE = {
  initials: 'RMP',
  fullName: 'Rhona-Mae P. Prudenciado',
  shortName: 'RM Prudenciado',
  degree: 'Bachelor of Science in Information Technology',
  standing: '2nd-Year BSIT Student',
  institution: 'Asia Pacific College',
  location: 'Taguig City / Makati City, Metro Manila, Philippines',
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
  { label: 'PUBLIC REPOSITORIES', value: '5+' },
  { label: 'VERIFIED CERTIFICATES', value: '30+' },
];
