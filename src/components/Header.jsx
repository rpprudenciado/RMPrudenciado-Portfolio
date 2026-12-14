/*
PROGRAM NAME: Header.jsx
DESCRIPTION: Scroll-up sticky navigation bar with NavLink routes and About scroll.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026       Created sticky Header and mobile nav             RMP         
  12/14/2026          Added Skills navigation route                 RMP         
  12/14/2026        Added visible theme mode indicator              RMP         
  12/14/2026    Reverted theme toggle to icon-only circle           RMP         
  12/14/2026     Fixed dashes & scaled mobile navbar ~15%           RMP         
  12/14/2026      Fixed About scroll clearance on mobile            RMP         
  12/14/2026         Scaled mobile navbar +10% larger               RMP         
================================================================================
*/
import { useContext, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { ThemeContext } from '../context/themeContextValue';
import { PROFILE } from '../data/profile';
import styles from './Header.module.css';

const NAV_ROUTES = [
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Labs', to: '/labs' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact' },
];

const Header = ({ aboutActive, onAboutSelect, onClearAbout }) => {
  const { state, dispatch } = useContext(ThemeContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setMobileOpen(false);

  const scrollToAbout = () => {
    const aboutEl = document.getElementById('about');
    if (!aboutEl) return;
    const headerEl = headerRef.current;
    const headerTop = headerEl ? Number.parseFloat(getComputedStyle(headerEl).top) || 0 : 14;
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 64;
    const clearance = Math.ceil(headerTop + headerHeight + 16);
    const targetTop = Math.max(0, aboutEl.getBoundingClientRect().top + window.scrollY - clearance);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const handleAboutClick = () => {
    const wasMobileOpen = mobileOpen;
    closeMenu();
    onAboutSelect();

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollToAbout, 120);
      return;
    }

    if (wasMobileOpen) {
      requestAnimationFrame(() => requestAnimationFrame(scrollToAbout));
    } else {
      scrollToAbout();
    }
  };

  const handleBrandClick = () => {
    closeMenu();
    onClearAbout();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isAboutHighlighted = location.pathname === '/' && aboutActive;

  return (
    <header ref={headerRef} className={`${styles.headerShell} no-print`}>
      <nav className={styles.navbar} aria-label="Primary navigation">
        <Link
          to="/"
          onClick={handleBrandClick}
          className="font-mono-label flex shrink-0 items-center gap-2.5 text-[1.22rem] font-extrabold tracking-wider text-[var(--accent-display)] no-underline sm:gap-3 sm:text-[1.1rem]"
          title="RM Prudenciado — Home"
        >
          <img
            src={PROFILE.portrait}
            alt=""
            className="h-9 w-9 rounded-lg border border-[var(--border-subtle)] object-cover"
          />
          <span>RMP</span>
        </Link>

        <div className={`${styles.navLinks} ${styles.desktopOnly}`}>
          <button
            type="button"
            onClick={handleAboutClick}
            className={`${styles.navItem} ${isAboutHighlighted ? styles.navItemActive : ''} cursor-pointer border-0 bg-transparent`}
          >
            About
          </button>

          {NAV_ROUTES.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => {
                closeMenu();
                onClearAbout();
              }}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <NavLink
            to="/cv"
            onClick={() => {
              closeMenu();
              onClearAbout();
            }}
            className={({ isActive }) =>
              `font-mono-label inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold no-underline transition-colors sm:px-7 sm:py-3.5 ${
                isActive
                  ? 'border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[var(--accent-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:border-[var(--accent-bg)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-ink)]'
              }`
            }
            title="Open printable Curriculum Vitae"
          >
            <FileText className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>CV</span>
          </NavLink>

          <button
            type="button"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            aria-pressed={state.darkMode}
            aria-label={state.darkMode ? 'Dark mode active. Switch to light mode' : 'Light mode active. Switch to dark mode'}
            title={state.darkMode ? 'Dark mode active — switch to light mode' : 'Light mode active — switch to dark mode'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-bg)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-ink)] sm:h-11 sm:w-11"
          >
            {state.darkMode ? (
              <Moon className="h-5 w-5 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
            ) : (
              <Sun className="h-5 w-5 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`${styles.mobileOnly} inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] sm:h-11 sm:w-11`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className={`${styles.mobileMenu} ${styles.mobileOnly}`} role="dialog" aria-label="Mobile menu">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={handleAboutClick}
              className={`font-mono-label w-full cursor-pointer rounded-lg border-0 px-3 py-2 text-left text-sm font-medium ${
                isAboutHighlighted
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-ink)]'
                  : 'bg-transparent text-[var(--ink-primary)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-ink)]'
              }`}
            >
              About
            </button>

            {NAV_ROUTES.map(({ label, to }) => (
              <NavLink
                key={`mobile-${to}`}
                to={to}
                onClick={() => {
                  closeMenu();
                  onClearAbout();
                }}
                className={({ isActive }) =>
                  `font-mono-label block rounded-lg px-3 py-2 text-sm font-medium no-underline ${
                    isActive
                      ? 'bg-[var(--accent-bg)] text-[var(--accent-ink)]'
                      : 'text-[var(--ink-primary)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-ink)]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
