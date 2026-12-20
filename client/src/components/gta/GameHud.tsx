import React, { useEffect, useRef, useState } from 'react';
import { Compass, Map as MapIcon, Shield, Star, Volume2, VolumeX } from 'lucide-react';
import GtaMinimap from '@/components/gta/GtaMinimap';
import GtaFullMapModal from '@/components/gta/GtaFullMapModal';
import {
  formatCash,
  GTA_HUD,
  GTA_SECTION_BY_ID,
  GTA_SECTIONS,
  GTA_TIMING,
} from '@/data/gtaConfig';
import { playGtaSound } from '@/lib/gtaSound';

interface GameHudProps {
  activeSection: string;
  scrollProgress: number;
  targetCash: number;
  wantedBonus?: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenWheel: () => void;
  onNavigate: (sectionId: string) => void;
}

const COLLAPSED_BAR_WIDTH_PX = 176;

const GameHud: React.FC<GameHudProps> = ({
  activeSection,
  scrollProgress,
  targetCash,
  wantedBonus = 0,
  soundEnabled,
  onToggleSound,
  onOpenWheel,
  onNavigate,
}) => {
  const [displayedCash, setDisplayedCash] = useState(targetCash);
  const [minimapOpen, setMinimapOpen] = useState(true);
  const [fullMapOpen, setFullMapOpen] = useState(false);
  const cashRef = useRef(targetCash);

  useEffect(() => {
    if (targetCash <= cashRef.current) {
      return;
    }

    const timer = window.setInterval(() => {
      setDisplayedCash((prev) => {
        const next = Math.min(targetCash, prev + GTA_TIMING.moneyTickStep);
        cashRef.current = next;
        if (next >= targetCash) {
          window.clearInterval(timer);
        }
        return next;
      });
    }, GTA_TIMING.moneyTickIntervalMs);

    return () => window.clearInterval(timer);
  }, [targetCash]);

  const wantedStars = Math.min(
    GTA_HUD.maxWantedStars,
    Math.max(
      1,
      (Math.ceil((scrollProgress / GTA_HUD.fullPercent) * GTA_HUD.maxWantedStars) || 1) +
        wantedBonus,
    ),
  );

  const healthPercent = Math.min(
    GTA_HUD.fullPercent,
    (scrollProgress / GTA_HUD.armorSplitThresholdPercent) * GTA_HUD.fullPercent,
  );
  const armorPercent = Math.max(
    0,
    Math.min(
      GTA_HUD.fullPercent,
      ((scrollProgress - GTA_HUD.armorSplitThresholdPercent) /
        GTA_HUD.armorSplitThresholdPercent) *
        GTA_HUD.fullPercent,
    ),
  );

  const activeMeta = GTA_SECTION_BY_ID[activeSection] ?? GTA_SECTIONS[0];

  return (
    <>
      {/* Desktop / Laptop Classic GTA HUD (lg+) — cleanly framed pill in top-right corner */}
      <aside
        aria-label="Game status HUD"
        className="hidden lg:flex fixed top-[74px] right-4 xl:right-6 z-30 flex-col items-end gap-1.5 select-none bg-vice-asphalt/78 backdrop-blur-md border border-white/15 px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.55)]"
      >
        <div className="flex items-center gap-1">
          {Array.from({ length: GTA_HUD.maxWantedStars }).map((_, idx) => {
            const active = idx < wantedStars;
            return (
              <Star
                key={idx}
                className={`h-4 w-4 transition-all duration-300 ${
                  active
                    ? 'fill-vice-gold text-black drop-shadow-[0_0_8px_rgba(245,197,66,0.75)] scale-105'
                    : 'fill-white/15 text-black/80'
                }`}
              />
            );
          })}
        </div>

        <div className="font-display text-2xl xl:text-3xl tracking-wider text-vice-green gta-text-outline leading-none">
          {formatCash(displayedCash)}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenWheel}
            className="inline-flex items-center gap-1 px-2 py-1 bg-black/80 border border-white/25 text-[10px] font-mono uppercase tracking-wider text-white hover:border-vice-pink hover:text-vice-gold transition-colors"
            aria-label="Open radial navigation wheel"
          >
            <Compass className="h-3 w-3 text-vice-cyan" />
            <span>Wheel [TAB]</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center justify-center h-[26px] w-[26px] bg-black/80 border border-white/25 text-white hover:border-vice-gold transition-colors"
            aria-label={soundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
            title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-vice-gold" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-white/60" />
            )}
          </button>
        </div>
      </aside>

      {/* Desktop Bottom-Left Minimap + Health/Armor Bars (lg+) with collapse toggle */}
      <aside
        aria-label="Navigation minimap and progress"
        className="hidden lg:flex fixed bottom-4 left-4 xl:bottom-5 xl:left-6 z-30 flex-col items-start gap-1.5 select-none"
      >
        {minimapOpen ? (
          <GtaMinimap
            activeSection={activeSection}
            activeMeta={activeMeta}
            scrollProgress={scrollProgress}
            onNavigate={onNavigate}
            onExpand={() => setFullMapOpen(true)}
            onMinimize={() => setMinimapOpen(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              playGtaSound('click');
              setMinimapOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-vice-asphalt/90 border border-white/25 text-[11px] font-mono uppercase tracking-wider text-vice-gold hover:border-vice-pink transition-colors"
            aria-label="Expand minimap"
          >
            <MapIcon className="h-3.5 w-3.5 text-vice-pink" />
            <span>Map · {activeMeta.plainLabel}</span>
          </button>
        )}

        <div
          className="flex items-center gap-1.5 bg-black/88 border border-white/20 p-1.5"
          style={{ width: minimapOpen ? GTA_HUD.minimapWidthPx : COLLAPSED_BAR_WIDTH_PX }}
        >
          <div className="flex-1 h-2.5 bg-white/15 overflow-hidden" title="Scroll progress — Health">
            <div
              className="h-full bg-vice-green transition-[width] duration-100"
              style={{ width: `${healthPercent}%` }}
            />
          </div>
          <div className="flex-1 h-2.5 bg-white/15 overflow-hidden" title="Scroll progress — Armor">
            <div
              className="h-full bg-vice-cyan transition-[width] duration-100"
              style={{ width: `${armorPercent}%` }}
            />
          </div>
          <Shield className="h-3 w-3 text-vice-cyan shrink-0" />
        </div>
      </aside>

      {/* Mobile & Tablet Non-Overlapping Bottom Dock (< lg) */}
      <aside
        aria-label="Mobile game status bar"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-black/92 backdrop-blur-md border-t-2 border-vice-pink/60 px-3 pt-2 pb-safe select-none"
      >
        <div className="flex items-center gap-2 mb-1.5">
          <div className="flex-1 h-1.5 bg-white/15 overflow-hidden" aria-label="Scroll health progress">
            <div
              className="h-full bg-vice-green transition-[width] duration-100"
              style={{ width: `${healthPercent}%` }}
            />
          </div>
          <div className="flex-1 h-1.5 bg-white/15 overflow-hidden" aria-label="Scroll armor progress">
            <div
              className="h-full bg-vice-cyan transition-[width] duration-100"
              style={{ width: `${armorPercent}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-white/75 w-8 text-right shrink-0">
            {Math.round(scrollProgress)}%
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-0.5 shrink-0">
              {Array.from({ length: GTA_HUD.maxWantedStars }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`h-3.5 w-3.5 ${
                    idx < wantedStars
                      ? 'fill-vice-gold text-black'
                      : 'fill-white/15 text-black/80'
                  }`}
                />
              ))}
            </div>
            <span className="font-display text-lg tracking-wider text-vice-green gta-text-outline-sm leading-none shrink-0">
              {formatCash(displayedCash)}
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono uppercase tracking-wider text-vice-gold truncate">
              · {activeMeta.plainLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenWheel}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-vice-pink/20 border border-vice-pink/70 text-[11px] font-mono font-bold uppercase text-white active:bg-vice-pink"
              aria-label="Open navigation wheel"
            >
              <Compass className="h-3.5 w-3.5 text-vice-gold" />
              <span>Map</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center justify-center h-8 w-8 bg-black/80 border border-white/25 text-white"
              aria-label={soundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-vice-gold" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-white/60" />
              )}
            </button>
          </div>
        </div>
      </aside>
      <GtaFullMapModal
        open={fullMapOpen}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onSelectSection={onNavigate}
        onClose={() => setFullMapOpen(false)}
      />
    </>
  );
};

export default GameHud;
