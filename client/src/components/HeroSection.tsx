import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import GtaPortraitArt from '@/components/gta/GtaPortraitArt';
import { GTA_TIMING } from '@/data/gtaConfig';
import { HERO_METRICS, PROFILE } from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenResume,
  onCopyEmail,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = () => {
    playGtaSound('cash');
    onCopyEmail();
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), GTA_TIMING.copyResetMs);
  };

  return (
    <section
      id="hero"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16 overflow-hidden border-b-2 border-vice-pink/40"
    >
      {/* Vice City sunset gradient & asphalt grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 gta-sunset-bg" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 gta-asphalt-grid opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-vice-asphalt to-transparent"
      />

      {/* Decorative cutscene letterbox top strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-16 inset-x-0 h-2 bg-gradient-to-r from-vice-pink via-vice-orange to-vice-gold opacity-80"
      />

      <div className="relative section-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/80 border border-vice-gold/60 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-vice-gold mb-5 sm:mb-6 max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vice-green opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-vice-green" />
              </span>
              <span className="font-semibold break-words">{PROFILE.statusLabel}</span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,11vw,5.75rem)] uppercase text-white tracking-wide leading-[0.95] gta-text-outline break-words">
              {PROFILE.name}
            </h1>

            <p className="mt-3 sm:mt-4 font-subtitle text-[clamp(1.4rem,5.2vw,2.4rem)] tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-vice-gold via-vice-orange to-vice-pink drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-tight">
              {PROFILE.headline}
            </p>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed max-w-2xl font-medium">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                size="lg"
                onClick={() => {
                  playGtaSound('click');
                  onNavigate('projects');
                }}
                onMouseEnter={() => playGtaSound('hover')}
                className="font-display text-lg uppercase tracking-wider h-12 px-7 rounded-none border-2 border-black bg-vice-pink text-white hover:bg-vice-orange shadow-[4px_4px_0_#000] transition-transform active:translate-y-0.5"
              >
                Explore Missions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => {
                  playGtaSound('click');
                  onOpenResume();
                }}
                onMouseEnter={() => playGtaSound('hover')}
                className="font-display text-lg uppercase tracking-wider h-12 px-6 rounded-none border-2 border-vice-gold bg-black/80 text-vice-gold hover:bg-vice-gold hover:text-black shadow-[4px_4px_0_#000]"
              >
                <FileText className="mr-2 h-4 w-4" />
                Resume
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleCopy}
                onMouseEnter={() => playGtaSound('hover')}
                className="font-mono text-xs sm:text-sm rounded-none bg-black/75 border-2 border-white/25 text-white hover:border-vice-cyan hover:text-vice-cyan h-12 px-4 max-w-full min-w-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="mr-2 h-4 w-4 text-vice-green shrink-0" />
                    <span className="truncate">Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4 shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </>
                )}
              </Button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-7 gap-y-3 text-base font-subtitle tracking-wider uppercase text-white/80">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playGtaSound('hover')}
                className="inline-flex items-center gap-2 hover:text-vice-gold transition-colors"
              >
                <Github className="h-4 w-4 text-vice-pink" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playGtaSound('hover')}
                className="inline-flex items-center gap-2 hover:text-vice-gold transition-colors"
              >
                <Linkedin className="h-4 w-4 text-vice-cyan" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.socials.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playGtaSound('hover')}
                className="inline-flex items-center gap-2 hover:text-vice-gold transition-colors"
              >
                <Terminal className="h-4 w-4 text-vice-green" />
                <span>HackerRank</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-white/75">
                <MapPin className="h-4 w-4 text-vice-orange" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Posterized Comic-Halftone Portrait */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="w-full max-w-xs sm:max-w-sm xl:max-w-[410px] gta-card p-3 sm:p-3.5 relative rotate-0 sm:rotate-[0.75deg]">
              <div className="aspect-[4/4.35] overflow-hidden">
                <GtaPortraitArt alt={PROFILE.name} priority className="w-full h-full" />
              </div>
              <div className="pt-3.5 px-1.5 pb-1 flex items-center justify-between gap-3 border-t border-white/10 mt-3">
                <div className="min-w-0">
                  <p className="font-display text-lg uppercase tracking-wider text-white gta-text-outline-sm truncate">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-vice-gold font-mono uppercase truncate">
                    Full-Stack &amp; AI-Native Developer
                  </p>
                </div>
                <span className="px-2.5 py-1 bg-vice-pink border border-black text-xs font-mono font-bold text-white uppercase shrink-0">
                  10+ mos exp
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Arcade Stat Metrics Strip — crisp 1px grid lines on mobile 2x2 and desktop 4-col */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px border-2 border-black bg-white/15 shadow-[0_0_0_1px_rgba(255,46,147,0.45),0_12px_28px_rgba(0,0,0,0.55)]"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="bg-black/90 p-4 sm:p-6 lg:px-8 min-w-0">
              <div className="font-display text-2xl sm:text-3xl lg:text-4xl text-vice-gold gta-text-outline-sm tracking-wider">
                {metric.value}
              </div>
              <div className="mt-1 font-subtitle text-base sm:text-lg uppercase tracking-wider text-white">
                {metric.label}
              </div>
              <div className="mt-0.5 text-[11px] sm:text-xs font-mono text-vice-cyan break-words">
                {metric.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
