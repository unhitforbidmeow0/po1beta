import type { SVGProps } from 'react';

/** Hand-drawn 20px icon set: 1.6 stroke, rounded joins, one optical grid for the whole app. */
const base = (p: SVGProps<SVGSVGElement>) => ({
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...p,
});

export const IconSend = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M10 15.5V5" /><path d="M5.5 9.2 10 4.5l4.5 4.7" /></svg>
);
export const IconStop = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><rect x="6" y="6" width="8" height="8" rx="1.8" fill="currentColor" stroke="none" /></svg>
);
export const IconCompose = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M9 3.8H6A2.2 2.2 0 0 0 3.8 6v8A2.2 2.2 0 0 0 6 16.2h8a2.2 2.2 0 0 0 2.2-2.2v-3" /><path d="m13.6 3.6 2.8 2.8-6.1 6.1-3.2.4.4-3.2z" /></svg>
);
export const IconCaret = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="m6.5 8.2 3.5 3.6 3.5-3.6" /></svg>
);
export const IconTick = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="m5 10.4 3.2 3.1L15 6.7" /></svg>
);
/** A server rack with a live status bar. */
export const IconServer = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><rect x="3.5" y="3.5" width="13" height="5.5" rx="1.6" /><rect x="3.5" y="11" width="13" height="5.5" rx="1.6" /><path d="M6.5 6.25h3M6.5 13.75h3" /><circle cx="13.3" cy="6.25" r=".7" fill="currentColor" /><circle cx="13.3" cy="13.75" r=".7" fill="currentColor" /></svg>
);
/** A loop with a node on it: automation that keeps running. */
export const IconLoop = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M15.6 8.4A5.8 5.8 0 0 0 5 6.6" /><path d="M4.4 11.6A5.8 5.8 0 0 0 15 13.4" /><path d="M4.6 3.8v3h3" /><path d="M15.4 16.2v-3h-3" /></svg>
);
/** A ticket stub: a side job, quoted and done. */
export const IconTicket = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M3.5 6.2A1.7 1.7 0 0 1 5.2 4.5h9.6a1.7 1.7 0 0 1 1.7 1.7v1.6a2.2 2.2 0 0 0 0 4.4v1.6a1.7 1.7 0 0 1-1.7 1.7H5.2a1.7 1.7 0 0 1-1.7-1.7v-1.6a2.2 2.2 0 0 0 0-4.4z" /><path d="M8 4.8v10.4" strokeDasharray="1.4 1.8" /></svg>
);
export const IconChevronRight = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="m8.2 5.5 4.3 4.5-4.3 4.5" /></svg>
);
