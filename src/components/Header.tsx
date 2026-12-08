import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/media';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/sculptures', label: 'Sculptures' },
  { to: '/3d-gallery', label: '3D Gallery' },
  { to: '/videos', label: 'Videos' },
  { to: '/works', label: 'Our Works' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#171717]/95 border-b border-[#B69A70]/20'
          : 'bg-gradient-to-b from-[#171717]/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          aria-label="ALA Home"
          className="inline-flex items-center gap-3 font-serif text-2xl sm:text-3xl tracking-[0.28em] font-medium text-[#F2EEE5] hover:text-[#B69A70] transition-colors whitespace-nowrap shrink-0"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[#B69A70] shrink-0"
          >
            <path
              d="M12 2L20 20H16.6L12 9.4L7.4 20H4L12 2Z"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <line x1="7.5" y1="15.5" x2="16.5" y2="15.5" stroke="currentColor" strokeWidth="1.25" />
          </svg>
          <span>{BRAND.name}</span>
        </Link>

        {/* Zone 2: Primary Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13px] tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#B69A70]'
                    : 'text-[#F2EEE5]/85 hover:text-[#FFFFFF]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#B69A70] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary Contact CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className={`hidden lg:inline-flex items-center justify-center px-6 py-2.5 text-xs tracking-[0.18em] uppercase font-medium border transition-colors duration-200 whitespace-nowrap shrink-0 ${
              location.pathname === '/contact'
                ? 'bg-[#B69A70] text-[#171717] border-[#B69A70]'
                : 'border-[#B69A70] text-[#B69A70] hover:bg-[#B69A70] hover:text-[#171717]'
            }`}
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F2EEE5] hover:text-[#B69A70] border border-[#B69A70]/30 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#171717] border-t border-[#B69A70]/20 px-6 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#F2EEE5]/10">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-3.5 text-sm tracking-[0.16em] uppercase transition-colors ${
                    isActive ? 'text-[#B69A70]' : 'text-[#F2EEE5]/90 hover:text-[#B69A70]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `py-3.5 text-sm tracking-[0.16em] uppercase transition-colors ${
                  isActive ? 'text-[#B69A70]' : 'text-[#F2EEE5]/90 hover:text-[#B69A70]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="mt-6 pt-5 border-t border-[#B69A70]/20 flex flex-col gap-2">
            <span className="text-xs tracking-[0.15em] uppercase text-[#B69A70]">Studio Enquiries</span>
            <a
              href={BRAND.phoneHref}
              className="text-base text-[#F2EEE5] hover:text-[#B69A70] transition-colors"
            >
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
