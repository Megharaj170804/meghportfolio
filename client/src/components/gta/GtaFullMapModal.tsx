import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crosshair, Navigation, X } from 'lucide-react';
import { DISTRICT_BY_SECTION, ViceCityMapSvg } from '@/components/gta/GtaMinimap';
import { formatCash, GTA_SECTIONS } from '@/data/gtaConfig';
import { playGtaSound } from '@/lib/gtaSound';

interface GtaFullMapModalProps {
  open: boolean;
  activeSection: string;
  scrollProgress: number;
  onSelectSection: (sectionId: string) => void;
  onClose: () => void;
}

const WAYPOINT_CLOSE_DELAY_MS = 380;

const GtaFullMapModal: React.FC<GtaFullMapModalProps> = ({
  open,
  activeSection,
  scrollProgress,
  onSelectSection,
  onClose,
}) => {
  const [hoveredId, setHoveredId] = useState<string>(activeSection);
  const [waypointNotice, setWaypointNotice] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setHoveredId(activeSection);
      setWaypointNotice(null);
    }
  }, [open, activeSection]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        playGtaSound('click');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, { capture: true });
    return () => window.removeEventListener('keydown', handleKey, { capture: true });
  }, [open, onClose]);

  const handleSetWaypoint = (sectionId: string, label: string) => {
    playGtaSound('cash');
    setWaypointNotice(`Waypoint Set → ${label}`);
    window.setTimeout(() => {
      onClose();
      onSelectSection(sectionId);
    }, WAYPOINT_CLOSE_DELAY_MS);
  };

  const activeIndex = Math.max(
    0,
    GTA_SECTIONS.findIndex((s) => s.id === activeSection),
  );
  const hoveredMeta =
    GTA_SECTIONS.find((s) => s.id === hoveredId) ?? GTA_SECTIONS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive city GPS map"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[92] flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[90dvh] overflow-y-auto gta-card border-2 border-vice-gold p-4 sm:p-6 space-y-4"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-vice-cyan">
                  <Navigation className="h-3.5 w-3.5 text-vice-pink" />
                  <span>GPS Radar · Interactive Map</span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl uppercase tracking-wider text-white gta-text-outline-sm mt-0.5">
                  Select Waypoint
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  playGtaSound('click');
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/75 border border-white/30 text-xs font-mono uppercase text-white hover:border-vice-pink transition-colors"
              >
                <X className="h-4 w-4" />
                <span>Close [ESC]</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Interactive Expanded Map (isolated wrapper with min-w-0 so it never overlaps the legend) */}
              <div className="lg:col-span-8 min-w-0 w-full">
                <div className="relative w-full aspect-[5/3] bg-[#0c1d2e] border-2 border-black shadow-[0_0_0_1px_rgba(255,255,255,0.22)] overflow-hidden">
                <ViceCityMapSvg
                  activeSection={activeSection}
                  scrollProgress={scrollProgress}
                  previewSectionId={hoveredId}
                  showDistrictLabels
                />

                {/* Blips */}
                {GTA_SECTIONS.map((section, idx) => {
                  const isCurrent = section.id === activeSection;
                  const isHovered = section.id === hoveredId;
                  const isVisited = idx <= activeIndex;

                  return (
                    <button
                      key={section.id}
                      type="button"
                      onMouseEnter={() => {
                        if (hoveredId !== section.id) {
                          setHoveredId(section.id);
                          playGtaSound('hover');
                        }
                      }}
                      onClick={() => handleSetWaypoint(section.id, section.plainLabel)}
                      style={{ left: `${section.mapX}%`, top: `${section.mapY}%` }}
                      aria-label={`Set waypoint to ${section.plainLabel}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none group ${
                        isCurrent || isHovered ? 'z-30' : 'z-20'
                      }`}
                    >
                      <span
                        className={`relative flex items-center justify-center rounded-full border-2 border-black transition-transform ${
                          isHovered
                            ? 'h-6 w-6 bg-vice-cyan scale-110 shadow-[0_0_14px_rgba(0,229,255,0.85)]'
                            : isCurrent
                              ? 'h-5 w-5 bg-vice-gold shadow-[0_0_12px_rgba(245,197,66,0.9)]'
                              : isVisited
                                ? 'h-4 w-4 bg-vice-pink'
                                : 'h-4 w-4 bg-white'
                        }`}
                      >
                        <span className="text-[8px] font-mono font-bold text-black">
                          {section.hotkey}
                        </span>
                      </span>

                      <span
                        className={`absolute left-1/2 -translate-x-1/2 -top-6 whitespace-nowrap px-1.5 py-0.5 bg-black/90 border text-[10px] font-mono uppercase tracking-wider pointer-events-none transition-opacity ${
                          isHovered || isCurrent
                            ? 'opacity-100 border-vice-gold text-vice-gold'
                            : 'opacity-0 group-hover:opacity-100 border-white/25 text-white'
                        }`}
                      >
                        {section.plainLabel}
                      </span>
                    </button>
                  );
                })}

                {/* Waypoint Confirmation Flash */}
                <AnimatePresence>
                  {waypointNotice && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 px-4 py-1.5 bg-black/90 border-2 border-vice-gold font-display text-lg uppercase tracking-wider text-vice-gold gta-gold-glow whitespace-nowrap"
                    >
                      {waypointNotice}
                    </motion.div>
                  )}
                </AnimatePresence>
                </div>
              </div>

              {/* Right Legend & Waypoint Info */}
              <div className="lg:col-span-4 min-w-0 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-vice-gold mb-2">
                    Locations (Click to Travel)
                  </div>
                  {GTA_SECTIONS.map((section) => {
                    const isHovered = hoveredId === section.id;
                    const isCurrent = activeSection === section.id;
                    return (
                      <button
                        key={section.id}
                        type="button"
                        onMouseEnter={() => {
                          if (hoveredId !== section.id) {
                            setHoveredId(section.id);
                            playGtaSound('hover');
                          }
                        }}
                        onClick={() => handleSetWaypoint(section.id, section.plainLabel)}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 border-l-4 text-left transition-all ${
                          isHovered
                            ? 'bg-vice-pink border-vice-gold text-white translate-x-1'
                            : isCurrent
                              ? 'bg-white/10 border-vice-gold text-vice-gold'
                              : 'bg-black/60 border-white/20 text-white/80 hover:bg-black/80'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-subtitle text-lg uppercase tracking-wide leading-none">
                            {section.plainLabel}
                          </div>
                          <div className="text-[10px] font-mono opacity-80 truncate mt-0.5">
                            {DISTRICT_BY_SECTION[section.id]}
                          </div>
                        </div>
                        <span className="text-[10px] font-mono uppercase shrink-0 opacity-90">
                          [{section.hotkey}]
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-black/75 border border-white/20 p-3 space-y-1 text-xs font-mono">
                  <div className="flex items-center justify-between text-vice-cyan">
                    <span className="inline-flex items-center gap-1">
                      <Crosshair className="h-3.5 w-3.5" />
                      {DISTRICT_BY_SECTION[hoveredMeta.id]}
                    </span>
                    <span className="text-vice-green font-bold">
                      {hoveredMeta.rewardCash > 0 ? `+${formatCash(hoveredMeta.rewardCash)}` : 'START'}
                    </span>
                  </div>
                  <div className="text-white/70">
                    Click any blip or row to set a GPS waypoint and jump straight there.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GtaFullMapModal;
