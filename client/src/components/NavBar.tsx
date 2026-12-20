import React, { useEffect, useState } from 'react';
import { Command, FileText, Menu, Pause, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NAV_ITEMS, PROFILE } from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface NavBarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCommandPalette: () => void;
  onOpenPauseMenu: () => void;
  onOpenResume: () => void;
}

const SCROLL_SHADOW_THRESHOLD_PX = 24;

const NavBar: React.FC<NavBarProps> = ({
  activeSection,
  onNavigate,
  onOpenCommandPalette,
  onOpenPauseMenu,
  onOpenResume,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > SCROLL_SHADOW_THRESHOLD_PX);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    playGtaSound('click');
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-vice-asphalt/92 backdrop-blur-md border-b-2 border-vice-pink/60'
          : 'bg-vice-asphalt/70 backdrop-blur-sm border-b border-white/15'
      }`}
    >
      <nav className="section-shell h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="inline-flex items-center gap-2.5 group focus:outline-none shrink-0"
        >
          <span className="h-9 w-9 bg-black border-2 border-vice-pink flex items-center justify-center font-display text-xl text-vice-gold gta-text-outline-sm group-hover:border-vice-gold transition-colors">
            M
          </span>
          <span className="font-display text-xl uppercase tracking-wider text-white gta-text-outline-sm">
            {PROFILE.shortName}
            <span className="text-vice-pink">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onMouseEnter={() => playGtaSound('hover')}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`px-3 py-1.5 font-subtitle text-lg uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-black bg-vice-gold border border-black'
                    : 'text-white/80 hover:text-vice-gold'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              playGtaSound('click');
              onOpenPauseMenu();
            }}
            className="h-8 px-2.5 rounded-none border-white/25 bg-black/70 text-[11px] font-mono uppercase text-white hover:border-vice-pink hover:text-vice-pink gap-1.5"
            aria-label="Open pause menu"
          >
            <Pause className="h-3.5 w-3.5" />
            <span>ESC</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              playGtaSound('click');
              onOpenCommandPalette();
            }}
            className="h-8 px-2.5 rounded-none border-white/25 bg-black/70 text-[11px] font-mono uppercase text-white hover:border-vice-cyan hover:text-vice-cyan gap-1"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={() => {
              playGtaSound('click');
              onOpenResume();
            }}
            className="h-8 px-3 rounded-none border border-black bg-vice-pink text-white hover:bg-vice-orange text-xs font-mono font-bold uppercase"
          >
            <FileText className="h-3.5 w-3.5 mr-1.5" />
            Resume
          </Button>
        </div>

        {/* Tablet / Mobile Controls (visible below lg so 768-1023px tablets keep navigation links) */}
        <div className="flex lg:hidden items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => {
              playGtaSound('click');
              onOpenPauseMenu();
            }}
            className="h-9 w-9 text-vice-gold"
            aria-label="Open pause menu"
          >
            <Pause className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => {
              playGtaSound('click');
              onOpenCommandPalette();
            }}
            className="h-9 w-9 text-vice-cyan"
            aria-label="Open quick command menu"
          >
            <Command className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="h-9 w-9 text-white"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b-2 border-vice-pink bg-vice-asphalt/98 backdrop-blur-md px-4 py-4 space-y-1.5 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`block px-3 py-2 font-subtitle text-xl uppercase tracking-wider ${
                  isActive
                    ? 'bg-vice-gold text-black font-bold'
                    : 'text-white/85 hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 mt-2 border-t border-white/15">
            <Button
              type="button"
              size="sm"
              className="w-full rounded-none bg-vice-pink border border-black font-mono uppercase text-xs font-bold"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
            >
              <FileText className="h-4 w-4 mr-2" />
              Preview &amp; Download Resume
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
