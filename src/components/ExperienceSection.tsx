import { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { ExperienceItem, Language, UI_COPY } from '../data/portfolioData';

interface ExperienceSectionProps {
  lang: Language;
  experiences: ExperienceItem[];
}

export function ExperienceSection({ lang, experiences }: ExperienceSectionProps) {
  const copy = UI_COPY[lang].experience;
  const [expandedId, setExpandedId] = useState<string>(experiences[0]?.id ?? '');

  return (
    <section id="experience" className="border-b border-[#142B3B]/10 bg-[#F8F9F7] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#2F7772] uppercase">
            {copy.kicker}
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#525B63]">{copy.subtitle}</p>
        </div>

        {/* Clean Corporate Timeline */}
        <div className="mt-12 space-y-6">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            return (
              <article
                key={exp.id}
                className="rounded-xl border border-[#142B3B]/12 bg-white transition-colors duration-150 hover:border-[#2F7772]/40"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full flex-col gap-4 p-6 text-left sm:flex-row sm:items-center sm:justify-between lg:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#142B3B]/10 bg-[#F8F9F7] text-[#142B3B]">
                      <Briefcase className="h-5 w-5 text-[#2F7772]" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#525B63]">
                        <span className="font-mono font-medium text-[#2F7772] tabular-nums">
                          {exp.period[lang]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.domain[lang]}</span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold text-[#142B3B]">{exp.role}</h3>
                      <p className="mt-0.5 text-sm font-medium text-[#525B63]">{exp.company}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    <span className="font-mono text-xs text-[#525B63] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#142B3B]/10 text-[#142B3B]">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-[#142B3B]/10 px-6 pt-5 pb-7 lg:px-7">
                    <p className="text-xs font-semibold tracking-wider text-[#525B63] uppercase">
                      {copy.responsibilitiesLabel}
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2">
                      {exp.responsibilities[lang].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#252B30]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-[1.5px] w-3 shrink-0 bg-[#C6A66B]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
