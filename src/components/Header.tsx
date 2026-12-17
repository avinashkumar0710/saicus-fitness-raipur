import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {SaicusLogo} from './SaicusLogo';

export type PageId =
  | 'home'
  | 'programs'
  | 'plans'
  | 'trainers'
  | 'progress'
  | 'challenges'
  | 'timings'
  | 'reviews'
  | 'gallery'
  | 'bmi'
  | 'faq'
  | 'location';

export const ALL_PAGES: {id: PageId; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'programs', label: 'Programs'},
  {id: 'plans', label: 'Plans'},
  {id: 'trainers', label: 'Trainers'},
  {id: 'progress', label: 'Progress'},
  {id: 'challenges', label: 'Challenges'},
  {id: 'timings', label: 'Timings'},
  {id: 'reviews', label: 'Reviews'},
  {id: 'gallery', label: 'Gallery'},
  {id: 'bmi', label: 'BMI'},
  {id: 'faq', label: 'FAQ'},
  {id: 'location', label: 'Location'},
];

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({activePage, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-red-600"
      />
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-150 cursor-pointer flex items-center"
        >
          <SaicusLogo />
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-2 text-[13px] font-medium text-zinc-600 overflow-x-auto py-1"
        >
          {ALL_PAGES.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-md transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                    : 'hover:text-zinc-950 hover:bg-zinc-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('location')}
            aria-current={activePage === 'location' ? 'page' : undefined}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white bg-red-600 hover:bg-red-700 rounded-md shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Trial
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-100 text-zinc-900 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-50 border-t border-zinc-200 px-4 py-4 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {ALL_PAGES.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-2.5 px-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                      : 'bg-white text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
