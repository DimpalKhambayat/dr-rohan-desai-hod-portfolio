import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS, HERO_STATS, PROFILE } from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';

const EXPLORE_SECTIONS = [
  {
    index: '01',
    title: 'Academic & Research',
    description:
      'Five departmental inquiry pillars across Artificial Intelligence, Data Science, Cybersecurity, Software Engineering, and Cloud Computing, alongside illustrative publications.',
    to: '/research',
    action: 'View research areas',
  },
  {
    index: '02',
    title: 'Department Activities',
    description:
      'Structured mentoring circles, hands-on technical workshops, coding competitions, guest lectures, industry dialogues, and faculty development retreats.',
    to: '/activities',
    action: 'Explore activities',
  },
  {
    index: '03',
    title: 'Projects & Achievements',
    description:
      'Illustrative student capstone prototypes, departmental milestones, academic honors, and flagship annual engineering events.',
    to: '/achievements',
    action: 'Browse achievements',
  },
];

export function HomePage() {
  return (
    <div>
      {/* Hero Split Section */}
      <section className="bg-[#172B4D] tech-grid-dark text-[#FFFFFF] border-b border-[#1F3861]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Academic Leadership Identity */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="font-sans text-xs font-medium tracking-widest uppercase text-[#7BA3F7]">
                {PROFILE.institution}
              </p>

              <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-white leading-[1.1]">
                {PROFILE.name}
              </h1>

              <p className="mt-4 font-serif text-xl sm:text-2xl text-[#EEF3F9] leading-snug">
                {PROFILE.designation}
              </p>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#DCE4EF] max-w-xl">
                {PROFILE.intro}
              </p>

              <p className="mt-5 text-sm text-[#B0BFCF]">
                {PROFILE.specializations.slice(0, 4).join(' · ')}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#2457C5] text-white hover:bg-[#1B449E] shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-md border border-white/25 text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  Contact
                </Link>
              </div>

              <p className="mt-8 text-xs text-[#B0BFCF]">
                Illustrative fictional academic portfolio created for educational demonstration.
              </p>
            </div>

            {/* Right Column: Official Portrait */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full overflow-hidden rounded-lg bg-[#1F3861] border border-white/10 shadow-sm">
                <SafeImage
                  src={ASSETS.portrait}
                  alt="Official office portrait of Dr. Rohan Desai, Head of Department of Computer Engineering, seated on an executive office chair wearing a navy blazer and light-blue formal shirt."
                  fallbackTitle="Dr. Rohan Desai"
                  loading="eager"
                  className="w-full aspect-[1312/1199] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Key Statistics Strip (below hero split) */}
      <section aria-label="Illustrative profile highlights" className="bg-white border-b border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#D4DEEC]">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="py-8 sm:py-10 px-4 sm:px-6 first:pl-0">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#1F3861]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#526075]">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="pb-5 text-xs text-[#526075]">
            All figures above are illustrative fictional metrics.
          </p>
        </div>
      </section>

      {/* HOD Welcome Message */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
                Welcome Message
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D] leading-tight">
                Preparing thoughtful engineers for a rapidly shifting computing landscape
              </h2>

              <div className="mt-7 space-y-5 text-base leading-[1.78] text-[#253247] max-w-[65ch]">
                <p className="editorial-dropcap">
                  Welcome to the Department of Computer Engineering at Asterion Institute of Technology. Strong engineering education rests on two quiet commitments: mastering timeless computational fundamentals and applying them responsibly to human problems.
                </p>
                <p>
                  Whether you are a prospective student discovering software systems for the first time, a researcher exploring interpretable artificial intelligence, or an industry colleague partnering on curriculum dialogues, our faculty strive to maintain an open, rigorous, and collaborative scholarly community.
                </p>
                <p>
                  Across core coursework, student-led coding initiatives, and mentored capstone research, we measure our success not by fleeting trends, but by the clarity, ethical judgment, and technical confidence our graduates carry into their professions.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D4DEEC]">
                <p className="font-serif text-lg font-semibold text-[#172B4D]">
                  {PROFILE.name}
                </p>
                <p className="text-sm text-[#526075] mt-0.5">
                  {PROFILE.designation} &middot; {PROFILE.institution}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <figure>
                <div className="overflow-hidden rounded-lg border border-[#D4DEEC] bg-[#EAF0F7]">
                  <SafeImage
                    src={ASSETS.campusHall}
                    alt="Interior atrium of Asterion Institute of Technology computer engineering wing with daylight and tiered wooden study stairs."
                    fallbackTitle="Asterion Institute of Technology"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs font-serif italic text-[#526075]">
                  Fig. 1 — Illustrative view of the Computer Engineering Atrium, Block C.
                </figcaption>
              </figure>

              <blockquote className="py-6 border-y border-[#D4DEEC]">
                <p className="font-serif italic text-xl leading-relaxed text-[#172B4D]">
                  “Clarity of thought precedes elegance of code. We teach students to question assumptions long before they optimize implementations.”
                </p>
                <footer className="mt-3 text-xs font-sans text-[#526075]">
                  Department Leadership Note &middot; Illustrative Academic Profile
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Navigation Overview */}
      <section className="py-16 sm:py-20 bg-[#EAF0F7]/55 border-t border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2457C5]">
              Inside This Portfolio
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#172B4D]">
              Scholarship, pedagogy, and departmental stewardship
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {EXPLORE_SECTIONS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between p-7 rounded-lg bg-white border border-[#D4DEEC] shadow-xs hover:shadow-md hover:border-[#2457C5]/45 transition-all"
              >
                <div>
                  <span className="font-mono text-xs text-[#2457C5] tabular-nums">
                    {item.index}.
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#172B4D] group-hover:text-[#2457C5] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#526075]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#EAF0F7] flex items-center justify-between text-sm font-medium text-[#172B4D] group-hover:text-[#2457C5] transition-colors">
                  <span>{item.action}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
