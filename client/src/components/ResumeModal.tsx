import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import resumePdf from '@/assets/Megharaj_Dandgavhal_Resume.pdf';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type ResumeTab = 'styled' | 'pdf';

const ResumeModal: React.FC<ResumeModalProps> = ({ open, onOpenChange }) => {
  const [activeTab, setActiveTab] = useState<ResumeTab>('styled');

  const switchTab = (tab: ResumeTab) => {
    playGtaSound('click');
    setActiveTab(tab);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl w-[95vw] h-[89dvh] flex flex-col p-0 gap-0 overflow-hidden bg-vice-asphalt border-2 border-vice-gold shadow-[0_0_0_2px_#000,0_0_40px_rgba(255,46,147,0.22)] rounded-none">
        {/* Top Sunset Accent Stripe */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-vice-pink via-vice-orange to-vice-gold shrink-0"
        />

        {/* Modal Header (generous pr-14 so the close X never collides with buttons) */}
        <DialogHeader className="px-4 sm:px-6 py-3.5 pr-14 border-b border-white/15 bg-gradient-to-r from-[#1c132b] via-[#120f1c] to-[#0b0a0f] flex flex-col md:flex-row md:items-center md:justify-between gap-3 space-y-0 text-left shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-vice-pink/20 border border-vice-pink/60 text-vice-pink shrink-0">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <DialogTitle className="font-display text-xl sm:text-2xl uppercase tracking-wider text-vice-gold gta-text-outline-sm truncate">
                {PROFILE.name} — Resume
              </DialogTitle>
              <DialogDescription className="text-xs font-mono text-white/70 truncate">
                {PROFILE.role} · {PROFILE.company} · {PROFILE.location}
              </DialogDescription>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* View Switcher */}
            <div className="inline-flex border border-white/25 bg-black/75 p-0.5">
              <button
                type="button"
                onClick={() => switchTab('styled')}
                className={`px-2.5 py-1 text-[11px] font-mono uppercase transition-colors ${
                  activeTab === 'styled'
                    ? 'bg-vice-pink text-white font-bold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Themed View
              </button>
              <button
                type="button"
                onClick={() => switchTab('pdf')}
                className={`px-2.5 py-1 text-[11px] font-mono uppercase transition-colors ${
                  activeTab === 'pdf'
                    ? 'bg-vice-gold text-black font-bold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Original PDF
              </button>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="h-8 rounded-none border-white/30 bg-black/70 text-white hover:border-vice-cyan hover:text-vice-cyan font-mono text-[11px] uppercase"
              asChild
            >
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playGtaSound('click')}
              >
                <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                Open Tab
              </a>
            </Button>

            <Button
              size="sm"
              className="h-8 rounded-none bg-vice-gold text-black hover:bg-vice-orange border border-black font-mono text-[11px] font-bold uppercase"
              asChild
            >
              <a
                href={resumePdf}
                download={PROFILE.resumeFileName}
                onClick={() => playGtaSound('cash')}
              >
                <Download className="h-3.5 w-3.5 mr-1.5" />
                Download PDF
              </a>
            </Button>
          </div>
        </DialogHeader>

        {/* Modal Body */}
        {activeTab === 'styled' ? (
          <div className="flex-1 min-h-0 overflow-y-auto gta-scroll p-4 sm:p-7 space-y-6 gta-asphalt-grid">
            {/* Resume Identity Banner */}
            <div className="gta-card border-l-4 border-l-vice-pink p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wider text-white gta-text-outline-sm">
                  {PROFILE.name}
                </h2>
                <p className="font-subtitle text-xl uppercase tracking-wider text-vice-gold mt-0.5">
                  Frontend / Full-Stack &amp; AI-Native Developer
                </p>
                <p className="mt-2 text-sm text-white/80 max-w-2xl leading-relaxed">
                  {PROFILE.subheadline}
                </p>
              </div>
              <div className="space-y-1.5 text-xs font-mono text-white/80 shrink-0">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-vice-pink shrink-0" />
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-vice-gold">
                    {PROFILE.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-vice-cyan shrink-0" />
                  <a href={`tel:${PROFILE.phone}`} className="hover:text-vice-gold">
                    {PROFILE.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-vice-orange shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-vice-gold border-b border-vice-gold/30 pb-1.5">
                <Briefcase className="h-4 w-4" />
                <span>Experience</span>
              </div>
              <div className="space-y-3">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="bg-black/65 border border-white/15 p-4 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-subtitle text-xl uppercase tracking-wide text-white">
                          {exp.role}
                        </span>
                        <span className="text-xs font-mono text-vice-pink ml-2">
                          {exp.company}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-vice-gold">{exp.period}</span>
                    </div>
                    <p className="text-sm text-white/80 leading-snug">{exp.summary}</p>
                    <ul className="space-y-1 text-xs text-white/75 list-disc list-inside">
                      {exp.highlights.slice(0, 3).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-vice-pink border-b border-vice-pink/30 pb-1.5">
                <Sparkles className="h-4 w-4" />
                <span>Key Projects</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="bg-black/65 border border-white/15 p-3.5 flex flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-subtitle text-lg uppercase tracking-wide text-white leading-tight">
                          {proj.title}
                        </span>
                        {proj.demoUrl && (
                          <a
                            href={proj.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-vice-gold hover:text-vice-cyan shrink-0"
                            aria-label={`Open ${proj.title}`}
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-white/75 mt-1 leading-snug">
                        {proj.rewardText ?? proj.tagline}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {proj.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-1.5 py-0.5 bg-white/10 text-[10px] font-mono text-vice-cyan"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Education */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-vice-cyan border-b border-vice-cyan/30 pb-1.5">
                  <Sparkles className="h-4 w-4" />
                  <span>Skills</span>
                </div>
                <div className="bg-black/65 border border-white/15 p-4 space-y-2.5">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="text-xs">
                      <span className="font-mono uppercase text-vice-gold font-bold">
                        {cat.title}:{' '}
                      </span>
                      <span className="text-white/80">
                        {cat.skills.map((s) => s.name).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-vice-orange border-b border-vice-orange/30 pb-1.5">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education &amp; Top Awards</span>
                </div>
                <div className="bg-black/65 border border-white/15 p-4 space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="flex items-start justify-between gap-2 text-xs">
                      <div>
                        <div className="font-semibold text-white">{edu.degree}</div>
                        <div className="text-white/65">{edu.institution}</div>
                      </div>
                      <span className="font-mono text-vice-gold font-bold shrink-0">
                        {edu.score}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-white/10 space-y-1">
                    {ACHIEVEMENTS.slice(0, 2).map((ach) => (
                      <div key={ach.title} className="flex items-center gap-1.5 text-xs text-white/80">
                        <Award className="h-3.5 w-3.5 text-vice-gold shrink-0" />
                        <span className="truncate">
                          <span className="text-vice-gold font-semibold">{ach.outcome}</span> — {ach.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications Strip */}
            <div className="bg-black/65 border border-white/15 px-4 py-3 text-xs">
              <span className="font-mono uppercase tracking-wider text-vice-pink font-bold mr-2">
                Certifications ({CERTIFICATIONS.length}):
              </span>
              <span className="text-white/80">
                {CERTIFICATIONS.map((c) => `${c.title} (${c.provider})`).join(' · ')}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 bg-[#14121d] p-2 sm:p-3 overflow-hidden">
            <div className="w-full h-full border border-white/15 bg-black overflow-hidden">
              <iframe
                src={`${resumePdf}#toolbar=1&navpanes=0&view=FitH`}
                title={`${PROFILE.name} Resume PDF`}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}

        {/* Footer Status Strip */}
        <div className="px-4 sm:px-6 py-2 bg-black/90 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-white/60 shrink-0">
          <span>{PROFILE.resumeFileName}</span>
          <span className="text-vice-green">● Updated &amp; Ready to Download</span>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResumeModal;
