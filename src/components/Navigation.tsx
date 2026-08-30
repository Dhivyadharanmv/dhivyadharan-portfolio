import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getLenis } from '../hooks/useLenis';
import { useMagnetic } from '../hooks/useMagnetic';
import './Navigation.css';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const brandMagnet = useMagnetic<HTMLAnchorElement>(0.25);
  const ctaMagnet = useMagnetic<HTMLAnchorElement>(0.3);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section via IntersectionObserver (home page only)
  useEffect(() => {
    if (!isHome) return;
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      Boolean
    ) as Element[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection('#' + entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  // Escape closes mobile menu + returns focus
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  function handleNavClick(e: React.MouseEvent, href: string) {
    e.preventDefault();
    setOpen(false);
    if (!isHome) {
      navigate('/' + href);
      return;
    }
    const target = document.querySelector(href);
    const lenis = getLenis();
    if (target) {
      if (lenis) {
        lenis.scrollTo(target as HTMLElement, { offset: -20 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav-inner container">
          <Link to="/" className="nav-brand" aria-label="Dhivyadharan M V — home" ref={brandMagnet}>
            D—MV
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${
                  isHome && activeSection === link.href ? 'is-active' : ''
                }`}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="btn btn-outline nav-cta"
            onClick={(e) => handleNavClick(e, '#contact')}
            ref={ctaMagnet}
          >
            Let's Talk
          </a>

          <button
            ref={toggleRef}
            className={`nav-toggle ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        ref={menuRef}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="mobile-menu-links">
          {LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-menu-link"
              style={{ transitionDelay: open ? `${0.05 + i * 0.05}s` : '0s' }}
              onClick={(e) => handleNavClick(e, link.href)}
              tabIndex={open ? 0 : -1}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-footer">
          <span className="tag">Available for internships</span>
        </div>
      </div>
    </>
  );
}
