import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Language, UI_COPY } from '../data/portfolioData';

interface NavbarProps {
  lang: Language;
  brandName: string;
}

export function Navbar({ lang, brandName }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const copy = UI_COPY[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: copy.about },
    { href: '#experience', label: copy.experience },
    { href: '#skills', label: copy.skills },
    { href: '#education', label: copy.education },
    { href: '#certifications', label: copy.certifications },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8F9F7]/95 backdrop-blur-md border-b border-[#142B3B]/10'
          : 'bg-[#F8F9F7]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Minimalist Geometric Brand Icon + Text Identity (Zero 'FN' Monogram) */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#142B3B] whitespace-nowrap shrink-0"
          aria-label={brandName}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#142B3B] transition-transform duration-200 group-hover:scale-105"
          >
            <rect x="3" y="4" width="11" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M10 8H19C20.1046 8 21 8.89543 21 10V18C21 19.1046 20.1046 20 19 20H10"
              stroke="#2F7772"
              strokeWidth="1.8"
            />
            <circle cx="8.5" cy="12" r="1.5" fill="#C6A66B" />
          </svg>
          <span>{brandName}</span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#252B30]/80 transition-colors duration-150 hover:text-[#142B3B] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#2F7772] after:transition-all after:duration-200 hover:after:w-full whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#142B3B] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1E3D52] whitespace-nowrap shrink-0"
          >
            <span>{copy.contact}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A66B]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#142B3B]/15 text-[#142B3B] transition-colors hover:bg-[#142B3B]/5 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#142B3B]/10 bg-[#F8F9F7] px-6 py-5 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <a
              href="#home"
              onClick={handleNavClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#142B3B] transition-colors hover:bg-[#142B3B]/5"
            >
              {copy.home}
            </a>
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#252B30] transition-colors hover:bg-[#142B3B]/5 hover:text-[#142B3B]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#142B3B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E3D52]"
            >
              <span>{copy.contact}</span>
              <ArrowUpRight className="h-4 w-4 text-[#C6A66B]" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
