import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface MissionBannerPayload {
  id: number;
  title: string;
  subtitle: string;
  rewardText?: string;
  variant: 'passed' | 'respect';
}

interface MissionOverlayProps {
  banner: MissionBannerPayload | null;
}

const MissionOverlay: React.FC<MissionOverlayProps> = ({ banner }) => {
  return (
    <AnimatePresence>
      {banner && (
        <motion.div
          key={banner.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          aria-live="polite"
          className="pointer-events-none fixed inset-0 z-[85] flex items-center justify-center bg-black/45"
        >
          {/* Letterbox cinema bars */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.22 }}
            className="absolute top-0 inset-x-0 h-14 sm:h-20 bg-black origin-top"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.22 }}
            className="absolute bottom-0 inset-x-0 h-14 sm:h-20 bg-black origin-bottom"
          />

          <motion.div
            initial={{ scale: 0.72, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="text-center px-4 sm:px-6 py-8 max-w-full"
          >
            <div className="font-display text-[clamp(2.5rem,11vw,6rem)] uppercase tracking-wider leading-none text-vice-gold gta-gold-glow">
              {banner.title}
            </div>
            <div className="mt-3 font-subtitle text-[clamp(1.25rem,5vw,2.25rem)] uppercase tracking-widest text-white gta-text-outline-sm">
              {banner.subtitle}
            </div>
            {banner.rewardText && (
              <div className="mt-3 inline-block px-3.5 sm:px-4 py-1 bg-black/80 border border-vice-gold/70 font-mono text-xs sm:text-lg font-bold text-vice-green tracking-wider">
                {banner.rewardText}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MissionOverlay;
