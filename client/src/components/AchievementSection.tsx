import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/SectionHeader";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type CertificationItem,
} from "@/data/portfolioData";

const AchievementSection: React.FC = () => {
  const featuredTrophy = ACHIEVEMENTS.find((item) => item.isFeatured);
  const otherAchievements = ACHIEVEMENTS.filter((item) => !item.isFeatured);

  const aiTrainingCerts = CERTIFICATIONS.filter(
    (cert) => cert.group === "AI Training",
  );
  const otherCerts = CERTIFICATIONS.filter(
    (cert) => cert.group !== "AI Training",
  );

  const renderCertificationCard = (
    cert: CertificationItem,
    index: number,
    isAiRow: boolean,
  ) => (
    <motion.div
      key={cert.title}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className={`h-full gta-card p-4 sm:p-5 border-l-4 transition-colors flex flex-col justify-between gap-3 ${
        isAiRow
          ? "border-l-vice-pink hover:border-vice-gold"
          : "border-l-vice-cyan hover:border-vice-gold"
      }`}
    >
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-start gap-2.5 min-w-0">
            <span
              className={`p-1.5 border border-black shrink-0 mt-0.5 ${
                isAiRow
                  ? "bg-vice-pink/20 text-vice-pink"
                  : "bg-vice-cyan/20 text-vice-cyan"
              }`}
            >
              {isAiRow ? (
                <Sparkles className="h-4 w-4" />
              ) : (
                <BadgeCheck className="h-4 w-4" />
              )}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-vice-green font-bold">
                  Unlocked Badge
                </span>
                {cert.date && (
                  <span className="text-[10px] font-mono text-white/60">
                    · {cert.date}
                  </span>
                )}
              </div>
              <h3 className="font-subtitle text-xl uppercase tracking-wide text-white gta-text-outline-sm leading-tight mt-0.5">
                {cert.title}
              </h3>
              <p className="text-xs font-mono text-vice-orange mt-0.5">
                {cert.provider}
              </p>
            </div>
          </div>
          <span className="px-2 py-0.5 bg-vice-cyan/15 border border-vice-cyan/45 text-[10px] font-mono text-vice-cyan uppercase shrink-0">
            {cert.focus}
          </span>
        </div>

        <p className="text-sm text-white/80 leading-snug">{cert.description}</p>
      </div>

      {cert.credentialUrl && (
        <div className="pt-2 border-t border-white/10">
          <Button
            size="sm"
            variant="outline"
            asChild
            className="h-8 rounded-none border-vice-gold/60 bg-black/60 text-[11px] font-mono uppercase text-vice-gold hover:bg-vice-gold hover:text-black"
          >
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Credential
              <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
            </a>
          </Button>
        </div>
      )}
    </motion.div>
  );

  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 bg-vice-slate/70 border-b-2 border-white/10 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 gta-asphalt-grid opacity-30"
      />

      <div className="relative section-shell space-y-12">
        <div className="[&>div]:mb-0">
          <SectionHeader
            index="05"
            eyebrow="Trophies & Licenses"
            title="Hackathons & certifications"
            description="Competitive engineering recognition across 24-hour hackathons alongside unlocked AI training and cloud certification badges."
          />
        </div>

        {/* TOP FEATURED TROPHY: Magic of Creation Hackathon (ThreadAI) */}
        {featuredTrophy && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4 }}
            className="gta-card border-2 border-vice-gold/75 shadow-[0_0_32px_rgba(245,197,66,0.14)] overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Stylized Trophy Crest */}
              <div className="lg:col-span-4 relative min-h-[190px] lg:min-h-full bg-gradient-to-br from-vice-pink/35 via-vice-orange/25 to-black border-b lg:border-b-0 lg:border-r border-vice-gold/40 overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 gta-halftone opacity-45"
                />
                <div className="relative z-10 flex flex-col items-center gap-2.5">
                  <span className="p-4 bg-black/75 border-2 border-vice-gold shadow-[0_0_24px_rgba(245,197,66,0.4)]">
                    <Trophy className="h-10 w-10 text-vice-gold" />
                  </span>
                  <span className="font-display text-2xl uppercase tracking-wider text-white gta-text-outline-sm">
                    {featuredTrophy.projectName ?? "Featured Trophy"}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-vice-gold bg-black/75 px-3 py-1 border border-vice-gold/50">
                    {featuredTrophy.outcome}
                  </span>
                </div>
              </div>

              {/* Trophy Details */}
              <div className="lg:col-span-8 p-5 sm:p-7 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 bg-vice-gold text-black border border-black text-xs font-mono font-bold uppercase tracking-wider">
                      {featuredTrophy.outcome}
                    </span>
                    {featuredTrophy.respectBonus && (
                      <span className="px-2.5 py-1 bg-vice-green/20 border border-vice-green/60 text-vice-green text-xs font-mono font-bold uppercase">
                        Respect +
                      </span>
                    )}
                    {featuredTrophy.isTeamProject && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-vice-pink/20 border border-vice-pink/60 text-vice-pink text-xs font-mono font-bold uppercase">
                        <Users className="h-3.5 w-3.5" />
                        Team Project
                        {featuredTrophy.teamLabel
                          ? ` · ${featuredTrophy.teamLabel}`
                          : ""}
                      </span>
                    )}
                    <span className="text-xs font-mono text-white/70 ml-auto">
                      {featuredTrophy.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-4xl uppercase tracking-wide text-white gta-text-outline-sm">
                      {featuredTrophy.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-vice-cyan mt-1">
                      Project: {featuredTrophy.projectName} ·{" "}
                      {featuredTrophy.event}
                    </p>
                  </div>

                  <p className="text-base text-white/85 leading-relaxed">
                    {featuredTrophy.description}
                  </p>

                  {featuredTrophy.contribution && (
                    <div className="bg-black/60 border-l-2 border-l-vice-gold px-3.5 py-2.5">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-vice-gold mb-0.5">
                        What We Built
                      </div>
                      <p className="text-sm text-white/85">
                        {featuredTrophy.contribution}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* AI Training Unlocked Badges Row (4 Anthropic Certifications) */}
        {aiTrainingCerts.length > 0 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 border-b border-vice-pink/40 pb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-vice-pink text-white border border-black font-display text-lg uppercase tracking-wider">
                <Sparkles className="h-4 w-4" />
                AI Training
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-white/70">
                Unlocked Certification Badges · Anthropic
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {aiTrainingCerts.map((cert, index) =>
                renderCertificationCard(cert, index, true),
              )}
            </div>
          </div>
        )}

        {/* Remaining Hackathons & Core Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-vice-gold pb-1">
              <Award className="h-4 w-4" />
              <span>Hackathons &amp; Awards</span>
            </div>

            <div className="space-y-4">
              {otherAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="gta-card p-4 sm:p-6 border-l-4 border-l-vice-gold hover:border-vice-pink transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3">
                    <div className="min-w-0">
                      <h3 className="font-subtitle text-xl sm:text-2xl uppercase tracking-wide text-white gta-text-outline-sm">
                        {achievement.title}
                      </h3>
                      <p className="text-xs font-mono text-vice-pink mt-1">
                        {achievement.event}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-block px-2.5 py-0.5 bg-vice-gold text-black border border-black text-[11px] font-mono font-bold uppercase">
                        {achievement.outcome}
                      </span>
                      <div className="mt-1 text-[11px] font-mono text-white/60">
                        {achievement.period}
                      </div>
                    </div>
                  </div>
                  <p className="text-base text-white/80 leading-snug">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-vice-cyan pb-1">
              <ShieldCheck className="h-4 w-4" />
              <span>Certifications</span>
            </div>

            <div className="space-y-4">
              {otherCerts.map((cert, index) =>
                renderCertificationCard(cert, index, false),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementSection;
