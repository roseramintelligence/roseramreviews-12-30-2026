import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppView = 'reviews' | 'scams' | 'article' | 'how-we-check';

interface TopNavProps {
  activeView: AppView;
  onNavigate: (view: Exclude<AppView, 'article'>) => void;
  onOpenCompiler: () => void;
}

export function TopNav({ activeView, onNavigate, onOpenCompiler }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: Exclude<AppView, 'article'>; label: string }[] = [
    { id: 'reviews', label: 'All Reviews' },
    { id: 'scams', label: 'Scam Checks' },
    { id: 'how-we-check', label: 'How We Check' },
  ];

  const handleLinkClick = (id: Exclude<AppView, 'article'>) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#09090B] text-white border-b border-[#27272A]">
      {/* Thin Red & Black Caution Hazard Top Edge */}
      <div aria-hidden="true" className="h-1 w-full caution-stripe" />

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Bold Red & White Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('reviews')}
          className="font-editorial text-xl font-bold tracking-tight text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
        >
          <span className="text-[#EF4444]">SCAM</span> Review
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D4D4D8]"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[21px] h-[3px] bg-[#DC2626]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Bold Emergency Red Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCompiler}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Add a Review
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white hover:bg-[#27272A] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#27272A] bg-[#09090B] px-6 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className={`block w-full text-left py-2.5 text-sm font-medium border-b border-[#27272A] last:border-b-0 ${
                activeView === item.id ? 'text-[#EF4444] font-semibold' : 'text-[#E4E4E7]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCompiler();
            }}
            className="mt-3 w-full py-2.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] text-center"
          >
            Add a Review
          </button>
        </div>
      )}
    </header>
  );
}
