import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { LOGO_SRC } from '@/lib/galleryImages';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Our Work', href: '#welcome' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Press', href: '#newspaper' },
  { label: 'Join Us', href: '#team' },
];

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const onHero = !scrolled;
  const navTextClass = onHero ? 'text-inverse' : 'text-[var(--color-text)]';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--color-nav-bg)] backdrop-blur-xl border-b border-[var(--color-border-subtle)]'
          : 'bg-transparent'
      }`}
      style={{ height: 72 }}
      aria-label="Main navigation"
    >
      <div className="max-w-[1200px] mx-auto h-full flex items-center justify-between px-4 sm:px-6">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0"
          aria-label="NayePankh Foundation — Home"
        >
          <div className="logo-square flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-black/[0.06] transition-transform duration-200 group-hover:scale-[1.03]">
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain"
              width={44}
              height={44}
            />
          </div>
          <span
            className={`font-heading text-[14px] sm:text-[15px] md:text-base font-semibold leading-tight tracking-tight hidden sm:block truncate ${navTextClass}`}
          >
            NayePankh Foundation
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6 xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`font-heading text-[11px] xl:text-xs uppercase tracking-[1.2px] font-semibold transition-colors duration-200 hover:text-[var(--color-accent)] whitespace-nowrap ${navTextClass}`}
            >
              {link.label}
            </a>
          ))}

          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-full transition-all duration-200 hover:bg-[var(--color-accent)]/20 ${navTextClass}`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="#footer"
            onClick={(e) => handleNavClick(e, '#footer')}
            className="font-heading text-xs uppercase tracking-[1px] font-semibold px-5 py-2.5 rounded-3xl transition-all duration-200 bg-[var(--color-accent)] text-inverse hover:bg-[var(--color-accent-hover)] whitespace-nowrap"
          >
            Donate
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-full transition-all duration-200 ${navTextClass}`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`p-2 transition-colors ${navTextClass}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 border-t py-6 px-6 flex flex-col gap-3 bg-[var(--color-nav-bg)] backdrop-blur-xl border-[var(--color-border-subtle)] max-h-[70vh] overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-heading text-sm uppercase tracking-[1.2px] font-semibold py-2 transition-colors hover:text-[var(--color-accent)] text-[var(--color-text)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#footer"
            onClick={(e) => handleNavClick(e, '#footer')}
            className="font-heading text-sm uppercase tracking-[1px] font-semibold px-6 py-3 rounded-3xl text-center mt-2 bg-[var(--color-accent)] text-inverse"
          >
            Donate
          </a>
        </div>
      )}
    </nav>
  );
}
