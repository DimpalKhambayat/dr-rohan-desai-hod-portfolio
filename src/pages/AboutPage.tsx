import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import {
  ASSETS,
  CAREER_TIMELINE,
  LEADERSHIP_PILLARS,
  PROFILE,
  QUALIFICATIONS,
  TEACHING_PHILOSOPHY,
} from '../data/portfolioData';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        section="About Dr. Desai"
        title="Academic biography, credentials, and leadership philosophy"
        description="Fourteen-plus illustrative years combining foundational computer engineering instruction, applied systems research, and collaborative university department administration."
        note="Illustrative fictional profile — all degrees, appointments, and affiliations are representative."
      />

      {/* Biography & Portrait */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-lg border border-[#D4DEEC] bg-[#EAF0F7]">
                <SafeImage
                  src={ASSETS.portrait}
                  alt="Official office portrait of Dr. Rohan Desai, Head of Department of Computer Engineering, seated on an executive office chair wearing a navy blazer and light-blue formal shirt."
                  fallbackTitle="Dr. Rohan Desai"
                  className="w-full aspect-[1312/1199] object-cover object-top"
                />
              </div>
              <div className="mt-4 pt-4 border-t border-[#D4DEEC] space-y-1 text-sm">
                <p className="font-serif text-lg font-semibold text-[#172B4D]">{PROFILE.name}</p>
                <p className="text-[#253247]">{PROFILE.designation}</p>
                <p className="text-[#526075]">{PROFILE.institution}</p>
                <p className="text-xs text-[#526075] pt-1">{PROFILE.location}</p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
                Professional Biography
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
                Bridging theoretical rigor with practical engineering mentorship
              </h2>
              <div className="space-y-5 text-base leading-[1.78] text-[#253247] max-w-[68ch]">
                <p>
                  Dr. Rohan Desai serves as Head of the Department of Computer Engineering at Asterion Institute of Technology. Over an illustrative career spanning more than fourteen years in higher education, he has focused on cultivating disciplined software engineers who understand the mathematical foundations behind modern computing tools.
                </p>
                <p>
                  His academic specialization encompasses Computer Engineering, Artificial Intelligence, Software Development, Data Science, and Emerging Technologies. Before assuming departmental leadership, he coordinated postgraduate research seminars and guided multidisciplinary undergraduate capstone teams spanning distributed cloud telemetry, civic data visualization, and secure web systems.
                </p>
                <p>
                  In his administrative role, Dr. Desai champions transparent outcome-based assessment, peer-supported faculty growth, and balanced dialogues with practicing industry engineers so students graduate prepared to adapt across decades of technological change.
                </p>
              </div>

              <div className="pt-4">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#526075]">
                  Core Specializations
                </p>
                <p className="mt-2 text-sm text-[#172B4D] leading-relaxed">
                  {PROFILE.specializations.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Qualifications Ledger */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
              Education
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
              Academic qualifications
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#D4DEEC] border-t border-b border-[#D4DEEC]">
            {QUALIFICATIONS.map((item) => (
              <div
                key={item.degree}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-2">
                  <span className="font-mono text-sm font-medium text-[#2457C5] tabular-nums">
                    {item.year}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-xl font-semibold text-[#172B4D]">
                    {item.degree} in {item.field}
                  </h3>
                  <p className="mt-1 text-sm text-[#526075]">{item.institution}</p>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm leading-relaxed text-[#253247]">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Journey & Timeline */}
      <section className="py-16 sm:py-24 bg-[#EAF0F7]/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
              Career Journey
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
              Teaching and leadership timeline
            </h2>
          </div>

          <ol className="mt-12 space-y-6">
            {CAREER_TIMELINE.map((entry, idx) => (
              <li
                key={entry.period}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 p-6 sm:p-8 rounded-lg bg-white border border-[#D4DEEC] shadow-xs"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-xs text-[#2457C5] tabular-nums">
                    0{idx + 1}. &middot; {entry.period}
                  </p>
                  <p className="mt-2 text-xs text-[#526075]">{entry.organization}</p>
                </div>
                <div className="md:col-span-9 space-y-3">
                  <h3 className="font-serif text-2xl font-semibold text-[#172B4D]">
                    {entry.role}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#253247]">
                    {entry.summary}
                  </p>
                  <ul className="pt-2 space-y-1.5 text-sm text-[#526075] list-disc list-inside">
                    {entry.highlights.map((hl) => (
                      <li key={hl}>{hl}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Teaching Philosophy & Leadership Approach */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
                Pedagogy
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
                Teaching philosophy
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              {TEACHING_PHILOSOPHY.map((item) => (
                <article
                  key={item.index}
                  className="pt-6 border-t border-[#172B4D]/15 space-y-3"
                >
                  <span className="font-mono text-xs text-[#2457C5] tabular-nums">
                    {item.index}.
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#172B4D]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#526075]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="pt-16 border-t border-[#D4DEEC]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
                Stewardship
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
                Departmental leadership approach
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              {LEADERSHIP_PILLARS.map((item) => (
                <article
                  key={item.index}
                  className="pt-6 border-t border-[#2457C5]/60 space-y-3"
                >
                  <span className="font-mono text-xs text-[#2457C5] tabular-nums">
                    {item.index}.
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#172B4D]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#526075]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                to="/research"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md bg-[#2457C5] text-white hover:bg-[#1B449E] shadow-sm transition-colors"
              >
                <span>Explore Academic &amp; Research</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center px-5 py-2.5 text-sm font-medium rounded-md border border-[#D4DEEC] bg-[#FFFFFF] text-[#172B4D] hover:border-[#1F3861]/40 transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
