import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, GraduationCap, UserSquare2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeader from '@/components/SectionHeader';
import GtaStatBar from '@/components/gta/GtaStatBar';
import resumePdf from '@/assets/Megharaj_Dandgavhal_Resume.pdf';
import { CHARACTER_STATS } from '@/data/gtaConfig';
import {
  EDUCATION,
  ENGINEERING_PRINCIPLES,
  PROFILE,
} from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface AboutSectionProps {
  onOpenResume: () => void;
}

const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-20 sm:py-24 bg-vice-slate/70 border-b-2 border-white/10 relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 gta-asphalt-grid opacity-30" />

      <div className="relative section-shell">
        <SectionHeader
          index="01"
          eyebrow="Character Profile"
          title="From campus prototypes to production systems"
          description="Combining real-world engineering velocity at Tekdi Technologies with deep curiosity across full-stack architecture and applied GenAI."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Bio, CV Actions & Engineering Principles */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
          >
            <div className="gta-card p-5 sm:p-6 lg:p-8 space-y-4 border-l-4 border-l-vice-pink">
              <p className="text-lg text-white/95 leading-relaxed font-medium">
                I’m a <span className="font-bold text-vice-gold">Software Developer at Tekdi Technologies Pvt. Ltd.</span> in Pune, where I’ve spent 10+ months across an intensive full-stack internship and full-time engineering role delivering React, TypeScript, Node.js, and MongoDB applications.
              </p>
              <p className="text-lg text-white/75 leading-relaxed">
                My B.Tech in Information Technology from Walchand Institute of Technology, Solapur (8.8 CGPA) grounded my fundamentals in data structures, databases, and systems thinking—while building products like SkillGap AI and Vaani taught me how to ship reliable, user-centric AI workflows under real constraints.
              </p>

              <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-subtitle text-xl uppercase tracking-wider text-vice-gold">
                    Resume
                  </p>
                  <p className="text-sm text-white/70">
                    Updated resume covering Tekdi experience, projects &amp; certifications
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      playGtaSound('click');
                      onOpenResume();
                    }}
                    className="rounded-none border-white/30 bg-black/60 text-white hover:border-vice-cyan hover:text-vice-cyan font-mono text-xs uppercase"
                  >
                    <Eye className="h-3.5 w-3.5 mr-1.5" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    asChild
                    className="rounded-none bg-vice-gold text-black hover:bg-vice-orange border border-black font-mono text-xs font-bold uppercase"
                  >
                    <a
                      href={resumePdf}
                      download={PROFILE.resumeFileName}
                      onClick={() => playGtaSound('cash')}
                    >
                      <Download className="h-3.5 w-3.5 mr-1.5" />
                      Download
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ENGINEERING_PRINCIPLES.map((principle, idx) => (
                <div
                  key={principle.title}
                  className="gta-card p-5 border-t-2 border-t-vice-orange hover:border-t-vice-gold transition-colors"
                >
                  <span className="text-[11px] font-mono text-vice-pink uppercase tracking-widest">
                    Perk 0{idx + 1}
                  </span>
                  <h3 className="font-subtitle text-xl uppercase tracking-wide text-white mt-1 mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: GTA Character Stat Bars + Education */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            {/* Character Stats Panel */}
            <div className="gta-card p-6 space-y-4 border-t-4 border-t-vice-gold">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-2">
                  <UserSquare2 className="h-5 w-5 text-vice-gold" />
                  <h3 className="font-display text-2xl uppercase tracking-wider text-white gta-text-outline-sm">
                    Player Stats
                  </h3>
                </div>
                <span className="font-mono text-xs text-vice-cyan uppercase">LVL 26</span>
              </div>

              <div className="space-y-3.5">
                {CHARACTER_STATS.map((stat) => (
                  <GtaStatBar
                    key={stat.id}
                    label={stat.label}
                    tag={stat.gtaAlias}
                    percent={stat.percent}
                    barColorClass={stat.colorClass}
                  />
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-vice-orange">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>

              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="gta-card p-5 hover:border-vice-gold/60 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-subtitle text-xl uppercase tracking-wide text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-vice-pink font-semibold mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 bg-vice-gold/15 border border-vice-gold/50 text-xs font-mono font-bold text-vice-gold shrink-0">
                      {edu.score}
                    </span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/65">
                    <span>{edu.location}</span>
                    <span>{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
