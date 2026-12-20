import React from 'react';
import { motion } from 'framer-motion';

interface GtaStatBarProps {
  label: string;
  tag?: string;
  percent: number;
  barColorClass?: string;
  segments?: number;
}

const DEFAULT_SEGMENTS = 10;
const FULL_PERCENT = 100;

/**
 * Shared GTA-style segmented stat bar used in Character Profile (About) and Skills.
 */
const GtaStatBar: React.FC<GtaStatBarProps> = ({
  label,
  tag,
  percent,
  barColorClass = 'bg-vice-pink',
  segments = DEFAULT_SEGMENTS,
}) => {
  const filledSegments = Math.round((percent / FULL_PERCENT) * segments);

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-2 min-w-0">
          <span className="font-subtitle text-lg uppercase tracking-wider text-white gta-text-outline-sm truncate">
            {label}
          </span>
          {tag && (
            <span className="text-[10px] font-mono uppercase tracking-widest text-vice-gold/90 shrink-0">
              {tag}
            </span>
          )}
        </div>
        <span className="font-mono text-xs font-bold text-white/90 shrink-0">
          {percent}%
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0.3 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35 }}
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${segments}, minmax(0, 1fr))` }}
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={FULL_PERCENT}
      >
        {Array.from({ length: segments }).map((_, idx) => {
          const isFilled = idx < filledSegments;
          return (
            <span
              key={idx}
              className={`h-2.5 border border-black/80 transition-colors ${
                isFilled ? barColorClass : 'bg-white/15'
              }`}
            />
          );
        })}
      </motion.div>
    </div>
  );
};

export default GtaStatBar;
