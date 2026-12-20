import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import GtaStatBar from '@/components/gta/GtaStatBar';
import { SKILL_CATEGORY_LEVELS } from '@/data/gtaConfig';
import { SKILL_CATEGORIES } from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

const ALL_SKILLS_TAB = 'all';
const DEFAULT_CATEGORY_LEVEL = 80;
const CATEGORY_BAR_COLORS = ['bg-vice-pink', 'bg-vice-orange', 'bg-vice-cyan', 'bg-vice-gold'];

const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_SKILLS_TAB);

  const visibleCategories =
    selectedCategory === ALL_SKILLS_TAB
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 border-b-2 border-white/10">
      <div className="section-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="04"
              eyebrow="Stats & Loadout"
              title="Technologies I build with"
              description="Core production technologies highlighted alongside supporting frameworks, cloud platforms, and applied AI tools."
            />
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1 bg-black/75 border border-white/20 self-start">
            <button
              type="button"
              onClick={() => {
                playGtaSound('click');
                setSelectedCategory(ALL_SKILLS_TAB);
              }}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                selectedCategory === ALL_SKILLS_TAB
                  ? 'bg-vice-gold text-black font-bold'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  playGtaSound('click');
                  setSelectedCategory(category.id);
                }}
                className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-vice-gold text-black font-bold'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {category.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
            selectedCategory === ALL_SKILLS_TAB ? 'xl:grid-cols-4' : ''
          }`}
        >
          {visibleCategories.map((category, index) => {
            const level = SKILL_CATEGORY_LEVELS[category.id] ?? DEFAULT_CATEGORY_LEVEL;
            const barColor = CATEGORY_BAR_COLORS[index % CATEGORY_BAR_COLORS.length];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="gta-card p-4 sm:p-6 border-t-4 border-t-vice-cyan flex flex-col gap-5 min-w-0"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-display text-2xl uppercase tracking-wide text-white gta-text-outline-sm">
                        {category.title}
                      </h3>
                      <p className="text-xs text-white/70 mt-1">{category.subtitle}</p>
                    </div>
                    <span className="text-[11px] font-mono text-vice-gold shrink-0">
                      {category.skills.length} items
                    </span>
                  </div>

                  <GtaStatBar
                    label="Mastery"
                    percent={level}
                    barColorClass={barColor}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono border transition-colors ${
                        skill.core
                          ? 'bg-vice-gold/15 border-vice-gold/60 text-vice-gold font-bold'
                          : 'bg-black/60 border-white/15 text-white/80 hover:text-white hover:border-vice-pink/60'
                      }`}
                    >
                      {skill.core && (
                        <span
                          aria-label="Core production skill"
                          className="h-1.5 w-1.5 rounded-full bg-vice-gold"
                        />
                      )}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-5 text-xs font-mono uppercase tracking-wider text-white/70 flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-vice-gold" />
          Gold loadout badges indicate primary daily production stack.
        </p>
      </div>
    </section>
  );
};

export default SkillsSection;
