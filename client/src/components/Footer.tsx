import React from 'react';
import { Github, Linkedin, Terminal } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenCommandPalette: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCommandPalette }) => {
  return (
    <footer className="bg-black border-t-2 border-vice-pink/50 py-10 pb-24 lg:pb-12">
      <div className="section-shell flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="font-display text-xl uppercase tracking-wider text-white gta-text-outline-sm">
            {PROFILE.name}
            <span className="font-mono text-xs text-vice-gold ml-2">
              · {PROFILE.role} at {PROFILE.company}
            </span>
          </div>
          <p className="text-xs text-white/60 mt-1 font-mono">
            &copy; {new Date().getFullYear()} Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-subtitle uppercase tracking-wider text-white/75">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                playGtaSound('click');
                onNavigate(item.id);
              }}
              className="hover:text-vice-gold transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              playGtaSound('click');
              onOpenCommandPalette();
            }}
            className="px-2 py-0.5 bg-white/10 border border-white/25 font-mono text-[11px] hover:border-vice-cyan hover:text-vice-cyan transition-colors"
          >
            ⌘K
          </button>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 bg-white/10 border border-white/20 text-white hover:border-vice-pink hover:text-vice-pink transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 bg-white/10 border border-white/20 text-white hover:border-vice-cyan hover:text-vice-cyan transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.hackerrank}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="HackerRank"
            className="p-2 bg-white/10 border border-white/20 text-white hover:border-vice-green hover:text-vice-green transition-colors"
          >
            <Terminal className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
