import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers, Star, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import ProjectPreview from '@/components/ProjectPreview';
import SectionHeader from '@/components/SectionHeader';
import { DEFAULT_MISSION_META, PROJECT_MISSION_META } from '@/data/gtaConfig';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface ProjectsSectionProps {
  onMissionPassed?: (title: string, rewardText: string, bannerTitle?: string) => void;
}

const DIFFICULTY_BADGE_CLASSES: Record<string, string> = {
  HEIST: 'bg-vice-pink text-white',
  HIGH: 'bg-vice-orange text-black',
  MEDIUM: 'bg-vice-gold text-black',
  LOW: 'bg-vice-green text-black',
};

const MAX_CARD_WANTED_STARS = 5;
const DEFAULT_STORY_WANTED_LEVEL = 4;

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onMissionPassed }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const storyMissions = useMemo(
    () => filteredProjects.filter((project) => project.missionType === 'story'),
    [filteredProjects],
  );

  const sideMissions = useMemo(
    () => filteredProjects.filter((project) => project.missionType !== 'story'),
    [filteredProjects],
  );

  const handleOpenMission = (project: ProjectItem) => {
    const meta = PROJECT_MISSION_META[project.id] ?? DEFAULT_MISSION_META;
    const isInProgress = project.status === 'in-progress';
    const bannerTitle = isInProgress ? 'Mission In Progress' : 'Mission Passed!';
    const rewardDisplay = project.rewardText ?? `REWARD ${meta.reward} · +${meta.respectPoints} RESPECT`;

    playGtaSound(isInProgress ? 'click' : 'missionPassed');
    onMissionPassed?.(
      project.title,
      isInProgress
        ? `ACTIVE FRONTEND OWNERSHIP · +${meta.respectPoints} RESPECT`
        : project.isClientWork
          ? `CLIENT WORK · +${meta.respectPoints} RESPECT`
          : rewardDisplay,
      bannerTitle,
    );
    setActiveProject(project);
  };

  const renderMissionCard = (project: ProjectItem, index: number) => {
    const mission = PROJECT_MISSION_META[project.id] ?? DEFAULT_MISSION_META;
    const isStory = project.missionType === 'story';
    const isInProgress = project.status === 'in-progress';
    const badgeClass = DIFFICULTY_BADGE_CLASSES[mission.difficulty] ?? 'bg-vice-gold text-black';

    return (
      <motion.article
        key={project.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35, delay: index * 0.05 }}
        onMouseEnter={() => playGtaSound('hover')}
        className={`group relative gta-card overflow-hidden flex flex-col transition-colors ${
          isStory
            ? 'border-vice-gold/70 shadow-[0_0_24px_rgba(245,197,66,0.12)] hover:border-vice-gold'
            : 'hover:border-vice-gold'
        }`}
      >
        {/* Mission Preview + Hover Status Banner */}
        <button
          type="button"
          onClick={() => handleOpenMission(project)}
          className="relative text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-vice-gold overflow-hidden"
        >
          <ProjectPreview type={project.previewType} title={project.title} />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/72 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-4 text-center"
          >
            <span
              className={`font-display text-2xl sm:text-3xl uppercase tracking-wider ${
                isInProgress ? 'text-vice-cyan' : 'text-vice-gold gta-gold-glow'
              }`}
            >
              {isInProgress ? 'Mission In Progress' : 'Mission Passed!'}
            </span>
            <span className="mt-1 font-mono text-xs text-vice-green font-bold uppercase tracking-wider">
              +{mission.respectPoints} Respect{!project.isClientWork && ` · ${mission.reward}`}
            </span>
            <span className="mt-2 px-3 py-1 bg-vice-pink border border-black text-[11px] font-mono uppercase text-white">
              Click for Cutscene Brief
            </span>
          </div>
        </button>

        <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
          <div>
            {/* Story Mission & Client Work badges */}
            {isStory && (
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-vice-gold/25">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 bg-vice-gold text-black border border-black text-[10px] font-mono font-bold uppercase tracking-wider">
                    Story Mission
                  </span>
                  {project.isClientWork ? (
                    <span className="px-2 py-0.5 bg-vice-pink/20 border border-vice-pink/60 text-vice-pink text-[10px] font-mono font-bold uppercase">
                      Client Work
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 bg-vice-orange/20 border border-vice-orange/60 text-vice-orange text-[10px] font-mono font-bold uppercase">
                      Daily Tool
                    </span>
                  )}
                  {isInProgress && (
                    <span className="px-2 py-0.5 bg-vice-cyan/20 border border-vice-cyan/60 text-vice-cyan text-[10px] font-mono font-bold uppercase">
                      In Progress
                    </span>
                  )}
                </div>

                {/* Wanted level flourish for Story Missions */}
                <div
                  className="inline-flex items-center gap-0.5"
                  title={`Wanted level ${mission.wantedLevel ?? DEFAULT_STORY_WANTED_LEVEL}/${MAX_CARD_WANTED_STARS} · Respect +`}
                >
                  {Array.from({ length: MAX_CARD_WANTED_STARS }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`h-3 w-3 ${
                        starIdx < (mission.wantedLevel ?? DEFAULT_STORY_WANTED_LEVEL)
                          ? 'fill-vice-gold text-black'
                          : 'fill-white/15 text-black/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span
                className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase border border-black ${badgeClass}`}
              >
                {mission.difficulty}
              </span>
              <span className="text-xs font-mono font-bold text-vice-green">
                {project.isClientWork ? `Respect +${mission.respectPoints}` : `Reward: ${mission.reward}`}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-white/60 mb-1">
              <span className="text-vice-cyan">{project.category}</span>
              <span>{project.period}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-white gta-text-outline-sm group-hover:text-vice-gold transition-colors">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-vice-orange">
              {project.tagline}
            </p>

            <p className="mt-3 text-base text-white/80 leading-snug">
              {project.rewardText ?? project.description}
            </p>

            <div className="mt-4 bg-black/55 border-l-2 border-l-vice-gold p-3">
              <div className="text-[10px] font-mono uppercase tracking-widest text-vice-gold mb-1 flex items-center gap-1.5">
                <Trophy className="h-3 w-3" />
                <span>{project.isClientWork ? 'Role & Scope' : `Bonus Objective · ${mission.clientLabel}`}</span>
              </div>
              <p className="text-xs text-white/85 leading-relaxed">
                {project.roleSummary}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/15 space-y-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">
                Stack Objectives
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/10 border border-white/15 text-[11px] font-mono text-vice-cyan"
                  >
                    <CheckCircle2 className="h-2.5 w-2.5 text-vice-green shrink-0" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleOpenMission(project)}
                className="px-2.5 h-8 rounded-none text-xs font-mono uppercase text-vice-gold hover:text-black hover:bg-vice-gold"
              >
                <Layers className="h-3.5 w-3.5 mr-1.5" />
                Briefing
              </Button>

              <div className="flex items-center gap-2">
                {project.repoUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 rounded-none border-white/30 bg-black/60 text-xs font-mono uppercase text-white hover:border-vice-cyan hover:text-vice-cyan"
                    asChild
                  >
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-3.5 w-3.5 mr-1.5" />
                      Code
                    </a>
                  </Button>
                )}
                {project.demoUrl && (
                  <Button
                    size="sm"
                    className="h-8 rounded-none bg-vice-pink border border-black text-xs font-mono font-bold uppercase text-white hover:bg-vice-orange"
                    asChild
                  >
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playGtaSound(isInProgress ? 'click' : 'cash')}
                    >
                      {isStory ? 'Play Mission' : 'Play Live'}
                      <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-vice-slate/70 border-b-2 border-white/10 relative overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 gta-asphalt-grid opacity-30" />

      <div className="relative section-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="03"
              eyebrow="Mission Select"
              title="Featured full-stack & AI projects"
              description="Professional client Story Missions from Tekdi Technologies alongside personal Side Missions built with React, TypeScript, Node.js, and Gemini."
            />
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter missions by category"
            className="inline-flex flex-wrap gap-1.5 p-1 bg-black/75 border border-white/20 self-start"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => {
                    playGtaSound('click');
                    setSelectedCategory(category);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                    isSelected
                      ? 'bg-vice-pink text-white font-bold'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-12">
          {/* STORY MISSIONS (Professional Client Work) */}
          {storyMissions.length > 0 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3 border-b border-vice-gold/40 pb-2.5">
                <span className="px-2.5 py-1 bg-vice-gold text-black border border-black font-display text-lg uppercase tracking-wider">
                  Story Missions
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-white/70">
                  Client Work &amp; Daily Automation
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {storyMissions.map((project, index) => renderMissionCard(project, index))}
              </div>
            </div>
          )}

          {/* SIDE MISSIONS (Personal Projects) */}
          {sideMissions.length > 0 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3 border-b border-white/20 pb-2.5">
                <span className="px-2.5 py-1 bg-white/10 text-vice-cyan border border-white/20 font-display text-lg uppercase tracking-wider">
                  Side Missions
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-white/70">
                  Personal Projects &amp; Experiments
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sideMissions.map((project, index) => renderMissionCard(project, index))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mission Briefing Cutscene Modal */}
      <Dialog
        open={activeProject !== null}
        onOpenChange={(open) => {
          if (!open) {
            setActiveProject(null);
          }
        }}
      >
        {activeProject && (
          <DialogContent className="w-[94vw] max-w-2xl max-h-[88dvh] overflow-y-auto p-4 sm:p-6 bg-vice-slate border-2 border-vice-gold text-white rounded-none">
            {(() => {
              const meta = PROJECT_MISSION_META[activeProject.id] ?? DEFAULT_MISSION_META;
              const isInProgress = activeProject.status === 'in-progress';
              const isStory = activeProject.missionType === 'story';

              return (
                <>
                  <DialogHeader>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase mb-1">
                      {isStory && (
                        <span className="px-2 py-0.5 bg-vice-gold text-black border border-black font-bold">
                          Story Mission
                        </span>
                      )}
                      {isInProgress && (
                        <span className="px-2 py-0.5 bg-vice-cyan/20 border border-vice-cyan/60 text-vice-cyan font-bold">
                          In Progress
                        </span>
                      )}
                      <span className="text-vice-pink font-bold">{activeProject.category}</span>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="text-white/70">{activeProject.period}</span>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="text-vice-green font-bold">
                        {activeProject.isClientWork
                          ? `Respect +${meta.respectPoints}`
                          : `Reward: ${meta.reward}`}
                      </span>
                    </div>
                    <DialogTitle className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-vice-gold gta-text-outline-sm">
                      {activeProject.title}
                    </DialogTitle>
                    <DialogDescription className="text-base text-white/80">
                      {activeProject.tagline}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-5 mt-2">
                    <div className="overflow-hidden border-2 border-black">
                      <ProjectPreview
                        type={activeProject.previewType}
                        title={activeProject.title}
                      />
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-vice-cyan mb-1.5">
                        Mission Brief
                      </h4>
                      <p className="text-base text-white/90 leading-relaxed">
                        {activeProject.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-vice-gold mb-2">
                        {isStory ? 'My Frontend Contributions' : 'Architecture & Objectives Completed'}
                      </h4>
                      <ul className="space-y-2">
                        {activeProject.architectureHighlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-white/85 leading-snug"
                          >
                            <CheckCircle2 className="h-4 w-4 text-vice-green shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-black/70 border border-white/20 text-xs font-mono text-vice-cyan"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/15 flex flex-wrap justify-end gap-3">
                      {activeProject.repoUrl && (
                        <Button
                          variant="outline"
                          className="rounded-none border-white/30 bg-black/60 text-white hover:border-vice-cyan font-mono text-xs uppercase"
                          asChild
                        >
                          <a href={activeProject.repoUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            View Repository
                          </a>
                        </Button>
                      )}
                      {activeProject.demoUrl && (
                        <Button
                          className="rounded-none bg-vice-gold text-black hover:bg-vice-orange border border-black font-mono text-xs font-bold uppercase"
                          asChild
                        >
                          <a href={activeProject.demoUrl} target="_blank" rel="noopener noreferrer">
                            {isStory ? 'Play Mission' : 'Open Live Demo'}
                            <ArrowUpRight className="h-4 w-4 ml-1.5" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </>
              );
            })()}
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
