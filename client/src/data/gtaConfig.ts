/**
 * GTA-inspired visual & game-layer metadata layered on top of portfolioData.ts.
 * Existing portfolio content, routes, and data in portfolioData.ts stay untouched.
 *
 * CUSTOMIZATION HOOKS:
 * - Swap portrait art: replace `client/src/assets/profile pic.png` (or import your own in HeroSection & LoadingScreen).
 * - Swap sound effects: configure file URLs in `CUSTOM_AUDIO_FILES` inside `client/src/lib/gtaSound.ts`.
 * - Edit loading tips, stat percentages, mission rewards, and weapon-wheel labels right below.
 */

export interface GtaSectionMeta {
  id: string;
  gameLabel: string;
  shortLabel: string;
  plainLabel: string;
  mapX: number;
  mapY: number;
  rewardCash: number;
  hotkey: string;
  accentHex: string;
}

export interface CharacterStat {
  id: string;
  label: string;
  gtaAlias: string;
  percent: number;
  colorClass: string;
}

export interface MissionRewardMeta {
  reward: string;
  difficulty: 'LOW' | 'MEDIUM' | 'HIGH' | 'HEIST';
  respectPoints: number;
  clientLabel: string;
  bonusObjective: string;
  wantedLevel?: number;
}

export const GTA_COLORS = {
  asphalt: '#0b0a0f',
  slate: '#14121d',
  pink: '#ff2e93',
  orange: '#ff7b29',
  gold: '#f5c542',
  cyan: '#00e5ff',
  green: '#4ade80',
  red: '#e11d48',
} as const;

export const GTA_TIMING = {
  headerOffsetPx: 72,
  loadingDurationMs: 2400,
  loadingTickMs: 60,
  loadingTipIntervalMs: 1400,
  soundStorageKey: 'megh-vice-sound-enabled',
  missionBannerDurationMs: 2400,
  respectBannerDurationMs: 3200,
  copyResetMs: 2000,
  moneyTickStep: 2500,
  moneyTickIntervalMs: 28,
} as const;

export const GTA_HUD = {
  maxWantedStars: 5,
  startingCash: 5000,
  fullPercent: 100,
  armorSplitThresholdPercent: 50,
  minimapWidthPx: 196,
  minimapHeightPx: 120,
  scrollObserverRootMargin: '-35% 0px -55% 0px',
} as const;

/**
 * Maps each existing section ID to its GTA UI identity, minimap blip position,
 * radial wheel angle, and cash reward earned when the visitor views it.
 */
export const GTA_SECTIONS: GtaSectionMeta[] = [
  {
    id: 'hero',
    gameLabel: 'Spawn Point',
    shortLabel: 'Spawn',
    plainLabel: 'Home',
    mapX: 16,
    mapY: 74,
    rewardCash: 0,
    hotkey: '0',
    accentHex: GTA_COLORS.pink,
  },
  {
    id: 'about',
    gameLabel: 'Story (About)',
    shortLabel: 'Story',
    plainLabel: 'About',
    mapX: 18,
    mapY: 42,
    rewardCash: 15000,
    hotkey: '1',
    accentHex: GTA_COLORS.orange,
  },
  {
    id: 'experience',
    gameLabel: 'Mission Log',
    shortLabel: 'Log',
    plainLabel: 'Experience',
    mapX: 38,
    mapY: 22,
    rewardCash: 35000,
    hotkey: '2',
    accentHex: GTA_COLORS.gold,
  },
  {
    id: 'projects',
    gameLabel: 'Missions (Projects)',
    shortLabel: 'Missions',
    plainLabel: 'Projects',
    mapX: 66,
    mapY: 20,
    rewardCash: 110000,
    hotkey: '3',
    accentHex: GTA_COLORS.pink,
  },
  {
    id: 'skills',
    gameLabel: 'Stats (Skills)',
    shortLabel: 'Stats',
    plainLabel: 'Skills',
    mapX: 84,
    mapY: 42,
    rewardCash: 25000,
    hotkey: '4',
    accentHex: GTA_COLORS.cyan,
  },
  {
    id: 'achievements',
    gameLabel: 'Trophies & Certs',
    shortLabel: 'Trophies',
    plainLabel: 'Awards',
    mapX: 80,
    mapY: 72,
    rewardCash: 75000,
    hotkey: '5',
    accentHex: GTA_COLORS.gold,
  },
  {
    id: 'contact',
    gameLabel: 'Phone (Contact)',
    shortLabel: 'Phone',
    plainLabel: 'Contact',
    mapX: 50,
    mapY: 80,
    rewardCash: 50000,
    hotkey: '6',
    accentHex: GTA_COLORS.green,
  },
];

export const GTA_SECTION_BY_ID: Record<string, GtaSectionMeta> = Object.fromEntries(
  GTA_SECTIONS.map((section) => [section.id, section]),
);

export const WANTED_BONUS_SECTIONS = ['projects', 'achievements'] as const;

/**
 * Pause Menu primary list — mirrors the requested GTA pause menu mapping.
 */
export const PAUSE_MENU_ITEMS = [
  { id: 'hero', label: 'Home', subtitle: 'Overview & Highlights' },
  { id: 'about', label: 'Story', subtitle: 'About & Profile' },
  { id: 'experience', label: 'Experience', subtitle: 'Work Timeline & Map' },
  { id: 'projects', label: 'Missions', subtitle: 'Featured Projects' },
  { id: 'skills', label: 'Skills', subtitle: 'Stats & Tech Stack' },
  { id: 'achievements', label: 'Awards', subtitle: 'Hackathons & Certs' },
  { id: 'contact', label: 'Contact', subtitle: 'Phone & Message' },
] as const;

