import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

const HEADER_ANIMATION_DURATION_SEC = 0.45;

const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, x: align === 'center' ? 0 : -24, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: HEADER_ANIMATION_DURATION_SEC }}
      className={`max-w-3xl mb-10 sm:mb-12 ${alignmentClass}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-3 py-1 mb-3 bg-vice-pink border border-black text-white text-xs font-mono uppercase tracking-widest gta-skew-tag shadow-[0_4px_14px_rgba(255,46,147,0.35)] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <span className="text-vice-gold font-bold">CH.{index}</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold">{eyebrow}</span>
        </span>
      </div>

      <h2 className="font-display text-[clamp(2rem,7.5vw,3.75rem)] uppercase leading-[1.02] text-white gta-text-outline break-words">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-base sm:text-lg lg:text-xl text-white/80 font-medium leading-snug max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
