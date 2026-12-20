import React from 'react';
import { ChevronDown, Maximize2 } from 'lucide-react';
import { GTA_HUD, GTA_SECTIONS, type GtaSectionMeta } from '@/data/gtaConfig';
import { playGtaSound } from '@/lib/gtaSound';

export const MAP_VIEW_W = 200;
export const MAP_VIEW_H = 120;
const PERCENT_MAX = 100;

export const DISTRICT_BY_SECTION: Record<string, string> = {
  hero: 'Downtown',
  about: 'Midtown',
  experience: 'Tech Park',
  projects: 'Causeway',
  skills: 'Vice Beach',
  achievements: 'Marina',
  contact: 'Starfish Cay',
};

const CITY_BLOCKS = [
  // Mainland left blocks
  { x: 10, y: 12, w: 18, h: 12 },
  { x: 32, y: 10, w: 14, h: 14 },
  { x: 52, y: 14, w: 16, h: 10 },
  { x: 12, y: 30, w: 14, h: 16 },
  { x: 30, y: 32, w: 20, h: 12 },
  { x: 10, y: 52, w: 18, h: 14 },
  { x: 34, y: 58, w: 14, h: 12 },
  { x: 14, y: 74, w: 14, h: 12 },
  { x: 32, y: 80, w: 18, h: 14 },
  // Central island blocks
  { x: 80, y: 58, w: 12, h: 10 },
  { x: 96, y: 56, w: 10, h: 12 },
  { x: 86, y: 74, w: 14, h: 10 },
  // North peninsula blocks
  { x: 108, y: 14, w: 14, h: 10 },
  { x: 128, y: 12, w: 12, h: 12 },
  // Ocean Beach (right barrier island) blocks
  { x: 152, y: 14, w: 16, h: 10 },
  { x: 172, y: 16, w: 14, h: 12 },
  { x: 150, y: 32, w: 14, h: 12 },
  { x: 168, y: 36, w: 18, h: 12 },
  { x: 154, y: 54, w: 12, h: 12 },
  { x: 170, y: 54, w: 16, h: 14 },
  { x: 154, y: 74, w: 14, h: 10 },
  { x: 172, y: 74, w: 14, h: 14 },
  { x: 158, y: 90, w: 18, h: 10 },
];

export function toSvgPoint(mapX: number, mapY: number) {
  return {
    x: (mapX / PERCENT_MAX) * MAP_VIEW_W,
    y: (mapY / PERCENT_MAX) * MAP_VIEW_H,
  };
}

export function interpolateRoutePosition(scrollProgress: number) {
  const maxSeg = GTA_SECTIONS.length - 1;
  const clamped = Math.max(0, Math.min(PERCENT_MAX, scrollProgress));
  const scaled = (clamped / PERCENT_MAX) * maxSeg;
  const segIndex = Math.min(maxSeg - 1, Math.floor(scaled));
  const localT = scaled - segIndex;

  const from = GTA_SECTIONS[segIndex];
  const to = GTA_SECTIONS[segIndex + 1];

  const mapX = from.mapX + (to.mapX - from.mapX) * localT;
  const mapY = from.mapY + (to.mapY - from.mapY) * localT;

  const fromSvg = toSvgPoint(from.mapX, from.mapY);
  const toSvg = toSvgPoint(to.mapX, to.mapY);
  const svgX = fromSvg.x + (toSvg.x - fromSvg.x) * localT;
  const svgY = fromSvg.y + (toSvg.y - fromSvg.y) * localT;

  const headingRad = Math.atan2(toSvg.y - fromSvg.y, toSvg.x - fromSvg.x);
  const headingDeg = (headingRad * 180) / Math.PI + 90;

  return { segIndex, localT, mapX, mapY, svgX, svgY, headingDeg };
}

interface ViceCityMapSvgProps {
  activeSection: string;
  scrollProgress: number;
  previewSectionId?: string;
  showDistrictLabels?: boolean;
}

