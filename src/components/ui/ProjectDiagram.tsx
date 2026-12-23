import { motion } from 'framer-motion';
import { AppWindow, Container, FileText, Globe, Layers, Mail, Monitor, ScanSearch, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import type { BrandIcon } from '../../assets/icons/brands';
import type { Diagram, GenericIcon } from '../../data/projects';

/**
 * Draws a project's architecture as an icon-based, left-to-right flow in one shared format:
 * column titles → icon tiles (brand / AWS service logos) with labels → orthogonal bus connectors
 * → optional dashed boundary (AWS, Azure…) → footnote. Geometry comes from the spec in src/data/projects.ts.
 */

const W = 640;
const H = 384;
const PAD_X = 12;
const TILE = 52;
const BLOCK = TILE + 36; // tile + label + sub
const V_GAP = 12;
const TOP = 56;
const BOTTOM = H - 46;

const C = {
  ink: '#17181A',
  muted: '#6E6B66',
  faint: '#9C978E',
  rule: '#E3DFD6',
  ruleStrong: '#CFC9BD',
  surface: '#FFFFFF',
  deep: '#EFECE4',
  forest: '#1F4D3A',
  forestSoft: '#E6EDE8',
};

const GENERIC: Record<GenericIcon, LucideIcon> = {
  users: Users,
  browser: AppWindow,
  globe: Globe,
  container: Container,
  file: FileText,
  scan: ScanSearch,
  mail: Mail,
  layers: Layers,
  shield: ShieldCheck,
  monitor: Monitor,
};

/** Brand colours that are (near-)black are drawn in ink so they read on white tiles. */
const brandFill = (hex: string) => (['#000000', '#181717', '#000'].includes(hex.toUpperCase()) ? C.ink : hex);

const Glyph = ({ icon, x, y, size }: { icon: BrandIcon | GenericIcon; x: number; y: number; size: number }) => {
  if (typeof icon === 'string') {
    const Icon = GENERIC[icon];
    return <Icon x={x} y={y} width={size} height={size} color={C.ink} strokeWidth={1.6} />;
  }
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24">
      <path d={icon.path} fill={brandFill(icon.hex)} />
    </svg>
  );
};

type Slot = { cx: number; tiles: { y: number; cy: number }[] };

function layout(diagram: Diagram): { slots: Slot[]; slotW: number } {
  const n = diagram.columns.length;
  const slotW = (W - PAD_X * 2) / n;
  const avail = BOTTOM - TOP;
  const slots = diagram.columns.map((col, ci) => {
    const k = col.nodes.length;
    const stack = k * BLOCK + (k - 1) * V_GAP;
    const y0 = TOP + (avail - stack) / 2;
    return {
      cx: PAD_X + slotW * (ci + 0.5),
      tiles: col.nodes.map((_, ni) => {
        const y = y0 + ni * (BLOCK + V_GAP);
        return { y, cy: y + TILE / 2 };
      }),
    };
  });
  return { slots, slotW };
}

