import { useEffect, useState } from 'react';
import {
  FileSpreadsheet,
  Terminal,
  Network,
  Database,
  Languages,
  Users,
  UserCheck,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { CertificationItem, Language, UI_COPY } from '../data/portfolioData';

interface CertificationsSectionProps {
  lang: Language;
  certifications: CertificationItem[];
}

const ICON_MAP: Record<CertificationItem['iconKey'], typeof FileSpreadsheet> = {
  office: FileSpreadsheet,
  tech: Terminal,
  network: Network,
  database: Database,
  language: Languages,
  hr: Users,
  talent: UserCheck,
};

export function CertificationsSection({ lang, certifications }: CertificationsSectionProps) {
  const copy = UI_COPY[lang].certifications;
  const [filter, setFilter] = useState<'all' | 'hr' | 'it' | 'academic'>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredCerts =
    filter === 'all'
      ? certifications
      : certifications.filter((cert) => (cert.category ?? 'it') === filter);

  const activeCert =
    activeIndex !== null && filteredCerts[activeIndex] ? filteredCerts[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredCerts.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredCerts.length) % filteredCerts.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filteredCerts.length]);

  return (
    <section id="certifications" className="border-b border-[#142B3B]/10 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#2F7772] uppercase">
              {copy.kicker}
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525B63]">{copy.subtitle}</p>
          </div>

          {/* Interactive Gallery Category Filter */}
          <div
            role="tablist"
            aria-label={copy.title}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#142B3B]/12 bg-[#F8F9F7] p-1"
          >
            {(
              [
                ['all', copy.filterAll],
                ['hr', copy.filterHr],
                ['it', copy.filterIt],
                ['academic', copy.filterAcademic],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => {
                  setActiveIndex(null);
                  setFilter(key);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filter === key
                    ? 'bg-[#142B3B] text-white'
                    : 'text-[#525B63] hover:text-[#142B3B]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Display-Only Gallery Grid of Certificates & Awards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert, index) => {
            const Icon = ICON_MAP[cert.iconKey] || FileSpreadsheet;
            const hasImage = Boolean(cert.imagePath) && !failedImages[cert.id];
            const hasPreviewable = hasImage || Boolean(cert.pdfPath);

            return (
              <article
                key={cert.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#142B3B]/12 bg-[#F8F9F7] transition-colors duration-150 hover:border-[#C6A66B]"
              >
                {/* 4:3 Certificate Gallery Frame */}
                {hasImage ? (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#142B3B]/10 bg-white text-left"
                    aria-label={`${copy.viewDocument}: ${cert.title}`}
                  >
                    <img
                      src={cert.imagePath}
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142B3B]/55 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-[#142B3B]/90 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5 text-[#C6A66B]" aria-hidden="true" />
                      <span>{copy.viewDocument}</span>
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col justify-between border-b border-[#142B3B]/10 bg-white p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#C6A66B] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#142B3B]/10 bg-[#F8F9F7] text-[#2F7772]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#142B3B]">{cert.title}</p>
                      <p className="mt-1 text-xs text-[#525B63]">{cert.focus[lang]}</p>
                    </div>
                  </div>
                )}

                {/* Card Metadata Footer (Display-Only, Zero Download Buttons) */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#525B63]">
                      <span className="truncate">{cert.issuer ?? 'Verified Credential'}</span>
                      {cert.issuedDate && (
                        <span className="shrink-0 font-mono text-[11px] text-[#2F7772] tabular-nums">
                          {cert.issuedDate}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold leading-snug text-[#142B3B]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#525B63]">{cert.focus[lang]}</p>
                  </div>

                  {hasPreviewable && (
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#142B3B]/10 pt-3">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B3B] hover:text-[#2F7772]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.viewDocument}</span>
                      </button>
                      <span className="font-mono text-[11px] text-[#525B63] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Display-Only Fullscreen Certificate Lightbox Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#142B3B]/85 p-4 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#142B3B]/10 px-6 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B63]">
                  {activeCert.issuer && <span>{activeCert.issuer}</span>}
                  {activeCert.issuedDate && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[#2F7772] tabular-nums">
                        {activeCert.issuedDate}
                      </span>
                    </>
                  )}
                  {activeCert.credentialId && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{activeCert.credentialId}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-1 text-base font-bold text-[#142B3B] sm:text-lg">
                  {activeCert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#142B3B]/15 text-[#142B3B] hover:bg-[#F8F9F7]"
                aria-label="Tutup galeri sertifikat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body: High-Resolution Image Viewer */}
            <div className="flex-1 overflow-y-auto bg-[#F8F9F7] p-4 sm:p-6">
              {activeCert.imagePath && !failedImages[activeCert.id] ? (
                <img
                  src={activeCert.imagePath}
                  alt={activeCert.title}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[65vh] w-auto rounded-lg border border-[#142B3B]/10 bg-white object-contain shadow-sm"
                />
              ) : activeCert.pdfPath ? (
                <iframe
                  src={`${activeCert.pdfPath}#toolbar=0&navpanes=0&view=FitH`}
                  title={activeCert.title}
                  className="h-[65vh] w-full rounded-lg border border-[#142B3B]/15 bg-white"
                />
              ) : null}
            </div>

            {/* Footer Controls (Navigation Only) */}
            <div className="flex items-center justify-between gap-4 border-t border-[#142B3B]/10 bg-white px-6 py-3.5">
              <p className="text-xs text-[#525B63]">{activeCert.focus[lang]}</p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + filteredCerts.length) % filteredCerts.length
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#142B3B]/15 text-[#142B3B] hover:bg-[#F8F9F7]"
                  aria-label="Sertifikat sebelumnya"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-mono text-xs text-[#525B63] tabular-nums">
                  {String((activeIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(filteredCerts.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % filteredCerts.length
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#142B3B]/15 text-[#142B3B] hover:bg-[#F8F9F7]"
                  aria-label="Sertifikat berikutnya"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