function buildSmoothCurvePath(points: { x: number; y: number }[]): string {
  if (points.length === 0) {
    return '';
  }
  if (points.length === 1) {
    return `M ${points[0].x} ${points[0].y}`;
  }
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

/**
 * Shared coastal Vice-style radar SVG used in both the corner minimap
 * and the expandable fullscreen GTA City Map overlay.
 */
export const ViceCityMapSvg: React.FC<ViceCityMapSvgProps> = ({
  activeSection,
  scrollProgress,
  previewSectionId,
  showDistrictLabels = false,
}) => {
  const route = interpolateRoutePosition(scrollProgress);
  const previewIndex = previewSectionId
    ? GTA_SECTIONS.findIndex((s) => s.id === previewSectionId)
    : -1;

  const sectionPoints = GTA_SECTIONS.map((s) => ({
    section: s,
    ...toSvgPoint(s.mapX, s.mapY),
  }));

  const fullRoutePath = buildSmoothCurvePath(sectionPoints);
  const activeRoutePath = buildSmoothCurvePath([
    ...sectionPoints.slice(0, route.segIndex + 1),
    { x: route.svgX, y: route.svgY },
  ]);
  const previewTargetPt = previewIndex >= 0 ? sectionPoints[previewIndex] : null;

  return (
    <svg
      viewBox={`0 0 ${MAP_VIEW_W} ${MAP_VIEW_H}`}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="viceOcean" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f283e" />
          <stop offset="55%" stopColor="#0b1c2d" />
          <stop offset="100%" stopColor="#081421" />
        </linearGradient>
        <filter id="gpsGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width={MAP_VIEW_W} height={MAP_VIEW_H} fill="url(#viceOcean)" />

      <g stroke="rgba(0, 229, 255, 0.06)" strokeWidth="0.6">
        <line x1="0" y1="30" x2="200" y2="30" />
        <line x1="0" y1="60" x2="200" y2="60" />
        <line x1="0" y1="90" x2="200" y2="90" />
        <line x1="50" y1="0" x2="50" y2="120" />
        <line x1="100" y1="0" x2="100" y2="120" />
        <line x1="150" y1="0" x2="150" y2="120" />
      </g>

      {/* Coastal shallows */}
      <g fill="#163c57" opacity="0.65">
        <path d="M0,0 L76,0 L80,26 L68,48 L72,76 L62,102 L54,120 L0,120 Z" />
        <path d="M98,0 L152,0 L150,42 L112,48 L96,28 Z" />
        <ellipse cx="94" cy="70" rx="26" ry="24" />
        <path d="M138,0 L200,0 L200,120 L146,120 L140,86 L136,52 Z" />
      </g>

      {/* Landmasses */}
      <g fill="#1c1f2b" stroke="#3c4a52" strokeWidth="1.2">
        <path d="M0,0 L70,0 L74,24 L62,48 L66,74 L56,100 L48,120 L0,120 Z" />
        <path d="M102,0 L146,0 L144,38 L114,42 L100,26 Z" />
        <path d="M74,64 L82,50 L104,50 L114,66 L108,86 L84,88 L74,78 Z" />
        <path d="M144,0 L200,0 L200,120 L152,120 L146,88 L142,50 Z" />
      </g>

      {/* Parks */}
      <g fill="#1a3428" opacity="0.9">
        <rect x="8" y="34" width="16" height="10" rx="2" />
        <rect x="36" y="76" width="14" height="14" rx="2" />
        <ellipse cx="164" cy="96" rx="10" ry="6" />
        <rect x="118" y="18" width="14" height="10" rx="2" />
      </g>

      {/* City blocks */}
      <g fill="#262a3a" stroke="#363c52" strokeWidth="0.5">
        {CITY_BLOCKS.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="0.8" />
        ))}
      </g>

      {/* Bridges */}
      <g stroke="#2a2e3d" strokeWidth="5">
        <line x1="60" y1="30" x2="108" y2="26" />
        <line x1="60" y1="68" x2="78" y2="68" />
        <line x1="110" y1="68" x2="146" y2="66" />
        <line x1="138" y1="24" x2="152" y2="24" />
      </g>
      <g stroke="#495069" strokeWidth="2.6">
        <line x1="60" y1="30" x2="108" y2="26" />
        <line x1="60" y1="68" x2="78" y2="68" />
        <line x1="110" y1="68" x2="146" y2="66" />
        <line x1="138" y1="24" x2="152" y2="24" />
      </g>

      {/* Local street grid */}
      <g stroke="#34394d" strokeWidth="1.2">
        <line x1="0" y1="26" x2="72" y2="26" />
        <line x1="0" y1="50" x2="64" y2="50" />
        <line x1="0" y1="74" x2="64" y2="74" />
        <line x1="28" y1="0" x2="28" y2="120" />
        <line x1="50" y1="0" x2="48" y2="118" />
        <line x1="146" y1="28" x2="200" y2="28" />
        <line x1="144" y1="50" x2="200" y2="50" />
        <line x1="146" y1="70" x2="200" y2="70" />
        <line x1="168" y1="0" x2="168" y2="120" />
      </g>

      {/* Major avenues */}
      <g stroke="#4d5570" strokeWidth="2.4">
        <line x1="6" y1="0" x2="6" y2="120" />
        <line x1="188" y1="0" x2="188" y2="120" />
        <line x1="76" y1="68" x2="112" y2="68" />
      </g>

      {/* Subtle watermarked district names in fullscreen mode */}
      {showDistrictLabels && (
        <g
          fill="rgba(255,255,255,0.2)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="3.8"
          fontWeight="600"
          letterSpacing="0.7"
          textAnchor="middle"
        >
          <text x="32" y="106">DOWNTOWN</text>
          <text x="34" y="64">MIDTOWN</text>
          <text x="98" y="68">BAY</text>
          <text x="168" y="54">VICE BEACH</text>
          <text x="100" y="112">STARFISH CAY</text>
        </g>
      )}

      {/* Dimmed full scenic highway loop */}
      <path
        d={fullRoutePath}
        fill="none"
        stroke="rgba(255, 255, 255, 0.25)"
        strokeWidth="1.8"
        strokeDasharray="3 2.5"
        strokeLinecap="round"
      />

      {/* Active glowing smooth GPS route continuously following scroll progress */}
      {scrollProgress > 0 && (
        <path
          d={activeRoutePath}
          fill="none"
          stroke="#ff2e93"
          strokeWidth="3.2"
          strokeLinecap="round"
          filter="url(#gpsGlow)"
        />
      )}

      {/* Hovered waypoint preview line in fullscreen map */}
      {previewTargetPt && previewTargetPt.section.id !== activeSection && (
        <line
          x1={route.svgX}
          y1={route.svgY}
          x2={previewTargetPt.x}
          y2={previewTargetPt.y}
          stroke="#00e5ff"
          strokeWidth="1.8"
          strokeDasharray="3 2"
          filter="url(#gpsGlow)"
        />
      )}
    </svg>
  );
};

