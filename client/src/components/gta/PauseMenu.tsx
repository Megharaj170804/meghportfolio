import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, FileText, Mail, Volume2, VolumeX, X } from 'lucide-react';
import { PAUSE_MENU_ITEMS } from '@/data/gtaConfig';
import { PROFILE } from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface PauseMenuProps {
  open: boolean;
  mode?: 'start' | 'pause';
  activeSection: string;
  soundEnabled: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
  onOpenCommandPalette: () => void;
  onToggleSound: () => void;
}

const PauseMenu: React.FC<PauseMenuProps> = ({
  open,
  mode = 'pause',
  activeSection,
  soundEnabled,
  onClose,
  onNavigate,
  onOpenResume,
  onCopyEmail,
  onOpenCommandPalette,
  onToggleSound,
}) => {
  const isStartMode = mode === 'start';
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!open) {
      return;
    }
    const found = PAUSE_MENU_ITEMS.findIndex((item) => item.id === activeSection);
    setSelectedIndex(found >= 0 ? found : 0);
  }, [open, activeSection]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (typeof event.key !== 'string') {
        return;
      }
      const key = event.key.toLowerCase();
      if (key === 'arrowdown' || key === 's') {
        event.preventDefault();
        playGtaSound('hover');
        setSelectedIndex((prev) => (prev + 1) % PAUSE_MENU_ITEMS.length);
      } else if (key === 'arrowup' || key === 'w') {
        event.preventDefault();
        playGtaSound('hover');
        setSelectedIndex((prev) => (prev - 1 + PAUSE_MENU_ITEMS.length) % PAUSE_MENU_ITEMS.length);
      } else if (key === 'enter') {
        event.preventDefault();
        const target = PAUSE_MENU_ITEMS[selectedIndex];
        if (target) {
          playGtaSound('click');
          onNavigate(target.id);
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, selectedIndex, onNavigate, onClose]);

  const activeItem = PAUSE_MENU_ITEMS[selectedIndex] ?? PAUSE_MENU_ITEMS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={isStartMode ? 'GTA main menu' : 'GTA pause menu'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto bg-vice-asphalt/94 backdrop-blur-md text-white p-4 sm:p-8 lg:p-10"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 gta-sunset-bg opacity-65" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 gta-asphalt-grid opacity-50" />

          {/* Header */}
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-3 border-b-2 border-vice-pink/70 pb-3 sm:pb-4">
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-vice-gold truncate">
                {isStartMode ? `Welcome · ${PROFILE.name}` : `Game Paused · ${PROFILE.name}`}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl uppercase leading-none text-white gta-text-outline mt-1">
                {isStartMode ? 'Main Menu' : 'Pause Menu'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                playGtaSound('click');
                onClose();
              }}
              aria-label={isStartMode ? 'Enter portfolio' : 'Close pause menu'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 border text-xs font-mono font-bold uppercase tracking-wider transition-colors shrink-0 ${
                isStartMode
                  ? 'border-black bg-vice-gold text-black hover:bg-vice-orange'
                  : 'border-white/30 bg-black/70 text-white hover:border-vice-pink'
              }`}
            >
              {!isStartMode && <X className="h-4 w-4" />}
              <span>{isStartMode ? 'Enter Portfolio' : 'Resume'}</span>
            </button>
          </div>

          {/* Menu list + Side brief */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center my-auto py-4 sm:py-6">
            <nav aria-label="Pause menu navigation" className="lg:col-span-6 space-y-2">
              {PAUSE_MENU_ITEMS.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => {
                      if (selectedIndex !== idx) {
                        setSelectedIndex(idx);
                        playGtaSound('hover');
                      }
                    }}
                    onClick={() => {
                      playGtaSound('click');
                      onNavigate(item.id);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 sm:py-3.5 text-left border-l-4 transition-all ${
                      isSelected
                        ? 'bg-vice-pink border-vice-gold text-white sm:translate-x-2 shadow-[0_6px_24px_rgba(255,46,147,0.4)]'
                        : 'bg-black/55 border-white/20 text-white/80 hover:bg-black/80'
                    }`}
                  >
                    <span className="font-display text-xl sm:text-3xl uppercase tracking-wider gta-text-outline-sm">
                      {item.label}
                    </span>
                    <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider opacity-90 text-right">
                      {item.subtitle}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Right info card */}
            <div className="lg:col-span-6 gta-card p-5 sm:p-8 space-y-4 sm:space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-vice-cyan">
                  Selected Destination
                </span>
                <h3 className="font-display text-3xl sm:text-4xl uppercase text-vice-gold gta-text-outline-sm mt-1">
                  {activeItem.label}
                </h3>
                <p className="text-base text-white/80 mt-2">{activeItem.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => {
                    playGtaSound('click');
                    onClose();
                    onOpenResume();
                  }}
                  className="flex items-center gap-2.5 px-4 py-3 bg-white/10 border border-white/20 text-sm font-semibold uppercase tracking-wide hover:bg-vice-gold hover:text-black transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>Open Resume PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playGtaSound('cash');
                    onCopyEmail();
                  }}
                  className="flex items-center gap-2.5 px-4 py-3 bg-white/10 border border-white/20 text-sm font-semibold uppercase tracking-wide hover:bg-vice-cyan hover:text-black transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>Copy Email</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playGtaSound('click');
                    onClose();
                    onOpenCommandPalette();
                  }}
                  className="flex items-center gap-2.5 px-4 py-3 bg-white/10 border border-white/20 text-sm font-semibold uppercase tracking-wide hover:bg-vice-pink hover:text-white transition-colors"
                >
                  <Command className="h-4 w-4" />
                  <span>Command Search</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleSound}
                  className="flex items-center gap-2.5 px-4 py-3 bg-white/10 border border-white/20 text-sm font-semibold uppercase tracking-wide hover:bg-vice-orange hover:text-black transition-colors"
                >
                  {soundEnabled ? (
                    <>
                      <Volume2 className="h-4 w-4" />
                      <span>SFX: Enabled</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-4 w-4" />
                      <span>SFX: Muted</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Control hints bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs font-mono uppercase tracking-wider text-white/75">
            <span>↑↓ / W S : Navigate</span>
            <span>Enter : Select</span>
            <span>Hold TAB : Weapon Wheel</span>
            <span>{isStartMode ? 'ESC : Enter Portfolio' : 'ESC : Resume'}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PauseMenu;