/**
 * Rotating loading-screen tips — edit these freely.
 */
export const LOADING_SCREEN_TIPS: string[] = [
  'Tip: Hire this developer — shipped production code across React, TypeScript, Node.js & MongoDB.',
  'Tip: Hold TAB anytime to open the Weapon Wheel and fast-travel between sections.',
  'Tip: Press ESC to open the Pause Menu or use Arrow / WASD keys to cruise the map.',
  'Tip: Toggle Sound FX in the top HUD bar for menu clicks, cash chimes & mission fanfares.',
  'Tip: Scroll down to increase your Wanted Level and unlock bonus cash rewards.',
];

/**
 * Character profile stat bars mapped to real portfolio skills.
 */
export const CHARACTER_STATS: CharacterStat[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    gtaAlias: 'STAMINA',
    percent: 92,
    colorClass: 'bg-vice-pink',
  },
  {
    id: 'backend',
    label: 'Backend',
    gtaAlias: 'STRENGTH',
    percent: 82,
    colorClass: 'bg-vice-orange',
  },
  {
    id: 'genai',
    label: 'AI & GenAI',
    gtaAlias: 'SPECIAL',
    percent: 86,
    colorClass: 'bg-vice-gold',
  },
  {
    id: 'databases',
    label: 'Databases',
    gtaAlias: 'STEALTH',
    percent: 80,
    colorClass: 'bg-vice-cyan',
  },
  {
    id: 'mobile',
    label: 'Mobile / UI',
    gtaAlias: 'DRIVING',
    percent: 78,
    colorClass: 'bg-vice-green',
  },
  {
    id: 'architecture',
    label: 'CI/CD & Git',
    gtaAlias: 'SHOOTING',
    percent: 84,
    colorClass: 'bg-fuchsia-400',
  },
];

/**
 * Per-category overall mastery percentage shown on Skills stat bars.
 */
export const SKILL_CATEGORY_LEVELS: Record<string, number> = {
  frontend: 92,
  backend: 82,
  databases: 80,
  'ai-tools': 86,
};

/**
 * Mission metadata overlaid onto each project from portfolioData.ts by project ID.
 * Add a matching entry if you add a new project later.
 */
export const PROJECT_MISSION_META: Record<string, MissionRewardMeta> = {
  'tuli-research-centre': {
    reward: 'LIVE SITE',
    difficulty: 'HIGH',
    respectPoints: 150,
    clientLabel: 'Tekdi Technologies · Client Work',
    bonusObjective: 'Maintain live frontend pages, UI polish & API integration',
    wantedLevel: 4,
  },
  'ondc-analytics-portal': {
    reward: 'FULL FRONTEND',
    difficulty: 'HEIST',
    respectPoints: 180,
    clientLabel: 'Tekdi Technologies · Client Work',
    bonusObjective: 'Own UI design, frontend pages & API integration end to end',
    wantedLevel: 5,
  },
  'devpilot-pr-tracker': {
    reward: '$240,000',
    difficulty: 'HEIST',
    respectPoints: 140,
    clientLabel: 'Daily Automation Hub',
    bonusObjective: 'Unify PRs, Redmine, Calendar, Sheets & AI standup/EOD sync',
    wantedLevel: 5,
  },
  'skillgap-ai': {
    reward: '$250,000',
    difficulty: 'HEIST',
    respectPoints: 120,
    clientLabel: 'Workforce AI Division',
    bonusObjective: 'Ship real-time Socket.io alerts + dynamic PDF certificates',
  },
  'vaani-voice-ai': {
    reward: '$210,000',
    difficulty: 'HEIST',
    respectPoints: 110,
    clientLabel: 'Multilingual Comms Lab',
    bonusObjective: 'Maintain low-latency EN / HI / MR Gemini Live audio',
  },
  'stockease-nexus': {
    reward: '$140,000',
    difficulty: 'HIGH',
    respectPoints: 85,
    clientLabel: 'Supply Chain Network',
    bonusObjective: 'Sync React web + React Native inventory in real time',
  },
  'edupath-pro': {
    reward: '$110,000',
    difficulty: 'MEDIUM',
    respectPoints: 70,
    clientLabel: 'Academic Guild',
    bonusObjective: 'Deliver SEO-optimized Next.js career matching flows',
  },
  'messmate-hub': {
    reward: '$95,000',
    difficulty: 'MEDIUM',
    respectPoints: 65,
    clientLabel: 'Campus Operations',
    bonusObjective: 'Eliminate manual registers via instant QR check-ins',
  },
  'mensfyt-commerce': {
    reward: '$165,000',
    difficulty: 'HIGH',
    respectPoints: 95,
    clientLabel: 'Sponsored Retail Launch',
    bonusObjective: 'Deploy Express + MySQL catalog and checkout to production',
  },
};

export const DEFAULT_MISSION_META: MissionRewardMeta = {
  reward: '$100,000',
  difficulty: 'MEDIUM',
  respectPoints: 50,
  clientLabel: 'Vice City Contract',
  bonusObjective: 'Deliver clean, production-grade software',
};

export function formatCash(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
