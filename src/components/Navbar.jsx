import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo.jsx';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Skills', href: '#explore-skills' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Share Your Skills', href: '#share-skills' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      // Update active nav highlight based on scroll position
      const sectionIds = ['home', 'explore-skills', 'how-it-works', 'share-skills'];
      const offset = window.scrollY + 140;

      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 shadow-[0_6px_28px_-14px_rgba(15,23,42,0.12)] backdrop-blur-lg'
          : 'border-b border-transparent bg-[#f8f7ff]/80 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C4CEB] focus-visible:ring-offset-2 rounded-lg"
          aria-label="SkillSwap Home"
        >
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#6C4CEB]/10 text-[#6C4CEB]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#share-skills"
            className="group inline-flex items-center gap-2 rounded-full bg-[#6C4CEB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(108,76,235,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5a38d9] hover:shadow-[0_12px_24px_-6px_rgba(108,76,235,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C4CEB] focus-visible:ring-offset-2"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#6C4CEB]/30 hover:bg-violet-50 hover:text-[#6C4CEB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C4CEB] md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200/80 bg-white/98 px-4 pb-6 pt-3 shadow-xl backdrop-blur-lg md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#6C4CEB]/10 text-[#6C4CEB]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#6C4CEB]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#6C4CEB]" aria-hidden="true" />
                  )}
                </a>
              );
            })}

            <a
              href="#share-skills"
              onClick={handleLinkClick}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6C4CEB] px-5 py-3 text-base font-semibold text-white shadow-[0_8px_20px_-6px_rgba(108,76,235,0.5)] transition-colors hover:bg-[#5a38d9]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
