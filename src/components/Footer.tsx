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
    <footer className="bg-[#172B4D] tech-grid-dark text-[#FFFFFF] border-t border-[#1F3861]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Academic Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-block font-sans text-xl font-bold tracking-tight text-white hover:text-[#7BA3F7] transition-colors"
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
            <h2 className="font-mono text-xs font-medium tracking-wider uppercase text-[#B0BFCF]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#EEF3F9] hover:text-[#7BA3F7] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Official Credit */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-mono text-xs font-medium tracking-wider uppercase text-[#B0BFCF]">
              Portal Credit
            </h2>
            <div className="text-sm text-[#EEF3F9]">
              <a
                href={FOOTER_LINKS.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#7BA3F7] hover:text-white underline decoration-[#7BA3F7]/40 hover:decoration-white underline-offset-4 transition-colors"
              >
                <span>{FOOTER_LINKS.creditText}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs leading-relaxed text-[#B0BFCF]">
              Official academic demonstration portfolio created strictly for educational submission.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B0BFCF]">
          <p>
            &copy; {year} {PROFILE.name} &middot; {PROFILE.institution}. Illustrative fictional academic portfolio.
          </p>
          <a
            href={FOOTER_LINKS.creditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#DCE4EF] hover:text-[#7BA3F7] transition-colors whitespace-nowrap shrink-0"
          >
            {FOOTER_LINKS.creditText}
          </a>
        </div>
      </div>
    </footer>
  );
}
