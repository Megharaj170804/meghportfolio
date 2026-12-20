import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Building2, CheckCircle2, Map, MapPin } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { EXPERIENCES } from '@/data/portfolioData';

const TENURE_HIGHLIGHTS = [
  { label: 'Current Company', value: 'Tekdi Technologies' },
  { label: 'Total Experience', value: '10+ Months' },
  { label: 'Core Production Stack', value: 'React · TS · Node · MongoDB' },
  { label: 'Workflow', value: 'Agile · PR Reviews · CI/CD' },
];

const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b-2 border-white/10 relative">
      <div className="section-shell">
        <SectionHeader
          index="02"
          eyebrow="Mission Log & Progress Map"
          title="Industry experience & progression"
          description="Over 10 months at Tekdi Technologies—growing from Full-Stack Intern to Full-Time Software Developer—building production web systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Mission Briefing Card */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-4 lg:sticky lg:top-24 gta-card p-6 space-y-5 border-t-4 border-t-vice-pink"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-vice-pink/20 border border-vice-pink/50 text-vice-pink">
                <Map className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl uppercase tracking-wider text-white gta-text-outline-sm">
                  Career Route
                </h3>
                <p className="text-xs font-mono text-vice-gold uppercase">Work History</p>
              </div>
            </div>

            <div className="space-y-3.5 pt-3 border-t border-white/15">
              {TENURE_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-vice-cyan">
                    {item.label}
                  </span>
                  <span className="text-base font-semibold text-white">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/15 text-sm text-white/75 leading-relaxed">
              Progressed from delivering UI components and API integrations during internship to owning full-stack feature releases and code reviews as a full-time engineer.
            </div>
          </motion.aside>

          {/* Right Progress Map Timeline */}
          <div className="lg:col-span-8 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-3.5 top-3 bottom-3 w-0.5 bg-gradient-to-b from-vice-gold via-vice-pink to-vice-cyan opacity-75"
            />

            <div className="space-y-6">
              {EXPERIENCES.map((exp, index) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="relative sm:pl-12"
                >
                  <span
                    aria-hidden="true"
                    className={`hidden sm:flex absolute left-1 top-7 h-5 w-5 rounded-full border-2 border-black items-center justify-center ${
                      exp.isCurrent
                        ? 'bg-vice-green shadow-[0_0_12px_rgba(74,222,128,0.85)]'
                        : 'bg-vice-gold'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-black" />
                  </span>

                  <div className="gta-card p-4 sm:p-6 lg:p-7 hover:border-vice-gold/70 transition-colors border-l-4 border-l-vice-orange">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[11px] font-mono uppercase tracking-widest text-vice-gold">
                            Checkpoint 0{EXPERIENCES.length - index}
                          </span>
                          <span
                            className={`px-2 py-0.5 text-xs font-mono font-bold uppercase border border-black ${
                              exp.isCurrent
                                ? 'bg-vice-green text-black'
                                : 'bg-white/15 text-white'
                            }`}
                          >
                            {exp.duration}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-white gta-text-outline-sm mt-1">
                          {exp.role}
                        </h3>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-base text-white/80">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-vice-pink">
                            <Building2 className="h-4 w-4" />
                            {exp.company}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-white/70">
                            <MapPin className="h-3.5 w-3.5 text-vice-cyan" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="text-xs font-mono text-vice-gold sm:text-right shrink-0 bg-black/60 px-2.5 py-1 border border-white/15">
                        {exp.period}
                      </div>
                    </div>

                    <p className="mt-4 text-base text-white/80 leading-relaxed">
                      {exp.summary}
                    </p>

                    {exp.recognitionBadge && (
                      <div className="mt-3 inline-flex flex-wrap items-center gap-1.5 px-3 py-1 bg-vice-gold/15 border border-vice-gold/65 text-vice-gold text-xs font-mono font-bold uppercase tracking-wide">
                        <span>{exp.recognitionBadge}</span>
                      </div>
                    )}

                    <ul className="mt-4 space-y-2.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-base text-white/90 leading-snug"
                        >
                          <CheckCircle2 className="h-4 w-4 text-vice-gold shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.subProjects && exp.subProjects.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-vice-gold/30 space-y-2.5">
                        <div className="text-[11px] font-mono uppercase tracking-widest text-vice-gold">
                          Key Client Story Missions
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {exp.subProjects.map((sub) => (
                            <a
                              key={sub.title}
                              href={sub.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center justify-between gap-2 bg-black/65 border border-white/20 hover:border-vice-gold p-3 transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-white group-hover:text-vice-gold truncate">
                                  {sub.title}
                                </div>
                                <div className="mt-0.5 flex items-center gap-2 text-[10px] font-mono uppercase">
                                  <span className="text-white/65">{sub.role}</span>
                                  <span
                                    className={
                                      sub.status === 'In Progress'
                                        ? 'text-vice-cyan'
                                        : 'text-vice-green'
                                    }
                                  >
                                    · {sub.status}
                                  </span>
                                </div>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-vice-gold shrink-0" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-black/65 border border-white/20 text-xs font-mono text-vice-cyan"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
