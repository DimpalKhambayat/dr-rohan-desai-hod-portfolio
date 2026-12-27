import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import {
  ASSETS,
  PUBLICATIONS,
  RESEARCH_AREAS,
  RESEARCH_INITIATIVES,
  type ResearchCategory,
} from '../data/portfolioData';

const FILTER_OPTIONS: ResearchCategory[] = [
  'All',
  'Artificial Intelligence',
  'Data Science',
  'Cybersecurity',
  'Software Engineering',
  'Cloud Computing',
];

export function ResearchPage() {
  const [activeDomain, setActiveDomain] = useState<ResearchCategory>('All');
  const [expandedPubId, setExpandedPubId] = useState<string | null>(PUBLICATIONS[0].id);

  const filteredPublications =
    activeDomain === 'All'
      ? PUBLICATIONS
      : PUBLICATIONS.filter((pub) => pub.domain === activeDomain);

  return (
    <div>
      <PageHeader
        section="Academic & Research"
        title="Applied computing research pillars and scholarly archive"
        description="Exploring interpretable intelligence, resilient software systems, data science, cybersecurity, and sustainable cloud computing through faculty-student collaboration."
        note="All publications, lab designations, and initiatives listed below are illustrative fictional portfolio records."
      />

      {/* Core Research Feature & Laboratory Visual */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
                Research Interests
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
                Disciplined investigation focused on clarity and real-world reliability
              </h2>
              <p className="text-base leading-relaxed text-[#253247] max-w-[62ch]">
                Departmental research encourages undergraduate and postgraduate scholars to favor reproducible experiments, transparent methodologies, and honest reporting of constraints over speculative benchmarks.
              </p>
              <p className="text-sm text-[#526075]">
                Five core areas anchor faculty reading groups, laboratory electives, and senior capstone guidance.
              </p>
            </div>

            <figure className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-[#D4DEEC] bg-[#EAF0F7]">
                <SafeImage
                  src={ASSETS.aiLab}
                  alt="Researchers collaborating inside the Computer Engineering Research Laboratory."
                  fallbackTitle="Applied Computing Laboratory"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#526075]">
                Fig. 2 — Illustrative computing research laboratory workspace.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Five Research Areas */}
      <section className="py-16 sm:py-20 bg-[#EAF0F7]/45 border-y border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {RESEARCH_AREAS.map((area, index) => (
              <article
                key={area.id}
                className="flex flex-col justify-between p-7 rounded-lg bg-white border border-[#D4DEEC] shadow-xs"
              >
                <div>
                  <span className="font-mono text-xs text-[#2457C5] tabular-nums">
                    0{index + 1}.
                  </span>
                  <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#172B4D]">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#253247]">
                    {area.lead}
                  </p>
                  <ul className="mt-5 pt-4 border-t border-[#EAF0F7] space-y-1.5 text-sm text-[#526075]">
                    {area.focusTopics.map((topic) => (
                      <li key={topic}>&middot; {topic}</li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 text-xs text-[#526075]">
                  {area.labContext}
                </p>
              </article>
            ))}

            {/* Quiet overview tile completing the 6-slot 3x2 grid gracefully */}
            <div className="flex flex-col justify-between p-7 rounded-lg bg-[#172B4D] tech-grid-dark text-white shadow-sm">
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-[#7BA3F7]">
                  Cross-Disciplinary
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                  Open Seminar Reading Circles
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#DCE4EF]">
                  Monthly faculty-student sessions examining foundational papers, peer-reviewed methodology critiques, and responsible computing case studies.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-white/15 text-xs text-[#B0BFCF]">
                Illustrative Departmental Series &middot; Academic Year 2026–27
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Illustrative Publications Archive with Interactive Domain Filter */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
                Scholarly Archive
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
                Illustrative publications
              </h2>
              <p className="mt-2 text-sm text-[#526075]">
                Representative fictional journal articles, conference papers, and monographs illustrating departmental themes.
              </p>
            </div>

            <p className="text-xs font-mono text-[#526075] tabular-nums">
              Showing {filteredPublications.length} of {PUBLICATIONS.length} records
            </p>
          </div>

          {/* Interactive Filter Controls (functional buttons) */}
          <div
            role="tablist"
            aria-label="Filter publications by research domain"
            className="mt-8 flex flex-wrap gap-2 p-1.5 bg-[#EAF0F7] border border-[#D4DEEC] rounded-lg"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeDomain === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveDomain(option)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-white text-[#2457C5] shadow-xs'
                      : 'text-[#526075] hover:text-[#172B4D]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="mt-8 divide-y divide-[#D4DEEC] border-t border-b border-[#D4DEEC] bg-white rounded-lg px-5 sm:px-8 border">
            {filteredPublications.length === 0 ? (
              <p className="py-10 text-sm text-[#526075] text-center">
                No illustrative publications match this domain filter.
              </p>
            ) : (
              filteredPublications.map((pub) => {
                const isOpen = expandedPubId === pub.id;
                return (
                  <article key={pub.id} className="py-6">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-2 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#526075]">
                          <span className="font-mono text-[#2457C5] tabular-nums">{pub.year}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{pub.domain}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{pub.kind}</span>
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-[#172B4D] leading-snug">
                          {pub.title}
                        </h3>
                        <p className="text-sm text-[#253247]">{pub.authors}</p>
                        <p className="text-xs italic text-[#526075]">{pub.venue}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedPubId(isOpen ? null : pub.id)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1.5 self-start px-3.5 py-2 text-xs font-medium rounded-md border border-[#D4DEEC] bg-[#FFFFFF] text-[#172B4D] hover:border-[#1F3861]/40 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{isOpen ? 'Hide abstract' : 'Read abstract'}</span>
                        {isOpen ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-[#D4DEEC] max-w-3xl">
                        <p className="text-sm leading-relaxed text-[#253247]">
                          {pub.abstract}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Ongoing Research Initiatives */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
              Current Focus
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
              Research initiatives
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {RESEARCH_INITIATIVES.map((item) => (
              <article
                key={item.code}
                className="pt-6 border-t border-[#172B4D]/15 space-y-3"
              >
                <div className="flex items-center gap-2 text-xs text-[#526075]">
                  <span className="font-mono text-[#2457C5] tabular-nums">{item.code}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="font-mono tabular-nums">{item.period}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#172B4D]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#1F3861] font-medium">{item.focus}</p>
                <p className="text-sm leading-relaxed text-[#526075]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
