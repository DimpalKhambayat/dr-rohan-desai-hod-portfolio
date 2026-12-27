import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FOOTER_LINKS, PROFILE } from '../data/portfolioData';

const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Dr. Desai', to: '/about' },
  { label: 'Academic & Research', to: '/research' },
  { label: 'Department Activities', to: '/activities' },
  { label: 'Projects & Achievements', to: '/achievements' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#172B4D] text-[#FFFFFF] border-t border-[#1F3861]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Academic Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-block font-serif text-2xl font-semibold tracking-tight text-white hover:text-[#2457C5] transition-colors"
            >
              {PROFILE.name}
            </Link>
            <p className="text-sm leading-relaxed text-[#DCE4EF] max-w-sm">
              {PROFILE.designation}
              <br />
              {PROFILE.institution}
            </p>
            <p className="text-xs leading-relaxed text-[#B0BFCF] max-w-md pt-1">
              All qualifications, career records, publications, awards, and student projects on this site are illustrative fictional academic portfolio content.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#B0BFCF]">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#EEF3F9] hover:text-[#2457C5] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Attribution & Incubation Centre */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#B0BFCF]">
              Attribution
            </h2>
            <div className="space-y-4 text-sm text-[#EEF3F9]">
              <div>
                <p className="text-xs text-[#B0BFCF]">Developed by</p>
                <p className="font-medium text-white mt-0.5">{FOOTER_LINKS.developerName}</p>
              </div>

              <div>
                <p className="text-xs text-[#B0BFCF]">Personal Portfolio</p>
                <a
                  href={FOOTER_LINKS.developerPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-start gap-1 text-[#7BA3F7] hover:text-white transition-colors break-all"
                >
                  <span>{FOOTER_LINKS.developerPortfolio}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 mt-1 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div>
                <p className="text-xs text-[#B0BFCF]">Incubation Centre</p>
                <p className="font-medium text-white mt-0.5">{FOOTER_LINKS.incubationName}</p>
                <a
                  href={FOOTER_LINKS.incubationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-start gap-1 text-[#7BA3F7] hover:text-white transition-colors break-all"
                >
                  <span>{FOOTER_LINKS.incubationUrl}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 mt-1 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B0BFCF]">
          <p>
            &copy; {year} {PROFILE.name} &middot; {PROFILE.institution}. Fictional academic portfolio created for an educational incubation assignment.
          </p>
        </div>
      </div>
    </footer>
  );
}
