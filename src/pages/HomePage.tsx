import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Cpu, Layers, ShieldCheck, Cloud } from 'lucide-react';
import { ASSETS, HERO_STATS, PROFILE, RESEARCH_AREAS } from '../data/portfolioData';
import { SafeImage } from '../components/SafeImage';

const RESEARCH_ICONS = {
  ai: Cpu,
  'data-science': Layers,
  cybersecurity: ShieldCheck,
  'software-engineering': BookOpen,
  'cloud-computing': Cloud,
} as const;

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
      {/* Distinctive Modern Academic Technology Hero (Light Architecture Grid + Cobalt Blue) */}
      <section className="bg-[#FFFFFF] tech-grid-light border-b border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Structured Department Leadership Identity */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="font-mono text-xs font-medium tracking-wider uppercase text-[#2457C5]">
                {PROFILE.institution}
              </p>

              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[#172B4D] leading-[1.08]">
                {PROFILE.name}
              </h1>

              <p className="mt-3 text-lg sm:text-xl font-semibold text-[#2457C5] leading-snug">
                {PROFILE.designation}
              </p>

              <p className="mt-5 text-base sm:text-[1.0625rem] leading-relaxed text-[#253247] max-w-xl">
                {PROFILE.intro}
              </p>

              <div className="mt-6 pt-5 border-t border-[#D4DEEC] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#526075]">
                {PROFILE.specializations.map((spec, idx) => (
                  <span key={spec} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true" className="text-[#C2D0E3]">/</span>}
                    <span>{spec}</span>
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#2457C5] text-white hover:bg-[#1B449E] shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-md border border-[#C2D0E3] bg-white text-[#172B4D] hover:border-[#2457C5] hover:text-[#2457C5] transition-colors whitespace-nowrap shrink-0"
                >
                  Contact
                </Link>
              </div>

              <p className="mt-7 text-xs text-[#526075]">
                Illustrative fictional academic portfolio created for educational demonstration.
              </p>
            </div>

            {/* Right Column: Official Seated Office Portrait inside Structured Spec Frame */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#EAF0F7] p-3 border border-[#D4DEEC] shadow-sm">
                <div className="overflow-hidden rounded-lg bg-white border border-[#D4DEEC]">
                  <SafeImage
                    src={ASSETS.portrait}
                    alt="Official office portrait of Dr. Rohan Desai, Head of Department of Computer Engineering, seated on an executive office chair wearing a navy blazer and light-blue formal shirt."
                    fallbackTitle="Dr. Rohan Desai"
                    loading="eager"
                    className="w-full aspect-[1312/1199] object-cover object-top"
                  />
                </div>
                <div className="mt-3 px-2 pb-1 flex items-center justify-between gap-4 text-xs">
                  <span className="font-semibold text-[#172B4D]">Computer Engineering</span>
                  <span className="font-mono text-[#2457C5] tabular-nums">Block C &middot; Room 304</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Technical Metrics Bar (Deep Slate accent contrast band) */}
      <section aria-label="Illustrative profile highlights" className="bg-[#172B4D] tech-grid-dark text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="py-8 px-4 sm:px-6 first:pl-0">
                <p className="font-mono text-3xl sm:text-4xl font-semibold text-[#7BA3F7] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#B0BFCF]">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="pb-5 text-xs text-[#B0BFCF]">
            All figures above are illustrative fictional metrics.
          </p>
        </div>
      </section>

      {/* Distinctive Structured Research Pillars Grid */}
      <section className="py-16 sm:py-20 bg-[#EAF0F7]/55 border-b border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider uppercase text-[#2457C5]">
                Department Focus Matrix
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#172B4D]">
                Core computing &amp; research domains
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457C5] hover:text-[#1B449E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Full research archive</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {RESEARCH_AREAS.map((area, idx) => {
              const Icon = RESEARCH_ICONS[area.id as keyof typeof RESEARCH_ICONS] ?? Cpu;
              return (
                <Link
                  key={area.id}
                  to="/research"
                  className="group flex flex-col justify-between p-5 rounded-lg bg-white border border-[#D4DEEC] shadow-xs hover:border-[#2457C5]/50 hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#2457C5] tabular-nums">
                        0{idx + 1}
                      </span>
                      <Icon className="w-4 h-4 text-[#526075] group-hover:text-[#2457C5] transition-colors" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#172B4D] group-hover:text-[#2457C5] transition-colors">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#526075]">
                      {area.focusTopics[0]}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#EAF0F7] text-[11px] font-medium text-[#253247]">
                    {area.focusTopics[1]}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOD Leadership Message & Department Atrium */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
              <figure>
                <div className="overflow-hidden rounded-lg border border-[#D4DEEC] bg-[#EAF0F7] shadow-xs">
                  <SafeImage
                    src={ASSETS.campusHall}
                    alt="Interior atrium of Asterion Institute of Technology computer engineering wing with daylight and tiered wooden study stairs."
                    fallbackTitle="Asterion Institute of Technology"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#526075]">
                  Fig. 01 &middot; Illustrative view of the Computer Engineering Atrium, Block C.
                </figcaption>
              </figure>

              <div className="p-6 rounded-lg bg-[#EAF0F7]/70 border border-[#D4DEEC]">
                <p className="text-sm font-medium leading-relaxed text-[#172B4D]">
                  &ldquo;Clarity of thought precedes elegance of code. We teach students to question assumptions long before they optimize implementations.&rdquo;
                </p>
                <p className="mt-3 text-xs text-[#526075]">
                  Department Leadership Note &middot; Illustrative Academic Profile
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <p className="font-mono text-xs font-medium tracking-wider uppercase text-[#2457C5]">
                From the HOD Desk
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#172B4D] leading-tight">
                Preparing thoughtful engineers for a rapidly shifting computing landscape
              </h2>

              <div className="mt-6 space-y-4 text-base leading-[1.75] text-[#253247] max-w-[65ch]">
                <p>
                  Welcome to the Department of Computer Engineering at Asterion Institute of Technology. Strong engineering education rests on two quiet commitments: mastering timeless computational fundamentals and applying them responsibly to human problems.
                </p>
                <p>
                  Whether you are a prospective student discovering software systems for the first time, a researcher exploring interpretable artificial intelligence, or an industry colleague partnering on curriculum dialogues, our faculty strive to maintain an open, rigorous, and collaborative scholarly community.
                </p>
                <p>
                  Across core coursework, student-led coding initiatives, and mentored capstone research, we measure our success not by fleeting trends, but by the clarity, ethical judgment, and technical confidence our graduates carry into their professions.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D4DEEC] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-base font-bold text-[#172B4D]">
                    {PROFILE.name}
                  </p>
                  <p className="text-sm text-[#526075] mt-0.5">
                    {PROFILE.designation} &middot; {PROFILE.institution}
                  </p>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457C5] hover:text-[#1B449E] transition-colors"
                >
                  <span>Read biography</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Navigation Grid */}
      <section className="py-16 sm:py-20 bg-[#EAF0F7]/55 border-t border-[#D4DEEC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider uppercase text-[#2457C5]">
              Department Portal
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#172B4D]">
              Scholarship, pedagogy, and departmental stewardship
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPLORE_SECTIONS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between p-7 rounded-lg bg-white border border-[#D4DEEC] shadow-xs hover:shadow-md hover:border-[#2457C5]/45 transition-all"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#2457C5] tabular-nums">
                    {item.index}.
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#172B4D] group-hover:text-[#2457C5] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#526075]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#EAF0F7] flex items-center justify-between text-sm font-semibold text-[#172B4D] group-hover:text-[#2457C5] transition-colors">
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
