import { useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';

export type AppScreen = 'home' | 'exam' | 'report' | 'history';

interface NavbarProps {
  currentScreen: AppScreen;
  savedCount: number;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateHistory: () => void;
  onStartQuickTest: () => void;
}

export function Navbar({
  currentScreen,
  savedCount,
  onNavigateHome,
  onNavigateHistory,
  onStartQuickTest,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(() => onNavigateHome())}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left font-bold tracking-tight text-slate-900 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-indigo-600 text-white shadow-xs">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-base sm:text-lg">ନବମ ଭୂଗୋଳ</span>
        </button>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
        >
          <button
            type="button"
            onClick={() => onNavigateHome('chapters-section')}
            className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              currentScreen === 'home' ? 'text-slate-900 underline decoration-sky-500 decoration-2 underline-offset-8' : ''
            }`}
          >
            ଅଧ୍ୟାୟ ପରୀକ୍ଷା
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('model-sets-section')}
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            ମଡେଲ୍ ସେଟ୍
          </button>
          <button
            type="button"
            onClick={onNavigateHistory}
            className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              currentScreen === 'history'
                ? 'text-sky-700 underline decoration-sky-600 decoration-2 underline-offset-8'
                : ''
            }`}
          >
            ମୋ ଫଳାଫଳ{savedCount > 0 ? ` (${savedCount})` : ''}
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('teacher-section')}
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            ଶିକ୍ଷକ ପରିଚୟ
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA (and mobile menu toggle on small screens) */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleLinkClick(onStartQuickTest)}
            className="hidden shrink-0 whitespace-nowrap rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:inline-flex"
          >
            ପରୀକ୍ଷା ଆରମ୍ଭ
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateHome('chapters-section'))}
              className="min-h-11 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-800 hover:bg-sky-50 hover:text-sky-700"
            >
              ଅଧ୍ୟାୟ ପରୀକ୍ଷା (Chapters)
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateHome('model-sets-section'))}
              className="min-h-11 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-800 hover:bg-sky-50 hover:text-sky-700"
            >
              ମଡେଲ୍ ସେଟ୍ (Model Sets)
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onNavigateHistory)}
              className="min-h-11 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-800 hover:bg-sky-50 hover:text-sky-700"
            >
              ମୋ ଫଳାଫଳ (Saved Scores{savedCount > 0 ? ` · ${savedCount}` : ''})
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateHome('teacher-section'))}
              className="min-h-11 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-800 hover:bg-sky-50 hover:text-sky-700"
            >
              ଶିକ୍ଷକ ପରିଚୟ (Roshan Barik)
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onStartQuickTest)}
              className="mt-2 min-h-11 rounded-xl bg-sky-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-sky-700"
            >
              ପରୀକ୍ଷା ଆରମ୍ଭ (Start Test)
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
