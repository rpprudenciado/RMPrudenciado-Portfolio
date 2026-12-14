/*
PROGRAM NAME: App.jsx
DESCRIPTION: Root multi-page SPA router, hooks orchestration, and Portal modal host.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/14/2026               Added /skills route                      RMP         
  12/14/2026         Added Skip to main content link                RMP         
  12/14/2026          Mounted global Ask FAQ widget                 RMP         
  12/14/2026    Wired Footer Ask FAQ trigger to FAQ dialog          RMP         
  12/14/2026    Placed sticky FAQ and Top bar above Footer          RMP         
  12/14/2026   Added navbar clearance & flex column to main         RMP         
  12/14/2026  Tightened mobile main top padding pt-3 sm:pt-5        RMP         
================================================================================
*/
import { useCallback, useContext, useEffect, useMemo, useState, useTransition } from 'react';
import { HashRouter as Router, Link, Route, Routes, useLocation } from 'react-router-dom';
import FaqWidget from './components/FaqWidget';
import Footer from './components/Footer';
import Header from './components/Header';
import Modal from './components/Modal';
import ProjectCard from './components/ProjectCard';
import { ThemeProvider } from './context/ThemeContext';
import { ThemeContext } from './context/themeContextValue';
import { CERTIFICATES } from './data/certificates';
import { PROFILE } from './data/profile';
import { PROJECTS } from './data/projects';
import withLogger from './hoc/withLogger';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import CvPage from './pages/CvPage';
import Home from './pages/Home';
import Labs from './pages/Labs';
import Projects from './pages/Projects';
import Skills from './pages/Skills';

const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const ROUTE_TITLES = {
  '/': PROFILE.shortName,
  '/projects': `${PROFILE.shortName} | Projects`,
  '/skills': `${PROFILE.shortName} | Skills`,
  '/labs': `${PROFILE.shortName} | Hardware Labs`,
  '/certificates': `${PROFILE.shortName} | Certificates`,
  '/contact': `${PROFILE.shortName} | Contact`,
  '/cv': `${PROFILE.shortName} | CV`,
};

const NotFoundPage = () => (
  <section className="container py-16">
    <div className="mx-auto max-w-xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8">
      <p className="font-mono-label text-xs font-semibold text-[var(--accent-text)]">
        STATUS &middot; IN PROGRESS
      </p>
      <h1 className="mt-2 text-2xl font-extrabold tracking-tight">
        This page is currently under development.
      </h1>
      <p className="mt-2 text-sm text-[var(--ink-muted)]">
        This section is currently under development or moved during a recent update. Head back to the main portfolio below.
      </p>
      <Link
        to="/"
        className="cta-neutral mt-5 inline-flex items-center rounded-full px-5 py-2 text-xs font-semibold no-underline"
      >
        Back to Portfolio
      </Link>
    </div>
  </section>
);

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);
  const location = useLocation();

  const [modalItem, setModalItem] = useState(null);
  const [aboutActive, setAboutActive] = useState(false);
  const [activeLayer, setActiveLayer] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCertCategory, setActiveCertCategory] = useState('All');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (location.pathname === '/' && aboutActive) {
      document.title = `${PROFILE.shortName} | About`;
    } else {
      document.title = ROUTE_TITLES[location.pathname] ?? PROFILE.shortName;
    }
  }, [location.pathname, aboutActive]);

  useEffect(() => {
    if (location.pathname !== '/') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname]);

  const featuredProject = useMemo(
    () => PROJECTS.find((proj) => proj.featured) ?? PROJECTS[0],
    [],
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((proj) => {
      const matchesLayer = activeLayer === 'All' ? true : proj.category === activeLayer;
      const matchesQuery = query
        ? proj.title.toLowerCase().includes(query) ||
          proj.summary.toLowerCase().includes(query) ||
          proj.techStack.some((item) => item.toLowerCase().includes(query))
        : true;
      return matchesLayer && matchesQuery;
    });
  }, [activeLayer, searchQuery]);

  const filteredCertificates = useMemo(
    () =>
      CERTIFICATES.filter((cert) =>
        activeCertCategory === 'All' ? true : cert.category === activeCertCategory,
      ),
    [activeCertCategory],
  );

  const handleSelectProject = useCallback((projectId) => {
    const found = PROJECTS.find((proj) => proj.id === projectId);
    if (found) setModalItem({ kind: 'project', data: found });
  }, []);

  const handlePreviewMedia = useCallback((mediaPayload) => {
    setModalItem(mediaPayload);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalItem(null);
  }, []);

  const handleLayerChange = useCallback((nextLayer) => {
    startTransition(() => setActiveLayer(nextLayer));
  }, []);

  const handleCertCategoryChange = useCallback((nextCategory) => {
    startTransition(() => setActiveCertCategory(nextCategory));
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--accent-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--accent-ink)] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header
        aboutActive={aboutActive}
        onAboutSelect={() => setAboutActive(true)}
        onClearAbout={() => setAboutActive(false)}
      />

      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col pt-3 focus:outline-none sm:pt-5">
        <Routes>
          <Route
            path="/"
            element={<Home featuredProject={featuredProject} onSelectProject={handleSelectProject} />}
          />
          <Route
            path="/projects"
            element={
              <Projects
                filteredCount={filteredProjects.length}
                activeLayer={activeLayer}
                onLayerChange={handleLayerChange}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                isPending={isPending}
              >
                {filteredProjects.map((proj) => (
                  <LoggedProjectCard
                    key={proj.id}
                    {...proj}
                    onSelect={handleSelectProject}
                    onPreviewMedia={handlePreviewMedia}
                  />
                ))}
              </Projects>
            }
          />
          <Route path="/skills" element={<Skills />} />
          <Route path="/labs" element={<Labs onPreviewMedia={handlePreviewMedia} />} />
          <Route
            path="/certificates"
            element={
              <Certificates
                certificates={filteredCertificates}
                activeCategory={activeCertCategory}
                onCategoryChange={handleCertCategoryChange}
                isPending={isPending}
                onPreviewMedia={handlePreviewMedia}
              />
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cv" element={<CvPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <FaqWidget />

      <Footer />

      <Modal
        isOpen={Boolean(modalItem)}
        onClose={handleCloseModal}
        modalItem={modalItem}
        onPreviewMedia={handlePreviewMedia}
      />

      <span className="sr-only">
        {state.darkMode ? 'Dark theme active' : 'Light theme active'}
      </span>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
