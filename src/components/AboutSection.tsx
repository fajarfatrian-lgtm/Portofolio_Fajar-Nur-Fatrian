import { useState } from 'react';
import { Language, PROFILE_CONFIG, UI_COPY } from '../data/portfolioData';
import { PortfolioProfileDoc } from '../services/portfolioFirestore';

interface AboutSectionProps {
  lang: Language;
  profile: PortfolioProfileDoc;
}

export function AboutSection({ lang, profile }: AboutSectionProps) {
  const copy = UI_COPY[lang].about;
  const [profileError, setProfileError] = useState(false);

  const aboutTitle = lang === 'id' ? profile.aboutTitleId : profile.aboutTitleEn;
  const aboutParagraphs =
    lang === 'id' ? profile.aboutParagraphsId : profile.aboutParagraphsEn;

  return (
    <section id="about" className="border-b border-[#142B3B]/10 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#2F7772] uppercase">
              {copy.kicker}
            </p>
            <h2
              className="mt-2.5 text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {aboutTitle}
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-[#252B30]/90">
              {aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Profile Card + Structural Pillars Column */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#142B3B]/10 bg-[#F8F9F7] p-7">
              {/* Formal Blue-Background Profile Photo Lockup */}
              <div className="flex items-center gap-4 border-b border-[#142B3B]/10 pb-6">
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg border border-[#142B3B]/15 bg-[#142B3B]">
                  {!profileError ? (
                    <img
                      src={PROFILE_CONFIG.profilePhotoPath}
                      alt={`Foto profil formal ${profile.fullName}`}
                      referrerPolicy="no-referrer"
                      onError={() => setProfileError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs font-bold text-[#C6A66B]">
                      {profile.shortName}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-[#142B3B]">{profile.fullName}</p>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-[#2F7772]">
                    Human Resource Professional
                  </p>
                  <p className="mt-0.5 text-xs text-[#525B63]">{profile.location}</p>
                </div>
              </div>

              <h3 className="mt-6 text-sm font-semibold tracking-wide text-[#142B3B]">
                {copy.pillarsTitle}
              </h3>

              <div className="mt-5 divide-y divide-[#142B3B]/10">
                {copy.pillars.map((pillar, index) => (
                  <div
                    key={pillar.title}
                    className={
                      index === 0 ? 'pb-5' : index === copy.pillars.length - 1 ? 'pt-5' : 'py-5'
                    }
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-medium text-[#C6A66B] tabular-nums">
                        0{index + 1}.
                      </span>
                      <h4 className="text-sm font-semibold text-[#142B3B]">{pillar.title}</h4>
                    </div>
                    <p className="mt-2 pl-7 text-sm leading-relaxed text-[#525B63]">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
