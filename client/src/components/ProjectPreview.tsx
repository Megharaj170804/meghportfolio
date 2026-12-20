import React from 'react';
import { type ProjectItem } from '@/data/portfolioData';

interface ProjectPreviewProps {
  type: ProjectItem['previewType'];
  title: string;
}

const PREVIEW_HOSTS: Record<ProjectItem['previewType'], string> = {
  tuli: 'tuliresearchcentre.org',
  ondc: 'ani.ondc.org',
  devpilot: 'devpilot.local · sse-live',
  skillgap: 'skill-gap-ai.vercel.app',
  vaani: 'vaani-rho.vercel.app',
  stockease: 'stockeasefi.netlify.app',
  edupath: 'edupathpro.vercel.app',
  messmate: 'messmates.vercel.app',
  mensfyt: 'mensfyt.com',
};

const VAANI_BAR_HEIGHTS = [35, 65, 90, 50, 80, 95, 60, 75, 45, 70, 55, 35];
const STOCKEASE_BAR_HEIGHTS = [42, 58, 48, 72, 65, 84, 92];
const ABSTRACT_CHART_HEIGHTS = [30, 52, 40, 68, 56, 78, 62, 86];

const ProjectPreview: React.FC<ProjectPreviewProps> = ({ type, title }) => {
  return (
    <div
      aria-label={`${title} interface preview`}
      className="h-48 w-full bg-vice-asphalt border-b-2 border-black flex flex-col overflow-hidden select-none"
    >
      {/* Vice Window Chrome */}
      <div className="h-7 px-3 border-b border-white/15 bg-black/80 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-vice-pink" />
          <span className="h-2 w-2 rounded-full bg-vice-orange" />
          <span className="h-2 w-2 rounded-full bg-vice-gold" />
        </div>
        <span className="text-[10px] font-mono text-white/65 truncate">
          {PREVIEW_HOSTS[type]}
        </span>
        <span className="w-6" />
      </div>

      {/* Bespoke Miniature UI */}
      <div className="flex-1 p-3.5 overflow-hidden bg-gradient-to-br from-[#191326] via-[#0f0c17] to-[#0b0a0f]">
        {type === 'tuli' && (
          <div className="h-full flex flex-col justify-between gap-2 relative">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-vice-gold/20 border border-vice-gold/60 text-vice-gold text-[10px] font-mono uppercase">
                Story Mission · Live Site
              </span>
              <span className="text-[10px] font-mono text-white/60">Public Web</span>
            </div>
            <div className="flex-1 grid grid-cols-12 gap-2.5 items-stretch">
              <div className="col-span-5 bg-gradient-to-br from-vice-pink/35 via-vice-orange/25 to-black border border-vice-gold/35 p-2.5 flex flex-col justify-end gta-halftone">
                <span className="font-display text-sm uppercase tracking-wider text-white gta-text-outline-sm leading-tight">
                  Research Portal
                </span>
                <span className="text-[9px] font-mono text-vice-gold uppercase">Stylized Preview</span>
              </div>
              <div className="col-span-7 flex flex-col justify-between gap-1.5">
                <div className="h-2.5 w-3/4 bg-white/25" />
                <div className="h-2 w-full bg-white/15" />
                <div className="h-2 w-5/6 bg-white/15" />
                <div className="grid grid-cols-2 gap-1.5 mt-1">
                  <div className="h-8 bg-black/70 border border-white/15" />
                  <div className="h-8 bg-black/70 border border-white/15" />
                </div>
              </div>
            </div>
          </div>
        )}

        {type === 'ondc' && (
          <div className="h-full flex flex-col justify-between gap-2 relative">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-vice-cyan/20 border border-vice-cyan/60 text-vice-cyan text-[10px] font-mono uppercase">
                Story Mission · In Progress
              </span>
              <span className="text-[10px] font-mono text-vice-gold uppercase">Concept Art</span>
            </div>
            <div className="flex-1 flex flex-col justify-between bg-black/65 border border-white/15 p-2.5 gap-2">
              <div className="grid grid-cols-3 gap-2">
                <div className="h-5 bg-white/10 border border-white/10" />
                <div className="h-5 bg-white/10 border border-white/10" />
                <div className="h-5 bg-white/10 border border-white/10" />
              </div>
              <div className="flex-1 flex items-end gap-1.5 pt-1">
                {ABSTRACT_CHART_HEIGHTS.map((height, idx) => (
                  <div
                    key={idx}
                    className="flex-1 bg-gradient-to-t from-vice-pink/75 via-vice-orange/75 to-vice-gold/80 opacity-85"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {type === 'devpilot' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-vice-pink/20 border border-vice-pink/50 text-vice-pink text-[10px] font-mono uppercase">
                PR → Redmine Sync
              </span>
              <span className="text-[10px] font-mono text-vice-green">● SSE Live</span>
            </div>
            <div className="grid grid-cols-3 gap-2 flex-1">
              {['Canvas', 'Kanban', 'Outline'].map((mode, idx) => (
                <div
                  key={mode}
                  className="bg-black/70 border border-white/15 p-2 flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-vice-gold">{mode}</span>
                  <div className="space-y-1">
                    <span className={`block h-1.5 w-full ${idx === 1 ? 'bg-vice-pink/70' : 'bg-white/20'}`} />
                    <span className="block h-1.5 w-3/4 bg-vice-cyan/50" />
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-black/70 border border-white/15 px-2.5 py-1.5 flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/80 truncate">Gemini + Groq · EOD Ready</span>
              <span className="text-vice-gold shrink-0 ml-2">7 Modules</span>
            </div>
          </div>
        )}

        {type === 'skillgap' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-vice-pink">
                  Gemini Roadmap Engine
                </div>
                <div className="text-xs font-semibold text-white">
                  Team Readiness Overview
                </div>
              </div>
              <span className="px-2 py-0.5 bg-vice-green/20 border border-vice-green/40 text-vice-green text-[10px] font-mono">
                +24% Velocity
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'React / TS', pct: '88%' },
                { label: 'Node APIs', pct: '76%' },
                { label: 'System Design', pct: '64%' },
              ].map((row) => (
                <div key={row.label} className="bg-black/70 border border-white/15 p-2">
                  <div className="text-[10px] text-white/65">{row.label}</div>
                  <div className="text-xs font-mono font-bold text-vice-gold mt-0.5">
                    {row.pct}
                  </div>
                </div>
              ))}
            </div>
            <div className="h-2 w-full bg-white/15 overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-vice-pink to-vice-gold" />
            </div>
          </div>
        )}

        {type === 'vaani' && (
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 bg-vice-pink/20 border border-vice-pink/40 text-vice-pink text-[10px] font-mono">
                Live · EN / HI / MR
              </span>
              <span className="text-[10px] font-mono text-vice-green">● 180ms latency</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 h-16 my-1">
              {VAANI_BAR_HEIGHTS.map((height, idx) => (
                <span
                  key={idx}
                  className="w-1.5 bg-gradient-to-t from-vice-pink via-vice-orange to-vice-gold"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="bg-black/70 border border-white/15 px-2.5 py-1.5 flex items-center justify-between">
              <span className="text-[10px] font-mono text-white/80 truncate">
                “नमस्ते, आज मैं आपकी क्या सहायता कर सकता हूँ?”
              </span>
              <span className="text-[10px] font-mono text-vice-cyan ml-2 shrink-0">94% Tone</span>
            </div>
          </div>
        )}

        {type === 'stockease' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Live Stock Telemetry</span>
              <span className="px-2 py-0.5 bg-vice-orange/20 border border-vice-orange/50 text-vice-orange text-[10px] font-mono">
                3 Low-Stock Alerts
              </span>
            </div>
            <div className="flex-1 grid grid-cols-12 gap-2 items-end bg-black/65 border border-white/15 p-2.5">
              <div className="col-span-7 flex items-end gap-1.5 h-16">
                {STOCKEASE_BAR_HEIGHTS.map((height, idx) => (
                  <div
                    key={idx}
                    className="flex-1 bg-gradient-to-t from-vice-cyan/70 to-vice-gold"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="col-span-5 space-y-1.5 text-[10px] font-mono">
                <div className="flex justify-between text-white/65">
                  <span>SKUs</span>
                  <span className="text-vice-gold font-bold">1,420</span>
                </div>
                <div className="flex justify-between text-white/65">
                  <span>Sync</span>
                  <span className="text-vice-green">Firestore</span>
                </div>
                <div className="flex justify-between text-white/65">
                  <span>Mobile</span>
                  <span className="text-vice-cyan">RN App</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {type === 'edupath' && (
          <div className="h-full flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Career Path Matcher</span>
              <span className="text-[10px] font-mono text-vice-cyan">Next.js SSR</span>
            </div>
            <div className="grid grid-cols-3 gap-2 flex-1">
              {[
                { track: 'Full-Stack', match: '96% fit' },
                { track: 'Cloud Eng', match: '89% fit' },
                { track: 'AI / ML', match: '84% fit' },
              ].map((card) => (
                <div
                  key={card.track}
                  className="bg-black/70 border border-white/15 p-2 flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-vice-gold">{card.match}</span>
                  <span className="text-xs font-semibold text-white">{card.track}</span>
                  <span className="h-1 w-full bg-white/15">
                    <span className="block h-full w-4/5 bg-vice-pink" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'messmate' && (
          <div className="h-full grid grid-cols-12 gap-2.5 items-center">
            <div className="col-span-4 h-full bg-black/70 border border-white/15 p-2 flex flex-col items-center justify-center gap-1.5">
              <div className="grid grid-cols-3 gap-1 p-1.5 bg-white">
                {Array.from({ length: 9 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2 w-2 ${
                      idx % 2 === 0 ? 'bg-black' : 'bg-vice-pink'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-vice-gold">QR Check-in</span>
            </div>
            <div className="col-span-8 h-full bg-black/70 border border-white/15 p-2.5 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-white">Today’s Meal Ledger</span>
                <span className="text-[10px] font-mono text-vice-green">Synced</span>
              </div>
              <div className="space-y-1 text-[10px] font-mono text-white/70">
                <div className="flex justify-between">
                  <span>Breakfast · Checked</span>
                  <span className="text-white">08:15 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Lunch · Active</span>
                  <span className="text-vice-gold">QR Ready</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {type === 'mensfyt' && (
          <div className="h-full grid grid-cols-12 gap-2.5 items-stretch">
            <div className="col-span-5 bg-black/70 border border-white/15 p-2.5 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-vice-orange uppercase">Curated Drop</span>
              <div className="text-xs font-semibold text-white">Tailored Essentials</div>
              <span className="px-2 py-0.5 bg-vice-pink text-white text-[10px] font-mono font-bold text-center uppercase">
                Production Store
              </span>
            </div>
            <div className="col-span-7 bg-black/70 border border-white/15 p-2.5 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-white/70">Catalog Filters</span>
                <span className="text-[10px] font-mono text-vice-cyan">MySQL + Express</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {['Slim Fit', 'Oversized', 'Linen', 'Chinos'].map((chip) => (
                  <span
                    key={chip}
                    className="px-1.5 py-0.5 bg-white/10 border border-white/15 text-[10px] text-vice-gold"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <div className="h-1.5 w-full bg-white/15 overflow-hidden">
                <div className="h-full w-2/3 bg-gradient-to-r from-vice-pink to-vice-orange" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectPreview;
