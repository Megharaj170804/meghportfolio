import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Volume2, VolumeX } from 'lucide-react';
import GtaPortraitArt from '@/components/gta/GtaPortraitArt';
import { GTA_HUD, GTA_TIMING, LOADING_SCREEN_TIPS } from '@/data/gtaConfig';
import { PROFILE } from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface LoadingScreenProps {
  visible: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onStart: () => void;
}

const PROGRESS_INCREMENT_PERCENT =
  (GTA_TIMING.loadingTickMs / GTA_TIMING.loadingDurationMs) * GTA_HUD.fullPercent;

const LoadingScreen: React.FC<LoadingScreenProps> = ({
  visible,
  soundEnabled,
  onToggleSound,
  onStart,
}) => {
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const isReady = progress >= GTA_HUD.fullPercent;

  useEffect(() => {
    if (!visible) {
      return;
    }

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(GTA_HUD.fullPercent, prev + PROGRESS_INCREMENT_PERCENT);
        if (next >= GTA_HUD.fullPercent) {
          window.clearInterval(progressTimer);
        }
        return next;
      });
    }, GTA_TIMING.loadingTickMs);

    const tipTimer = window.setInterval(() => {
      setTipIndex((prev) => (prev + 1) % LOADING_SCREEN_TIPS.length);
    }, GTA_TIMING.loadingTipIntervalMs);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(tipTimer);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        playGtaSound('click');
        onStart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visible, onStart]);

  const handleStartClick = () => {
    playGtaSound('click');
    onStart();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-vice-asphalt text-white"
        >
          {/* Vice sunset background + subtle asphalt grid & scanlines */}
          <div aria-hidden="true" className="absolute inset-0 gta-sunset-bg" />
          <div aria-hidden="true" className="absolute inset-0 gta-asphalt-grid opacity-55" />
          <div aria-hidden="true" className="absolute inset-0 gta-scanlines opacity-35" />

          {/* Letterbox top bar */}
          <div className="relative z-10 flex items-center justify-between px-5 sm:px-10 py-4 bg-black/85 border-b border-vice-pink/30">
            <div className="flex items-center gap-3">
              <span className="font-display text-lg sm:text-xl tracking-wider text-vice-gold gta-text-outline-sm">
                VICE PORTFOLIO
              </span>
              <span className="hidden sm:inline-block text-xs font-mono uppercase tracking-widest text-white/70">
                Story Mode · Interactive Edition
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/25 bg-black/60 text-xs font-mono uppercase tracking-wider text-white hover:border-vice-gold transition-colors"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-vice-gold" />
                    <span className="hidden sm:inline">SFX On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-white/60" />
                    <span className="hidden sm:inline">SFX Off</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleStartClick}
                className="px-3 py-1.5 border border-white/25 bg-black/60 text-xs font-mono uppercase tracking-wider text-white/80 hover:text-white hover:border-vice-pink transition-colors"
              >
                Skip
              </button>
            </div>
          </div>

          {/* Center loading artwork */}
          <div className="relative z-10 flex-1 min-h-0 overflow-y-auto flex flex-col lg:flex-row items-center justify-center gap-5 sm:gap-8 lg:gap-14 px-4 sm:px-6 py-4 sm:py-8">
            <motion.div
              initial={{ opacity: 0, x: -24, rotate: -1 }}
              animate={{ opacity: 1, x: 0, rotate: -1 }}
              transition={{ duration: 0.55 }}
              className="w-36 sm:w-56 lg:w-72 aspect-[3/3.5] shrink-0"
            >
              <GtaPortraitArt alt={PROFILE.name} priority className="w-full h-full" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-xl text-center lg:text-left"
            >
              <span className="inline-block px-3 py-1 mb-2.5 sm:mb-3 bg-vice-pink text-white font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest gta-skew-tag border border-black">
                <span>Now Loading Story Mode</span>
              </span>

              <h1 className="font-display text-[clamp(2.25rem,9vw,4.5rem)] uppercase leading-[0.95] text-white gta-text-outline">
                {PROFILE.name}
              </h1>
              <p className="mt-2 sm:mt-3 font-subtitle text-xl sm:text-3xl tracking-wider text-vice-gold gta-text-outline-sm">
                {PROFILE.role} · {PROFILE.company}
              </p>

              <div className="mt-4 sm:mt-6 min-h-[3.25rem] border-l-4 border-vice-orange bg-black/55 px-3.5 sm:px-4 py-2.5 sm:py-3 text-left">
                <p className="text-sm sm:text-base font-medium text-white/95 leading-snug">
                  {LOADING_SCREEN_TIPS[tipIndex]}
                </p>
              </div>

              <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-center lg:items-start gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={handleStartClick}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 border-2 border-black font-display text-lg sm:text-xl tracking-wider uppercase transition-transform active:scale-95 ${
                    isReady
                      ? 'bg-vice-gold text-black shadow-[0_0_25px_rgba(245,197,66,0.55)] animate-gta-blink'
                      : 'bg-vice-pink text-white hover:bg-vice-orange'
                  }`}
                >
                  <Play className="h-5 w-5 fill-current" />
                  <span>{isReady ? 'Press ENTER to Start' : 'Enter World Now'}</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Letterbox bottom progress bar */}
          <div className="relative z-10 px-4 sm:px-10 py-3 sm:py-4 pb-safe bg-black/90 border-t border-vice-pink/30">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider mb-2">
              <span className="text-vice-cyan">
                {isReady ? 'Ready — Press ENTER or tap Start' : 'Streaming Assets & Missions...'}
              </span>
              <span className="text-vice-gold font-bold">{Math.round(progress)}%</span>
            </div>
            <div className="h-2.5 w-full bg-white/15 border border-black overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-vice-pink via-vice-orange to-vice-gold"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
