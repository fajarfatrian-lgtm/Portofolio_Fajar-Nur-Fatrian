import { useState } from 'react';
import { Compass } from 'lucide-react';
import { Language, PROFILE_CONFIG, UI_COPY } from '../data/portfolioData';
import { PortfolioProfileDoc } from '../services/portfolioFirestore';

interface VisionSectionProps {
  lang: Language;
  profile: PortfolioProfileDoc;
}

export function VisionSection({ lang, profile }: VisionSectionProps) {
  const copy = UI_COPY[lang].vision;
  const [artworkError, setArtworkError] = useState(false);

  const narrative = lang === 'id' ? profile.visionNarrativeId : profile.visionNarrativeEn;
  const interests = profile.visionInterests.length > 0 ? profile.visionInterests : copy.interests;

  return (
    <section className="border-b border-[#142B3B]/10 bg-[#142B3B] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Vision Statement & Connectivity Artwork */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C6A66B] uppercase">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>{copy.kicker}</span>
            </div>

            <h2
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}
            </h2>

            <blockquote className="mt-7 font-serif text-lg leading-relaxed text-white/95 sm:text-xl">
              “{narrative}”
            </blockquote>

            {!artworkError && (
              <div className="mt-8 overflow-hidden rounded-xl border border-white/15">
                <img
                  src={PROFILE_CONFIG.heroArtworkPath}
                  alt="Visualisasi abstrak konektivitas antara manusia, data, bisnis, dan teknologi"
                  referrerPolicy="no-referrer"
                  onError={() => setArtworkError(true)}
                  className="h-48 w-full object-cover opacity-90"
                />
              </div>
            )}
          </div>

          {/* Right Professional Interest Matrix */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/15 bg-[#1E3D52]/55 p-7">
              <p className="text-xs font-semibold tracking-wider text-[#E8DCC4] uppercase">
                {copy.interestsLabel}
              </p>

              <ul className="mt-5 divide-y divide-white/10">
                {interests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-center justify-between gap-4 py-3 text-sm font-medium text-white/95"
                  >
                    <span>{interest}</span>
                    <span className="font-mono text-xs text-[#C6A66B] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
