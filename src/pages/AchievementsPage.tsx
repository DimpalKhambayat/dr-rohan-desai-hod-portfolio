import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import {
  ACHIEVEMENTS_AND_PROJECTS,
  type AchievementCategory,
  type ProjectItem,
} from '../data/portfolioData';

const ACHIEVEMENT_FILTERS: AchievementCategory[] = [
  'All',
  'Student Projects',
  'Department Achievements',
  'Awards',
  'Events & Innovation',
];

const RESEARCH_CONTRIBUTIONS = [
  {
    metric: '18',
    label: 'Illustrative Papers & Notes',
    detail: 'Across AI pedagogy, data quality, cybersecurity, and cloud orchestration',
  },
  {
    metric: '40+',
    label: 'Capstone Teams Guided',
    detail: 'Structured mentoring from literature survey to open technical demo',
  },
  {
    metric: '12',
    label: 'Annual Technical Events',
    detail: 'Seminars, peer code reviews, workshops, and project exhibitions',
  },
];

export function AchievementsPage() {
  const [filter, setFilter] = useState<AchievementCategory>('All');
  const [selectedItem, setSelectedItem] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const filteredItems =
    filter === 'All'
      ? ACHIEVEMENTS_AND_PROJECTS
      : ACHIEVEMENTS_AND_PROJECTS.filter((item) => item.category === filter);

  return (
    <div>
      <PageHeader
        section="Projects & Achievements"
        title="Student innovation, academic milestones, and awards"
        description="A curated showcase of illustrative student capstone prototypes, departmental honors, research contributions, and flagship technical events."
        note="Every project, team citation, and award below is fictional illustrative content."
      />

      {/* Research Contributions Summary Strip */}
      <section className="bg-white border-b border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D4DEEC]">
            {RESEARCH_CONTRIBUTIONS.map((item) => (
              <div key={item.label} className="py-8 md:px-8 first:pl-0">
                <p className="font-serif text-4xl font-semibold text-[#172B4D] tabular-nums">
                  {item.metric}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#1F3861]">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#526075]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Showcase Grid */}
      <section className="py-16 sm:py-24 bg-[#EAF0F7]/45">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
                Archive &amp; Highlights
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
                Selected works and recognitions
              </h2>
              <p className="mt-2 text-sm text-[#526075]">
                Select any entry to inspect detailed notes and illustrative highlights.
              </p>
            </div>

            <p className="text-xs font-mono text-[#526075] tabular-nums">
              Showing {filteredItems.length} of {ACHIEVEMENTS_AND_PROJECTS.length} entries
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects and achievements"
            className="mt-8 flex flex-wrap gap-2 p-1.5 bg-[#EAF0F7] border border-[#D4DEEC] rounded-lg"
          >
            {ACHIEVEMENT_FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#2457C5] shadow-xs'
                      : 'text-[#526075] hover:text-[#172B4D]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group text-left flex flex-col justify-between rounded-lg overflow-hidden bg-white border border-[#D4DEEC] shadow-xs hover:shadow-md hover:border-[#2457C5]/45 transition-all"
              >
                <div>
                  {item.image && (
                    <div className="overflow-hidden bg-[#EAF0F7] border-b border-[#D4DEEC]">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        fallbackTitle={item.title}
                        className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#526075]">
                      <span className="font-mono text-[#2457C5] tabular-nums">{item.year}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{item.category}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#172B4D] group-hover:text-[#1F3861] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs text-[#526075]">{item.domain}</p>

                    <p className="mt-3 text-sm leading-relaxed text-[#253247]">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 border-t border-[#D4DEEC] flex items-center justify-between text-xs font-medium text-[#172B4D] group-hover:text-[#2457C5] transition-colors">
                  <span>View details</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal / Lightbox */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172B4D]/70 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-white border border-[#D4DEEC] shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            {selectedItem.image && (
              <div className="overflow-hidden bg-[#EAF0F7] border-b border-[#D4DEEC]">
                <SafeImage
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fallbackTitle={selectedItem.title}
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#526075]">
                    <span className="font-mono text-[#2457C5] tabular-nums">
                      {selectedItem.year}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{selectedItem.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{selectedItem.domain}</span>
                  </div>
                  <h3
                    id="achievement-modal-title"
                    className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#172B4D]"
                  >
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#526075]">{selectedItem.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close details dialog"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#526075] hover:bg-[#EAF0F7] hover:text-[#172B4D] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-5 text-sm font-medium text-[#1F3861]">
                {selectedItem.team}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#253247]">
                {selectedItem.details}
              </p>

              <div className="mt-6 pt-5 border-t border-[#D4DEEC]">
                <h4 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#526075]">
                  Key Notes
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#253247]">
                  {selectedItem.highlights.map((note) => (
                    <li key={note}>&middot; {note}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#D4DEEC] flex items-center justify-between gap-4">
                <p className="text-xs text-[#526075]">
                  Illustrative fictional portfolio entry.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-5 py-2 text-sm font-medium rounded-md bg-[#2457C5] text-white hover:bg-[#1B449E] shadow-sm transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
