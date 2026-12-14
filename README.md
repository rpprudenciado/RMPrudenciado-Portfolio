# RMPrudenciado-Portfolio

> A personal developer portfolio for Rhona-Mae P. Prudenciado (`@rpprudenciado`), built with React 19, Vite 8, Tailwind CSS, Sass, CSS Modules, and React Router.

[![Live Website](https://img.shields.io/badge/Live_Website-GitHub_Pages-4C0827?style=for-the-badge&logo=githubpages&logoColor=white)](https://rpprudenciado.github.io/RMPrudenciado-Portfolio/)
[![Working Branch](https://img.shields.io/badge/Working_Branch-20261213__RMP__PortfolioV2-050507?style=for-the-badge&logo=git&logoColor=white)](https://github.com/rpprudenciado/RMPrudenciado-Portfolio/tree/20261213_RMP_PortfolioV2)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-4C0827?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Sass](https://img.shields.io/badge/Sass-1.109-CC6699?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com/)

- **Live GitHub Pages URL:** https://rpprudenciado.github.io/RMPrudenciado-Portfolio/
- **Working Branch:** https://github.com/rpprudenciado/RMPrudenciado-Portfolio/tree/20261213_RMP_PortfolioV2

---

## Overview

A responsive multi-page React Single Page Application (SPA) built for internship (OJT) applications and academic portfolio evaluation. The application separates curated case studies, a grouped technical stack directory (`/skills`), Arduino hardware lab documentation, verified technical certificates, a Guestbook and inquiry form with FAQ accordion, and a monochrome printable Curriculum Vitae (`/cv`) across dedicated client-side routes.

## Technical Stack

- **Core / Languages:** HTML5, CSS3, JavaScript (ES6+)
- **Frameworks / Libraries:** React 19, Vite 8, React Router (`HashRouter`), Lucide React
- **Styling:** Tailwind CSS v4, Sass (`src/styles/variables.scss`), CSS Modules (`src/components/Header.module.css`), Global CSS (`src/styles/global.css`), and CSS-in-JS (`ProjectCard.jsx`)
- **CI / Hosting:** GitHub Actions publishing compiled `./dist` artifacts to the `gh-pages` branch

## Engineering Decisions

- **HashRouter + Multi-Page Navigation:** Uses `HashRouter` with `<NavLink>`, `<Link>`, and a shared `BackToHomeLink` pill so sub-routes (`/projects`, `/skills`, `/labs`, `/certificates`, `/contact`, `/cv`) never return HTTP 404 errors on static GitHub Pages hosting.
- **Modular Data Split (`src/data/`):** Separates `profile.js`, `projects.js`, `labs.js`, `certificates.js`, and `skills.js` so repeating sections render cleanly via `.map()` with stable keys and zero duplication across routes (`Home.jsx`, `Skills.jsx`, and `CvPage.jsx`).
- **Resilient Live GitHub Fetch (`LiveReposStrip.jsx` & `GitHubContributions.jsx`):** Uses `useEffect`, `async/await`, `try/catch/finally`, and explicit `!response.ok` error throwing to fetch live `@rpprudenciado` repositories and contribution heatmaps (`Last Year` and `2026`), falling back to `public/github-repos.json` and `public/github-contributions.json` if the API rate-limits.
- **Dual-Mode & FAQ Portals (`Modal.jsx` & `FaqWidget.jsx`):** Uses `ReactDOM.createPortal` into `#modal-root` for Case Study details, enlarged Hardware/Certificate/PDF previews, and the sticky `Ask FAQ` dialog paired with a scroll-triggered `Back to top` button.

## Key Features

- **Always-Visible Sticky Header:** Responsive pill navbar with `<NavLink>` active states, `About` smooth scroll, circular icon-only Dark/Light toggle, and mobile drawer support down to `320px`.
- **Persistent Light & Dark Modes:** Managed by `ThemeContext` (`useReducer` + `useEffect` + `localStorage`), using a `#050507` black canvas in dark mode and Soft Linen accents in light mode.
- **Interactive Filtering, Search & Technical Stack:** Layer and certificate category filtering wrapped in `useTransition` paired with `useMemo` search filtering on `/projects`, plus a percentage-free `/skills` directory modeled on clean role metadata.
- **Hardware Gallery, Certificate & PDF Previews:** Reusable `Gallery.jsx` covering all 6 Arduino Uno experiments (4 photo cards + 2 repo-only cards), 8 curated skill-building certificate cards with LinkedIn link, and 3 academic PDFs opening in the Portal modal.
- **Controlled Guestbook & Inquiry Form:** Lazy-loaded via `React.lazy` and `Suspense`, using `forwardRef` + `useRef` to focus `#contact-name` on empty-name submit, unified form validation, inline status banner, and the shared 5-item `FaqAccordion`.
- **Printable Curriculum Vitae (`/cv`):** Dedicated monochrome `Space Grotesk` print layout configured for clean PDF export.

## Coursework Concept Map

| Concept / Criterion | Implementation File |
| :--- | :--- |
| `HashRouter`, `<Routes>`, `<Link>`, `<NavLink>` | `src/App.jsx`, `src/components/Header.jsx`, `src/pages/Home.jsx` |
| Persistent Theme (`useReducer`, `useEffect`, `useContext`, `props.children`) | `src/context/ThemeContext.jsx` |
| Search, Filter & Transitions (`useMemo`, `useCallback`, `useTransition`) | `src/App.jsx`, `src/pages/Projects.jsx`, `src/pages/Certificates.jsx` |
| Live GitHub API (`async/await`, `try/catch/finally`, `.reduce()`) | `src/components/LiveReposStrip.jsx`, `src/components/GitHubContributions.jsx` |
| ES6 Class Component | `src/components/LegacyBadge.jsx` |
| Higher-Order Component (`withLogger`) | `src/hoc/withLogger.jsx` |
| React Portals (`createPortal` + `Escape` close) | `src/components/Modal.jsx`, `src/components/FaqWidget.jsx`, `index.html` (`#modal-root`) |
| `React.lazy` + `Suspense` + `forwardRef` + `useRef` Controlled Form | `src/pages/Contact.jsx`, `src/components/ContactForm.jsx` |
| Reusable Picture Gallery & Navigation | `src/components/Gallery.jsx`, `src/components/BackToHomeLink.jsx`, `src/pages/Labs.jsx` |
| 4 Styling Approaches (Global, CSS Modules, CSS-in-JS, Sass) + Tailwind | `global.css`, `Header.module.css`, `ProjectCard.jsx`, `variables.scss` |

## Folder Structure

```text
RMPrudenciado-Portfolio/
├── .github/workflows/deploy.yml    <- Builds, lints, and publishes dist/ to gh-pages
├── public/
│   ├── .nojekyll                   <- Disables Jekyll processing on gh-pages
│   ├── 404.html                    <- Custom "Under Development" fallback page
│   ├── favicon.png                 <- Rounded portrait browser tab icon
│   ├── github-contributions.json   <- Cached heatmap snapshot fallback
│   ├── github-repos.json           <- Cached repository snapshot for HTTP 403 rate limits
│   └── papers/                     <- Academic PDFs previewed inside Modal.jsx
├── src/
│   ├── assets/                     <- Portrait, Arduino lab photos, certificate PNGs
│   ├── components/                 <- Header, Footer, BackToHomeLink, FaqWidget, Gallery, GitHubContributions, LiveReposStrip, Modal, ProjectCard, ContactForm
│   ├── context/                    <- ThemeContext + themeContextValue
│   ├── data/                       <- profile.js, projects.js, labs.js, certificates.js, skills.js
│   ├── hoc/                        <- withLogger.jsx
│   ├── pages/                      <- Home, Projects, Skills, Labs, Certificates, Contact, CvPage
│   ├── styles/                     <- global.css, variables.scss
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/rpprudenciado/RMPrudenciado-Portfolio.git

# 2. Switch to the working branch
cd RMPrudenciado-Portfolio
git checkout 20261213_RMP_PortfolioV2

# 3. Install dependencies and run locally
npm install
npm run dev

# 4. Run linter and production build
npm run lint
npm run build
```

## Security & Privacy

This application runs completely client-side as a static React SPA. It uses no backend database, no `.env` runtime secrets, and no API keys; the Guestbook and Inquiry form validates entries locally without persisting visitor data.

## Attribution

- **Proponent:** Rhona-Mae P. Prudenciado
- **Degree:** Bachelor of Science in Information Technology
- **Institution:** Asia Pacific College (APC)
- **External Resources:** React Official Documentation (`react.dev`), React Router Documentation, Vite Documentation, Tailwind CSS, W3Schools, Lucide Icons, Google Fonts (`Plus Jakarta Sans`, `Space Grotesk`, `JetBrains Mono`)

## License

This project is maintained for academic coursework and personal developer portfolio demonstration.