export const ProjectDiagram = ({ diagram, title }: { diagram: Diagram; title: string }) => {
  const { slots, slotW } = layout(diagram);
  const b = diagram.boundary;
  const half = TILE / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${title} architecture diagram`}>
      <title>{`${title}: ${diagram.columns.map((c) => c.nodes.map((nd) => nd.label).join(' / ')).join(' → ')}`}</title>

      {/* Boundary (cloud account / platform) */}
      {b &&
        (() => {
          const x1 = slots[b.from].cx - slotW / 2 + 4;
          const x2 = slots[b.to].cx + slotW / 2 - 4;
          const y1 = TOP - 16;
          const y2 = BOTTOM + 6;
          const textW = b.label.length * 5.6;
          const labelW = textW + (b.icon ? 22 : 10) + 8;
          const lx = x2 - labelW - 10;
          return (
            <g>
              <rect x={x1} y={y1} width={x2 - x1} height={y2 - y1} rx={12} fill={C.surface} fillOpacity={0.35} stroke={C.forest} strokeOpacity={0.35} strokeDasharray="3 4" />
              <rect x={lx} y={y1 - 8} width={labelW} height={16} rx={8} fill={C.deep} />
              {b.icon && <Glyph icon={b.icon} x={lx + 6} y={y1 - 5} size={11} />}
              <text x={lx + (b.icon ? 22 : 8)} y={y1 + 3.5} className="font-mono" fontSize={8.5} fill={C.forest} letterSpacing="0.06em">
                {b.label.toUpperCase()}
              </text>
            </g>
          );
        })()}

      {/* Column titles */}
      {diagram.columns.map((col, ci) => (
        <text key={col.title} x={slots[ci].cx} y={22} textAnchor="middle" className="font-mono" fontSize={9.5} fill={C.faint} letterSpacing="0.12em">
          {col.title.toUpperCase()}
        </text>
      ))}

      {/* Connectors: tile right edges → shared vertical bus → next tiles' left edges (arrowheads) */}
      {slots.slice(0, -1).map((slot, ci) => {
        const next = slots[ci + 1];
        const xa = slot.cx + half + 3;
        const xb = next.cx - half - 3;
        const xm = (xa + xb) / 2;
        const ys = [...slot.tiles, ...next.tiles].map((t) => t.cy);
        const yMin = Math.min(...ys);
        const yMax = Math.max(...ys);
        const d = [
          ...slot.tiles.map((t) => `M${xa} ${t.cy}H${xm}`),
          yMax - yMin > 0.5 ? `M${xm} ${yMin}V${yMax}` : '',
          ...next.tiles.map((t) => `M${xm} ${t.cy}H${xb - 1}`),
        ].join('');
        return (
          <g key={ci}>
            <motion.path
              d={d}
              fill="none"
              stroke={C.faint}
              strokeWidth={1}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 + ci * 0.12 }}
            />
            {next.tiles.map((t, i) => (
              <path key={i} d={`M${xb - 5} ${t.cy - 3.5}L${xb} ${t.cy}L${xb - 5} ${t.cy + 3.5}`} fill="none" stroke={C.muted} strokeWidth={1.1} />
            ))}
          </g>
        );
      })}

      {/* Icon tiles + labels */}
      {diagram.columns.map((col, ci) =>
        col.nodes.map((node, ni) => {
          const { cx } = slots[ci];
          const { y } = slots[ci].tiles[ni];
          const x = cx - half;
          return (
            <g key={`${ci}-${ni}`}>
              {node.accent && <rect x={x - 4} y={y - 4} width={TILE + 8} height={TILE + 8} rx={15} fill={C.forestSoft} stroke={C.forest} strokeOpacity={0.3} />}
              <rect x={x} y={y + 1.5} width={TILE} height={TILE} rx={12} fill={C.ruleStrong} opacity={0.5} />
              <rect x={x} y={y} width={TILE} height={TILE} rx={12} fill={C.surface} stroke={node.accent ? C.forest : C.rule} strokeWidth={node.accent ? 1.4 : 1} />
              <Glyph icon={node.icon} x={cx - 13} y={y + 13} size={26} />
              <text x={cx} y={y + TILE + 18} textAnchor="middle" className="font-sans" fontSize={12.5} fontWeight={node.accent ? 600 : 500} fill={node.accent ? C.forest : C.ink}>
                {node.label}
              </text>
              {node.sub && (
                <text x={cx} y={y + TILE + 31} textAnchor="middle" className="font-mono" fontSize={9} fill={C.muted}>
                  {node.sub}
                </text>
              )}
            </g>
          );
        }),
      )}

      {diagram.footnote && (
        <text x={W / 2} y={H - 13} textAnchor="middle" className="font-mono" fontSize={9.5} fill={C.muted} letterSpacing="0.04em">
          {diagram.footnote}
        </text>
      )}
    </svg>
  );
};
