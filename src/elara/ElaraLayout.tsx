import { useEffect, useLayoutEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import ComfortToggle from './components/ComfortToggle';
import './elara.css';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/mind-sync', label: 'Mind Sync' },
  { to: '/the-other-side', label: 'The Other Side' },
  { to: '/inclusion', label: 'Evidencing inclusion' },
  { to: '/why', label: 'Why Elara' },
  { to: '/contact', label: 'Contact' },
];

const TITLES: Record<string, string> = {
  '/': 'Seeing things differently',
  '/mind-sync': 'Mind Sync',
  '/the-other-side': 'The Other Side',
  '/inclusion': 'Evidencing inclusion',
  '/why': 'Why Elara was created',
  '/contact': 'Contact us',
};

const ElaraLayout = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useLayoutEffect(() => {
    document.documentElement.classList.add('elara-site');
    return () => {
      document.documentElement.classList.remove('elara-site');
    };
  }, []);

  useEffect(() => {
    document.title = 'Elara | ' + (TITLES[location.pathname] || '');
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Scroll-reveal: fade/rise each band as it enters the viewport
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = document.querySelectorAll<HTMLElement>(
      'main .band > .wrap, main .phero > .wrap, main .soon'
    );
    if (!els.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('rv-in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
    );
    els.forEach((el) => {
      el.classList.add('rv');
      io.observe(el);
    });
    return () => io.disconnect();
  }, [location.pathname]);

  // Scroll to in-page anchor after navigation
  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    const scroll = () => {
      document.getElementById(id)?.scrollIntoView();
    };
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(scroll);
    });
    const t = setTimeout(scroll, 120);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [location.pathname, location.hash]);

  const isCurrent = (to: string) => location.pathname === to;

  return (
    <>
      <a className="skip" href="#content">
        Skip to main content
      </a>

      <header className="site">
        <div className="wrap bar">
          <Link className="brand" to="/">
            <img
              src="/assets/elara-logo.png"
              alt="Elara. Seeing things differently. Home"
            />
          </Link>
          <nav
            className={menuOpen ? 'main open' : 'main'}
            id="nav"
            aria-label="Main"
          >
            {NAV.map((n) => (
              <Link
                key={n.to}
                className="top"
                to={n.to}
                aria-current={isCurrent(n.to) ? 'page' : undefined}
              >
                {n.label}
              </Link>
            ))}
            <ComfortToggle />
          </nav>
          <button
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            Menu
          </button>
        </div>
      </header>

      <main id="content" key={location.pathname}>
        <Outlet />
      </main>

      <footer className="site">
        <div className="wrap fbar">
          <nav className="flinks" aria-label="Footer">
            <Link to="/mind-sync">Mind Sync</Link>
            <Link to="/the-other-side">The Other Side</Link>
            <Link to="/inclusion">Evidencing inclusion</Link>
            <Link to="/why">Why Elara</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <Link className="flogo" to="/">
            <img
              src="/assets/elara-logo.png"
              alt="Elara. Seeing things differently."
            />
          </Link>
        </div>
        <div className="wrap fsub">
          <span>Psychology informed tools for building inclusive schools</span>
          <span className="fmeta">
            <a href="mailto:hello@elara.org.uk">hello@elara.org.uk</a>
            <Link to="/contact">Privacy</Link>
            <Link to="/contact">Accessibility</Link>
            <span>© 2026 Elara</span>
          </span>
        </div>
      </footer>
    </>
  );
};

export default ElaraLayout;
