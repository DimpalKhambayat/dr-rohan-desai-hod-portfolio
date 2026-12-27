import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import {
  ASSETS,
  DEPARTMENT_ACTIVITIES,
  type ActivityCategory,
} from '../data/portfolioData';

const ACTIVITY_FILTERS: ActivityCategory[] = [
  'All',
  'Mentoring & Guidance',
  'Workshops & Lectures',
  'Competitions & Industry',
  'Faculty Development',
];

export function ActivitiesPage() {
  const [filter, setFilter] = useState<ActivityCategory>('All');

  const visibleActivities =
    filter === 'All'
      ? DEPARTMENT_ACTIVITIES
      : DEPARTMENT_ACTIVITIES.filter((item) => item.category === filter);

  return (
    <div>
      <PageHeader
        section="Department Activities"
        title="Cultivating mentorship, technical fluency, and academic community"
        description="Structured programs spanning student mentoring circles, hands-on coding workshops, guest lectures, industry interaction, faculty development, and project supervision."
        note="Representative departmental programming illustrating leadership responsibilities in a fictional engineering department."
      />

      {/* Editorial Photography Feature Row */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <figure>
              <div className="overflow-hidden rounded-lg border border-[#D4DEEC] bg-[#EAF0F7]">
                <SafeImage
                  src={ASSETS.workshop}
                  alt="Technical workshop and coding seminar inside a university auditorium."
                  fallbackTitle="Technical Workshops & Guest Lectures"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs font-serif italic text-[#526075]">
                Fig. 3 — Hands-on technical workshop and faculty-led coding clinic (illustrative).
              </figcaption>
            </figure>

            <figure>
              <div className="overflow-hidden rounded-lg border border-[#D4DEEC] bg-[#EAF0F7]">
                <SafeImage
                  src={ASSETS.showcase}
                  alt="Engineering students demonstrating software and hardware prototypes at a project showcase."
                  fallbackTitle="Student Project Guidance & Exhibitions"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs font-serif italic text-[#526075]">
                Fig. 4 — Open-floor capstone review and peer feedback showcase (illustrative).
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Filterable Activity Directory */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
                Annual Calendar &amp; Initiatives
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
                Seven pillars of departmental life
              </h2>
            </div>

            <p className="text-xs font-mono text-[#526075] tabular-nums">
              {visibleActivities.length} of {DEPARTMENT_ACTIVITIES.length} initiatives
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter department activities"
            className="mt-8 flex flex-wrap gap-2 p-1.5 bg-[#EAF0F7] border border-[#D4DEEC] rounded-lg"
          >
            {ACTIVITY_FILTERS.map((option) => {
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

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleActivities.map((activity, idx) => (
              <article
                key={activity.id}
                className="flex flex-col justify-between p-7 sm:p-8 rounded-lg bg-[#EAF0F7]/55 border border-[#D4DEEC] shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#526075]">
                    <span className="font-mono text-[#2457C5] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{activity.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{activity.cadence}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#172B4D]">
                    {activity.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#253247]">
                    {activity.summary}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-[#D4DEEC] space-y-2 text-sm text-[#526075]">
                    {activity.outcomes.map((outcome) => (
                      <li key={outcome} className="leading-relaxed">
                        &middot; {outcome}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 text-xs font-medium text-[#1F3861]">
                  Participants: {activity.audience}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
