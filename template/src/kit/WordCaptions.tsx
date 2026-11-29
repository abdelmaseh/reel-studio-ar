// Word-by-word captions (any style). One word on screen as it is spoken: white, dark outline, lower-centre.
// words: [{text,start,end}] in seconds. lead = how early a word appears before its audio start (s).
import React from 'react';
import {useCurrentFrame, useVideoConfig, spring} from 'remotion';
export type Word = {text: string; start: number; end: number};
export const activeWord = (words: Word[], t: number, lead = 0.04, tail = 0.12, bridge = 0.3) => {
  let k = -1;
  for (let i = 0; i < words.length; i++) if (t >= words[i].start - lead) k = i;
  if (k < 0) return null;
  const w = words[k]; const next = words[k + 1];
  const holdUntil = next && next.start - w.end < bridge ? next.start - lead : w.end + tail;
  return t < holdUntil ? {w, k} : null;
};
export const WordCaptions: React.FC<{words: Word[]; top?: number; size?: number; font: string; features?: string; lead?: number; hide?: boolean; color?: string; activeColor?: string; pill?: boolean}> = ({words, top = 1290, size = 118, font, features, lead = 0.04, hide, color = '#fff', activeColor, pill}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
  const a = hide ? null : activeWord(words, t, lead);
  if (!a) return null;
  const p = spring({frame: Math.round((t - (a.w.start - lead)) * fps), fps, config: {damping: 12, stiffness: 260}});
  const sc = 0.82 + 0.18 * Math.min(1.12, p);
  const stroke = size * 0.11;
  if (pill) return <div style={{position: 'absolute', left: 60, right: 60, top, height: size * 2.4, display: 'flex', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none'}}>
    <span style={{fontFamily: font, fontFeatureSettings: features, direction: 'rtl', fontWeight: 900, fontSize: size, lineHeight: 1.75, padding: '0.08em 0.6em', borderRadius: size, background: 'rgba(10,8,30,.92)', border: '3px solid rgba(255,255,255,.14)', boxShadow: '0 12px 40px rgba(0,0,0,.5), 0 0 30px rgba(255,61,154,.25)', color: activeColor || color, transform: `scale(${sc})`, whiteSpace: 'nowrap'}}>{a.w.text}</span>
  </div>;
  return <div style={{position: 'absolute', left: 40, right: 40, top, height: size * 2.4, display: 'flex', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none'}}>
    <span style={{fontFamily: font, fontFeatureSettings: features, direction: 'rtl', fontWeight: 900, fontSize: size, lineHeight: 1.75, padding: '0.2em 0.12em', overflow: 'visible', color: activeColor || color, WebkitTextStroke: `${stroke}px #0A1030`, paintOrder: 'stroke fill', textShadow: '0 10px 0 rgba(5,10,40,.55)', transform: `scale(${sc})`, whiteSpace: 'nowrap'}}>{a.w.text}</span>
  </div>;
};
