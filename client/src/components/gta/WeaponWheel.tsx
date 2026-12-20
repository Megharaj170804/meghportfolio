import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GTA_COLORS, GTA_SECTIONS } from '@/data/gtaConfig';
import { playGtaSound } from '@/lib/gtaSound';

interface WeaponWheelProps {
  open: boolean;
  selectedId: string;
  onSelectChange: (sectionId: string) => void;
  onConfirm: (sectionId: string) => void;
  onClose: () => void;
}

const WHEEL_SIZE_PX = 348;
const WHEEL_CENTER = WHEEL_SIZE_PX / 2;
const INNER_RADIUS = 68;
const OUTER_RADIUS = 156;
const FULL_CIRCLE_DEG = 360;
const SLICE_COUNT = GTA_SECTIONS.length;
const SLICE_ANGLE_DEG = FULL_CIRCLE_DEG / SLICE_COUNT;
const GAP_DEG = 2.5;
const LABEL_OFFSET_PX = 5;
const HOTKEY_OFFSET_PX = 11;

const LIGHT_ACCENT_HEXES = new Set<string>([
  GTA_COLORS.gold,
  GTA_COLORS.cyan,
  GTA_COLORS.green,
  GTA_COLORS.orange,
]);

function polarToCartesian(radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: WHEEL_CENTER + radius * Math.cos(rad),
    y: WHEEL_CENTER + radius * Math.sin(rad),
  };
}

function buildWedgePath(index: number): string {
  const startDeg = index * SLICE_ANGLE_DEG + GAP_DEG / 2;
  const endDeg = (index + 1) * SLICE_ANGLE_DEG - GAP_DEG / 2;
  const outerStart = polarToCartesian(OUTER_RADIUS, startDeg);
  const outerEnd = polarToCartesian(OUTER_RADIUS, endDeg);
  const innerEnd = polarToCartesian(INNER_RADIUS, endDeg);
  const innerStart = polarToCartesian(INNER_RADIUS, startDeg);

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${OUTER_RADIUS} ${OUTER_RADIUS} 0 0 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${INNER_RADIUS} ${INNER_RADIUS} 0 0 0 ${innerStart.x} ${innerStart.y}`,
    'Z',
  ].join(' ');
}

const WeaponWheel: React.FC<WeaponWheelProps> = ({
  open,
  selectedId,
  onSelectChange,
  onConfirm,
  onClose,
}) => {
  const activeMeta =
    GTA_SECTIONS.find((s) => s.id === selectedId) ?? GTA_SECTIONS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation radial wheel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.88, opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col items-center gap-4"
          >
            <div className="relative w-[min(86vw,348px)] aspect-square">
              <svg
                viewBox={`0 0 ${WHEEL_SIZE_PX} ${WHEEL_SIZE_PX}`}
                className="w-full h-full drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)]"
              >
                {GTA_SECTIONS.map((section, idx) => {
                  const isSelected = selectedId === section.id;
                  const useDarkText = isSelected && LIGHT_ACCENT_HEXES.has(section.accentHex);
                  const midAngle = (idx + 0.5) * SLICE_ANGLE_DEG;
                  const labelPos = polarToCartesian(
                    (INNER_RADIUS + OUTER_RADIUS) / 2,
                    midAngle,
                  );

                  return (
                    <g
                      key={section.id}
                      className="cursor-pointer"
                      onMouseEnter={() => {
                        if (selectedId !== section.id) {
                          onSelectChange(section.id);
                          playGtaSound('hover');
                        }
                      }}
                      onClick={() => {
                        playGtaSound('click');
                        onConfirm(section.id);
                      }}
                    >
                      <path
                        d={buildWedgePath(idx)}
                        fill={isSelected ? section.accentHex : 'rgba(20, 18, 29, 0.92)'}
                        fillOpacity={isSelected ? 0.96 : 0.9}
                        stroke={isSelected ? '#ffffff' : 'rgba(255,255,255,0.22)'}
                        strokeWidth={isSelected ? 2.5 : 1.2}
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y - LABEL_OFFSET_PX}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className={`font-display text-[13px] uppercase tracking-wider pointer-events-none ${
                          useDarkText ? 'fill-black' : 'fill-white'
                        }`}
                        style={
                          useDarkText
                            ? undefined
                            : { paintOrder: 'stroke', stroke: '#000', strokeWidth: 2 }
                        }
                      >
                        {section.shortLabel}
                      </text>
                      <text
                        x={labelPos.x}
                        y={labelPos.y + HOTKEY_OFFSET_PX}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className={`font-mono text-[10px] font-semibold pointer-events-none ${
                          useDarkText ? 'fill-black/85' : 'fill-white/85'
                        }`}
                      >
                        [{section.hotkey}]
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Center readout */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-vice-gold">
                  Fast Travel
                </span>
                <span className="font-display text-xl uppercase text-white gta-text-outline-sm leading-tight mt-0.5 max-w-[116px]">
                  {activeMeta.plainLabel}
                </span>
                <span className="text-[10px] font-mono text-white/70 uppercase tracking-wider mt-0.5">
                  {activeMeta.shortLabel}
                </span>
              </div>
            </div>

            <div className="max-w-[92vw] text-[11px] sm:text-xs font-mono uppercase tracking-wider sm:tracking-widest text-white/80 bg-black/85 px-3.5 py-1.5 border border-white/20 text-center">
              <span className="sm:hidden">Tap any slice to jump · Tap outside to close</span>
              <span className="hidden sm:inline">
                Hold TAB · Hover / Arrows / 0–6 · Release TAB or Click to Jump · ESC to Cancel
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WeaponWheel;
