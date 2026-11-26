import { ArrowUp, Settings2 } from 'lucide-react';
import { Language, UI_COPY } from '../data/portfolioData';
import { PortfolioProfileDoc } from '../services/portfolioFirestore';

interface FooterProps {
  lang: Language;
  profile: PortfolioProfileDoc;
  onOpenAdmin: () => void;
}

export function Footer({ lang, profile, onOpenAdmin }: FooterProps) {
  const copy = UI_COPY[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#142B3B]/10 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="text-sm font-bold text-[#142B3B]">{profile.fullName}</p>
          <p className="mt-1 text-xs text-[#525B63]">
            © {currentYear} {profile.shortName}. {copy.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#about"
            className="text-xs font-medium text-[#525B63] transition-colors hover:text-[#142B3B]"
          >
            {copy.nav.about}
          </a>
          <a
            href="#experience"
            className="text-xs font-medium text-[#525B63] transition-colors hover:text-[#142B3B]"
          >
            {copy.nav.experience}
          </a>
          <a
            href="#skills"
            className="text-xs font-medium text-[#525B63] transition-colors hover:text-[#142B3B]"
          >
            {copy.nav.skills}
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2F7772] transition-colors hover:text-[#142B3B]"
          >
            <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'id' ? 'Kelola Portfolio' : 'Manage Portfolio'}</span>
          </button>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B3B] transition-colors hover:text-[#2F7772]"
          >
            <span>{copy.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
