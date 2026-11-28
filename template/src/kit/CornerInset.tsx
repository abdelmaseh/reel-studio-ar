// Corner inset device: a small second video or image pinned to a corner with a label (before/after proof).
import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, spring, useCurrentFrame, useVideoConfig} from 'remotion';
export const CornerInset: React.FC<{src: string; kind?: 'video' | 'image'; label: string; start: number; end: number; corner?: 'tl' | 'tr' | 'bl' | 'br'; w?: number; h?: number; margin?: number; font: string; features?: string; accent?: string; top?: number; border?: string; labelBg?: string}> = ({src, kind = 'video', label, start, end, corner = 'tr', w = 300, h = 400, margin = 44, font, features, accent = '#FFD23F', top = 150, border = '#fff', labelBg = 'rgba(10,24,64,.88)'}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
  if (t < start || t >= end) return null;
  const inP = spring({frame: Math.round((t - start) * fps), fps, config: {damping: 14, stiffness: 150}});
  const out = Math.min(1, Math.max(0, (end - t) / 0.2));
  const pos: React.CSSProperties = {};
  if (corner[0] === 't') pos.top = top; else pos.bottom = margin + 300;
  if (corner[1] === 'r') pos.right = margin; else pos.left = margin;
  return <div style={{position: 'absolute', ...pos, width: w, height: h, borderRadius: 34, overflow: 'hidden', border: `6px solid ${border}`, boxShadow: '0 24px 50px rgba(5,10,40,.55)', transform: `scale(${Math.min(1, inP) * (0.9 + 0.1 * out)}) rotate(${(1 - Math.min(1, inP)) * 6}deg)`, opacity: out}}>
    {kind === 'video' ? <Sequence from={Math.round(start * fps)}><OffthreadVideo src={staticFile(src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence> : <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '10px 0', background: labelBg, color: accent, textAlign: 'center', fontFamily: font, fontFeatureSettings: features, direction: 'rtl', fontWeight: 900, fontSize: 40}}>{label}</div>
    <div style={{position: 'absolute', left: 16, top: 16, width: 18, height: 18, borderRadius: 9, background: '#FF3B3B', opacity: Math.floor(t * 2) % 2 ? 0.25 : 1}} />
  </div>;
};
