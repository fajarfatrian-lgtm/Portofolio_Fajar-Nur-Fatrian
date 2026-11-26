import { GraduationCap, Award } from 'lucide-react';
import { EducationItem, Language, UI_COPY } from '../data/portfolioData';

interface EducationSectionProps {
  lang: Language;
  educations: EducationItem[];
}

export function EducationSection({ lang, educations }: EducationSectionProps) {
  const copy = UI_COPY[lang].education;

  return (
    <section id="education" className="border-b border-[#142B3B]/10 bg-[#F8F9F7] py-20 lg:py-24">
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

        {/* Clean 2-Column Education Timeline */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {educations.map((edu) => (
            <article
              key={edu.id}
              className="flex flex-col justify-between rounded-xl border border-[#142B3B]/12 bg-white p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#142B3B]/10 bg-[#F8F9F7] text-[#142B3B]">
                    <GraduationCap className="h-5 w-5 text-[#2F7772]" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-medium text-[#2F7772] tabular-nums">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#142B3B]">{edu.institution}</h3>
                <p className="mt-1.5 text-sm font-medium text-[#525B63]">{edu.degree[lang]}</p>

                {edu.gpa && (
                  <div className="mt-4 inline-flex items-baseline gap-2 border-t border-[#142B3B]/10 pt-4 text-sm">
                    <span className="text-[#525B63]">{copy.gpaLabel}:</span>
                    <span className="font-mono font-semibold text-[#142B3B] tabular-nums">
                      {edu.gpa}
                    </span>
                  </div>
                )}
              </div>

              {edu.highlight && (
                <div className="mt-6 rounded-lg border border-[#C6A66B]/40 bg-[#F8F9F7] p-4">
                  <div className="flex items-start gap-3">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A66B]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#2F7772] uppercase">
                        {copy.achievementLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-[#142B3B]">
                        {edu.highlight[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
