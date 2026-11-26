import { useState } from 'react';
import { Users, Cpu, FileSpreadsheet, Palette } from 'lucide-react';
import { Language, SkillCategory, UI_COPY } from '../data/portfolioData';

interface SkillsSectionProps {
  lang: Language;
  skillCategories: SkillCategory[];
}

const CATEGORY_ICONS: Record<string, typeof Users> = {
  hr: Users,
  it: Cpu,
  data: FileSpreadsheet,
  creative: Palette,
};

export function SkillsSection({ lang, skillCategories }: SkillsSectionProps) {
  const copy = UI_COPY[lang].skills;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="border-b border-[#142B3B]/10 bg-white py-20 lg:py-24">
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

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label={copy.title}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#142B3B]/12 bg-[#F8F9F7] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[#142B3B] text-white'
                  : 'text-[#525B63] hover:text-[#142B3B]'
              }`}
            >
              {copy.allFilter}
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#142B3B] text-white'
                    : 'text-[#525B63] hover:text-[#142B3B]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Category Grid — No Fake Percentages or Progress Bars */}
        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Users;
            return (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-xl border border-[#142B3B]/12 bg-[#F8F9F7] p-7 transition-colors duration-150 hover:border-[#2F7772]/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-[#142B3B]/10 pb-5">
                    <div>
                      <h3 className="text-lg font-bold text-[#142B3B]">{category.title}</h3>
                      <p className="mt-1 text-xs font-medium text-[#525B63]">
                        {category.subtitle[lang]}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#142B3B]/10 bg-white text-[#2F7772]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <ul className="mt-5 divide-y divide-[#142B3B]/8">
                    {category.items.map((skill, idx) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between gap-4 py-2.5 text-sm font-medium text-[#252B30]"
                      >
                        <span>{skill}</span>
                        <span className="font-mono text-xs text-[#C6A66B] tabular-nums">
                          0{idx + 1}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