interface GtaMinimapProps {
  activeSection: string;
  activeMeta: GtaSectionMeta;
  scrollProgress: number;
  onNavigate: (sectionId: string) => void;
  onExpand: () => void;
  onMinimize: () => void;
}

const GtaMinimap: React.FC<GtaMinimapProps> = ({
  activeSection,
  activeMeta,
  scrollProgress,
  onNavigate,
  onExpand,
  onMinimize,
}) => {
  const route = interpolateRoutePosition(scrollProgress);
  const district = DISTRICT_BY_SECTION[activeSection] ?? 'Vice City';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => {
        playGtaSound('click');
        onExpand();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playGtaSound('click');
          onExpand();
        }
      }}
      title="Click to open interactive GPS map"
      aria-label="Open full interactive city map"
      className="group relative bg-[#0c1d2e] border-2 border-black shadow-[0_0_0_1px_rgba(255,255,255,0.28),0_12px_30px_rgba(0,0,0,0.72)] overflow-hidden cursor-pointer hover:shadow-[0_0_0_2px_#ff2e93,0_12px_32px_rgba(255,46,147,0.3)] transition-shadow"
      style={{
        width: GTA_HUD.minimapWidthPx,
        height: GTA_HUD.minimapHeightPx,
      }}
    >
      <ViceCityMapSvg activeSection={activeSection} scrollProgress={scrollProgress} />

      {/* Interactive Section Blips */}
      {GTA_SECTIONS.map((section, idx) => {
        const isCurrent = section.id === activeSection;
        const isVisited = idx <= route.segIndex;
        return (
          <button
            key={section.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playGtaSound('click');
              onNavigate(section.id);
            }}
            title={`${section.plainLabel} — ${DISTRICT_BY_SECTION[section.id] ?? ''}`}
            aria-label={`Jump to ${section.plainLabel}`}
            style={{ left: `${section.mapX}%`, top: `${section.mapY}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none transition-transform hover:scale-125 ${
              isCurrent ? 'z-20' : 'z-10'
            }`}
          >
            {isCurrent ? (
              <span className="relative flex h-4 w-4 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vice-gold opacity-55" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-vice-gold border border-black" />
              </span>
            ) : (
              <span
                className={`block h-2 w-2 rounded-full border border-black ${
                  isVisited ? 'bg-vice-pink' : 'bg-white/80 hover:bg-vice-cyan'
                }`}
              />
            )}
          </button>
        );
      })}

      {/* Player Directional Arrow gliding smoothly with scroll progress */}
      <div
        aria-hidden="true"
        style={{
          left: `${route.mapX}%`,
          top: `${route.mapY}%`,
          transform: `translate(-50%, -50%) rotate(${route.headingDeg}deg)`,
        }}
        className="absolute z-30 pointer-events-none"
      >
        <svg width="14" height="14" viewBox="0 0 14 14">
          <path
            d="M7 1 L12 12 L7 9.2 L2 12 Z"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* North Compass Marker */}
      <span
        aria-hidden="true"
        className="absolute top-1 left-1/2 -translate-x-1/2 z-30 px-1.5 bg-black/85 border border-white/25 text-[9px] font-mono font-bold text-white leading-tight pointer-events-none"
      >
        N
      </span>

      {/* Expand indicator (top-left on hover) */}
      <span
        aria-hidden="true"
        className="absolute top-1 left-1 z-30 h-5 w-5 flex items-center justify-center bg-black/80 border border-white/25 text-vice-cyan opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
      >
        <Maximize2 className="h-3 w-3" />
      </span>

      {/* Minimize Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          playGtaSound('click');
          onMinimize();
        }}
        title="Minimize map"
        aria-label="Minimize minimap"
        className="absolute top-1 right-1 z-40 h-5 w-5 flex items-center justify-center bg-black/80 border border-white/25 text-white/80 hover:text-vice-gold hover:border-vice-gold transition-colors"
      >
        <ChevronDown className="h-3 w-3" />
      </button>

      {/* Bottom Bezel */}
      <div className="absolute bottom-0 inset-x-0 z-30 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-2 pt-3 pb-1 flex items-center justify-between gap-1 text-[9.5px] font-mono uppercase tracking-wider pointer-events-none">
        <span className="truncate">
          <span className="text-vice-gold font-bold">{activeMeta.plainLabel}</span>
          <span className="text-white/55"> · {district}</span>
        </span>
        <span className="text-white/80 shrink-0">{Math.round(scrollProgress)}%</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_16px_rgba(0,0,0,0.65)]"
      />
    </div>
  );
};

export default GtaMinimap;
