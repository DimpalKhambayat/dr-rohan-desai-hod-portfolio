import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Research', to: '/research' },
  { label: 'Activities', to: '/activities' },
  { label: 'Achievements', to: '/achievements' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#D4DEEC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          className="font-serif text-xl font-semibold tracking-tight text-[#172B4D] hover:text-[#1F3861] transition-colors whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </Link>

        {/* Zone 2: 5 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#2457C5] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:bg-[#2457C5]'
                    : 'text-[#526075] hover:text-[#2457C5]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              pathname === '/contact'
                ? 'bg-[#1B449E] text-white'
                : 'bg-[#2457C5] text-white hover:bg-[#1B449E] shadow-sm'
            }`}
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#172B4D] hover:bg-[#EAF0F7] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#FFFFFF] border-t border-[#D4DEEC] shadow-sm"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-3 text-base font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#EAF0F7] text-[#172B4D]'
                      : 'text-[#253247] hover:bg-[#EAF0F7]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-[#D4DEEC]">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center px-5 py-3 text-base font-medium rounded-md bg-[#2457C5] text-white hover:bg-[#1B449E] shadow-sm transition-colors"
              >
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
