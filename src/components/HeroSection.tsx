import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Download, MapPin, Loader2, Check } from 'lucide-react';
import { Language, PROFILE_CONFIG, UI_COPY } from '../data/portfolioData';
import { PortfolioProfileDoc } from '../services/portfolioFirestore';
import { downloadCvPdf } from '../utils/downloadCv';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  profile: PortfolioProfileDoc;
}

export function HeroSection({ lang, onChangeLang, profile }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const copy = UI_COPY[lang];
  const [activePhoto, setActivePhoto] = useState<'studio' | 'formal'>('studio');
  const [isHovered, setIsHovered] = useState(false);
  const [studioError, setStudioError] = useState(false);
  const [formalError, setFormalError] = useState(false);
  const [cvStatus, setCvStatus] = useState<'idle' | 'downloading' | 'done' | 'error'>('idle');
  const [cvErrorMessage, setCvErrorMessage] = useState<string | null>(null);

  // Automatic slow cross-fade between the two headshots unless paused on hover or reduced motion
  useEffect(() => {
    if (prefersReducedMotion || isHovered) return;
    const timer = window.setInterval(() => {
      setActivePhoto((prev) => (prev === 'studio' ? 'formal' : 'studio'));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isHovered]);

  const handleDownloadCv = async () => {
    setCvStatus('downloading');
    setCvErrorMessage(null);
    const result = await downloadCvPdf(
      PROFILE_CONFIG.cvPdfPath,
      PROFILE_CONFIG.cvDownloadName,
      PROFILE_CONFIG.cvFirebaseStoragePath
    );
    if (result.ok) {
      setCvStatus('done');
      window.setTimeout(() => setCvStatus('idle'), 2500);
    } else {
      setCvStatus('error');
      setCvErrorMessage(result.error ?? 'Gagal mengunduh file PDF.');
    }
  };

  const fadeUp = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  const displayedPhoto = isHovered
    ? activePhoto === 'studio'
      ? 'formal'
      : 'studio'
    : activePhoto;

  const activeImageSrc =
    displayedPhoto === 'studio'
      ? PROFILE_CONFIG.highlightPhotoPath
      : PROFILE_CONFIG.profilePhotoPath;

  const activeImageAlt =
    displayedPhoto === 'studio'
      ? `Foto studio profesional ${profile.fullName}`
      : `Foto profil formal ${profile.fullName}`;

  const hasImageError = displayedPhoto === 'studio' ? studioError : formalError;

  return (
    <section id="home" className="relative border-b border-[#142B3B]/10 bg-[#F8F9F7]">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-14 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Top editorial utility row: language toggle */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#142B3B]/10 pb-5">
          <p className="text-xs font-medium tracking-wide text-[#2F7772]">
            {copy.hero.kicker}
          </p>

          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center rounded-lg border border-[#142B3B]/12 bg-white p-1"
          >
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                lang === 'id'
                  ? 'bg-[#142B3B] text-white'
                  : 'text-[#525B63] hover:text-[#142B3B]'
              }`}
            >
              Bahasa Indonesia
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#142B3B] text-white'
                  : 'text-[#525B63] hover:text-[#142B3B]'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div {...fadeUp} className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#2F7772]">
                {copy.hero.greeting}
              </p>

              <h1
                className="mt-3 text-3xl font-bold tracking-tight text-[#142B3B] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]"
                style={{ textWrap: 'balance' }}
              >
                {copy.hero.headline}
              </h1>

              <p className="mt-4 text-sm font-medium text-[#525B63]">
                {profile.professionalTitle}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#252B30]/90">
                {copy.hero.description}
              </p>

              <blockquote className="mt-6 border-t border-[#142B3B]/10 pt-5 font-serif text-lg italic text-[#142B3B]">
                “{profile.tagline}”
              </blockquote>
            </div>

            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#142B3B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E3D52] whitespace-nowrap shrink-0"
                >
                  <span>{copy.hero.ctaJourney}</span>
                  <ArrowDownRight className="h-4 w-4 text-[#C6A66B]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadCv}
                  disabled={cvStatus === 'downloading'}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#142B3B]/20 bg-white px-6 py-3 text-sm font-semibold text-[#142B3B] transition-colors duration-150 hover:border-[#2F7772] hover:text-[#2F7772] disabled:opacity-70 whitespace-nowrap shrink-0"
                >
                  {cvStatus === 'downloading' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : cvStatus === 'done' ? (
                    <Check className="h-4 w-4 text-[#2F7772]" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {cvStatus === 'done'
                      ? lang === 'id'
                        ? 'CV Terunduh'
                        : 'CV Downloaded'
                      : copy.hero.ctaDownloadCv}
                  </span>
                </button>
              </div>

              {cvErrorMessage && (
                <p role="alert" className="mt-3 text-xs font-medium text-red-700">
                  {cvErrorMessage}
                </p>
              )}
            </div>
          </motion.div>

          {/* Right Column: Dual Headshots with Framer Motion Cross-Fade Animation */}
          <motion.div {...fadeUp} className="lg:col-span-5">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="group relative mx-auto flex h-full min-h-[430px] max-w-md flex-col justify-end overflow-hidden rounded-xl border border-[#142B3B]/15 bg-[#D6D9DD] lg:max-w-none"
            >
              {!hasImageError ? (
                <AnimatePresence mode="sync" initial={false}>
                  <motion.img
                    key={displayedPhoto}
                    src={activeImageSrc}
                    alt={activeImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => {
                      if (displayedPhoto === 'studio') setStudioError(true);
                      else setFormalError(true);
                    }}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: isHovered ? 1.015 : 1 }
                    }
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-[#142B3B] text-xl font-bold text-[#C6A66B]"
                >
                  {profile.shortName}
                </div>
              )}

              {/* Measured bottom contrast scrim for legible editorial nameplate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#142B3B] via-[#142B3B]/75 to-transparent"
              />

              <div className="relative z-10 flex items-end justify-between gap-4 p-6">
                <div className="min-w-0">
                  <p className="text-base font-bold tracking-tight text-white">
                    {profile.fullName}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-white/85">
                    <MapPin className="h-3.5 w-3.5 text-[#C6A66B]" aria-hidden="true" />
                    <span>{profile.location}</span>
                  </p>
                </div>

                {/* Interactive Headshot Switcher (01 Studio Gray / 02 Formal Blue) */}
                <div
                  role="group"
                  aria-label={lang === 'id' ? 'Pilihan foto profil' : 'Portrait switcher'}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/20 bg-[#142B3B]/85 p-1 backdrop-blur-sm"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsHovered(false);
                      setActivePhoto('studio');
                    }}
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-medium transition-colors tabular-nums ${
                      displayedPhoto === 'studio'
                        ? 'bg-[#C6A66B] text-[#142B3B]'
                        : 'text-white/80 hover:text-white'
                    }`}
                    aria-label={lang === 'id' ? 'Foto studio latar abu-abu' : 'Studio gray portrait'}
                  >
                    01
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsHovered(false);
                      setActivePhoto('formal');
                    }}
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-medium transition-colors tabular-nums ${
                      displayedPhoto === 'formal'
                        ? 'bg-[#C6A66B] text-[#142B3B]'
                        : 'text-white/80 hover:text-white'
                    }`}
                    aria-label={lang === 'id' ? 'Foto formal latar biru' : 'Formal blue portrait'}
                  >
                    02
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Highlights Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#142B3B]/10 rounded-xl border border-[#142B3B]/10 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {copy.highlights.map((item) => (
            <div key={item.label} className="p-6">
              <div className="font-mono text-2xl font-semibold tracking-tight text-[#142B3B] tabular-nums">
                {item.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#2F7772]">{item.label}</div>
              <div className="mt-1 text-xs text-[#525B63]">{item.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
