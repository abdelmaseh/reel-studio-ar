// Motion preset layer: wrap any shot/layer. presets combine: 'punch' (push-in), 'pull' (pull-out), 'drift' (slow pan), 'beat' (scale kick on beat times).
import React from 'react';
import {useCurrentFrame, useVideoConfig, Easing} from 'remotion';
export type Preset = 'punch' | 'pull' | 'drift' | 'beat';
export const motionAt = (presets: Preset[], lt: number, dur: number, beats: number[] = [], amt = 1) => {
  let s = 1, x = 0, y = 0; const k = Math.min(1, Math.max(0, lt / Math.max(0.01, dur)));
  const e = Easing.out(Easing.cubic)(k);
  if (presets.includes('punch')) s *= 1 + 0.16 * amt * e;
  if (presets.includes('pull')) s *= 1.16 - 0.16 * amt * e;
  if (presets.includes('drift')) { x += (k - 0.5) * 60 * amt; y += (0.5 - k) * 30 * amt; s *= 1.04; }
  if (presets.includes('beat')) for (const b of beats) { const d = lt - b; if (d >= 0 && d < 0.35) s *= 1 + 0.06 * amt * Math.exp(-d * 11) * Math.cos(d * 6); }
  return {s, x, y};
};
// start/end in seconds on the global timeline; children get rendered only inside [start,end).
export const Motion: React.FC<{presets: Preset[]; start: number; end: number; beats?: number[]; amt?: number; children: React.ReactNode; origin?: string}> = ({presets, start, end, beats = [], amt = 1, children, origin = '50% 50%'}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
  const m = motionAt(presets, t - start, end - start, beats.map((b) => b - start), amt);
  return <div style={{position: 'absolute', inset: 0, transformOrigin: origin, transform: `translate(${m.x}px,${m.y}px) scale(${m.s})`}}>{children}</div>;
};
