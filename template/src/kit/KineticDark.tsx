// Style "kinetic-dark": near-black navy field, magenta/purple glow behind a rim-lit cut-out presenter,
// big condensed-bold kinetic type (white + pink accent), dark pill word captions, glass UI chips.
import React from 'react';
import {AbsoluteFill, Img, staticFile, spring, useCurrentFrame, useVideoConfig} from 'remotion';
export const KD = {bg: '#07061A', pink: '#FF3D9A', purple: '#A21CAF', glass: 'rgba(255,255,255,.07)', line: 'rgba(255,255,255,.16)', white: '#fff'};
export const KD_FONT = "'Tajawal', 'Cairo', sans-serif";
export const KD_FEAT = '"ccmp" 1, "locl" 1, "calt" 1, "liga" 1, "rlig" 1, "mark" 1, "mkmk" 1, "kern" 1';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const kdSpring = (t: number, at: number, fps: number, st = 190, d = 12) => clamp(spring({frame: Math.round((t - at) * fps), fps, config: {damping: d, stiffness: st}}), 0, 1.2);

export const KDBg: React.FC<{t: number; gx?: number; gy?: number}> = ({t, gx = 50, gy = 62}) => {
  const k = 1 + Math.sin(t * 1.3) * 0.05;
  return <AbsoluteFill style={{background: KD.bg}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 62% 40% at ${gx}% ${gy}%, rgba(190,50,235,${0.6 * k}) 0%, rgba(255,61,154,${0.22 * k}) 45%, rgba(7,6,26,0) 75%)`}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(70,40,160,.35), rgba(7,6,26,0) 70%)'}} />
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 2px, transparent 2px)', backgroundSize: '64px 64px', backgroundPosition: `${(t * 8) % 64}px 0`, opacity: 0.6}} />
  </AbsoluteFill>;
};
export const KD_SUBJECT = 'avatar/placeholder-cut.png'; // neutral demo cut-out; pass your own transparent PNG (1080x914 bust) via src
export const KDMan: React.FC<{lt: number; s: number; y?: number; x?: number; src?: string}> = ({lt, s, y = 0, x = 0, src = KD_SUBJECT}) => {
  const {fps} = useVideoConfig(); const p = spring({frame: Math.round(lt * fps), fps, config: {damping: 14, stiffness: 120}});
  return <div style={{position: 'absolute', left: x + 540 - 540 * s, bottom: y - (1 - clamp(p)) * 420, width: 1080 * s, height: 914 * s}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', filter: 'drop-shadow(0 0 2px rgba(255,255,255,.95)) drop-shadow(0 0 26px rgba(255,61,154,.65)) drop-shadow(0 0 70px rgba(168,60,255,.55))'}} />
  </div>;
};
export const KDCircle: React.FC<{lt: number; size?: number; right?: number; top?: number; src?: string}> = ({lt, size = 300, right = 60, top = 150, src = KD_SUBJECT}) => {
  const {fps} = useVideoConfig(); const p = spring({frame: Math.round(lt * fps), fps, config: {damping: 12, stiffness: 160}});
  return <div style={{position: 'absolute', right, top, width: size, height: size, borderRadius: size, overflow: 'hidden', border: `6px solid ${KD.pink}`, boxShadow: '0 0 50px rgba(255,61,154,.6)', background: 'radial-gradient(circle at 50% 70%, #7a1fa8, #12082e)', transform: `scale(${clamp(p)})`}}>
    <Img src={staticFile(src)} style={{position: 'absolute', left: -size * 0.28, top: size * 0.12, width: size * 1.56, height: size * 1.56 * 914 / 1080}} />
  </div>;
};
// Kinetic type: words snap in on their own beat. words: [{t:'نص', at: sec, accent?: bool}]
export const KDKinetic: React.FC<{t: number; words: {t: string; at: number; accent?: boolean}[]; top: number; size?: number; left?: number; right?: number}> = ({t, words, top, size = 190, left = 70, right = 70}) => {
  const {fps} = useVideoConfig();
  return <div style={{position: 'absolute', top, left, right, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', direction: 'rtl', gap: `0 ${size * 0.22}px`, fontFamily: KD_FONT, fontFeatureSettings: KD_FEAT, fontWeight: 900, fontSize: size, lineHeight: 1.45, textAlign: 'center'}}>
    {words.map((w, i) => { const e = kdSpring(t, w.at, fps, 240, 11); return <span key={i} style={{display: 'inline-block', color: w.accent ? KD.pink : '#fff', opacity: clamp(e * 3), transform: `scale(${1.5 - 0.5 * Math.min(1.1, e)}) translateY(${(1 - clamp(e)) * 40}px)`, textShadow: w.accent ? '0 0 40px rgba(255,61,154,.6)' : '0 6px 30px rgba(0,0,0,.5)'}}>{w.t}</span>; })}
  </div>;
};
export const KDChip: React.FC<{label: string; left?: number; right?: number; top: number; t: number; at: number; phase?: number; dot?: string}> = ({label, left, right, top, t, at, phase = 0, dot = KD.pink}) => {
  const {fps} = useVideoConfig(); const e = kdSpring(t, at, fps, 140, 13);
  return <div style={{position: 'absolute', left, right, top: top + Math.sin(t * 1.6 + phase) * 12, padding: '14px 34px', borderRadius: 40, background: KD.glass, border: `2px solid ${KD.line}`, backdropFilter: 'blur(6px)', color: '#fff', fontFamily: KD_FONT, fontWeight: 800, fontSize: 44, display: 'flex', alignItems: 'center', gap: 16, direction: 'ltr', opacity: clamp(e * 2) * 0.95, transform: `scale(${clamp(e)})`, boxShadow: '0 12px 30px rgba(0,0,0,.35)'}}><span style={{width: 16, height: 16, borderRadius: 8, background: dot}} />{label}</div>;
};
export const KDBadge: React.FC<{tx: string; style: React.CSSProperties; accent?: boolean}> = ({tx, style, accent = true}) => <div style={{position: 'absolute', padding: '6px 30px', borderRadius: 30, background: accent ? KD.pink : 'rgba(10,8,30,.9)', border: accent ? 'none' : `2px solid ${KD.line}`, color: '#fff', fontFamily: KD_FONT, fontWeight: 900, fontSize: 46, lineHeight: 1.6, boxShadow: '0 10px 24px rgba(0,0,0,.45)', ...style}}>{tx}</div>;
// Style card (1 frame, like the other studio style cards)
export const StyleCardKD: React.FC = () => (
  <AbsoluteFill>
    <KDBg t={0} />
    <KDChip label="RTL" left={70} top={640} t={9} at={0} />
    <KDChip label="60fps" right={70} top={760} t={9} at={0} phase={2} dot="#2FD8C0" />
    <KDKinetic t={9} top={220} size={150} words={[{t: 'ستايل', at: 0}, {t: 'كينتيك', at: 0, accent: true}, {t: 'دارك', at: 0, accent: true}]} />
    <KDMan lt={9} s={1.0} y={-20} />
    <KDBadge tx="kinetic-dark" style={{left: 0, right: 0, margin: '0 auto', width: 'fit-content', bottom: 130}} accent={false} />
  </AbsoluteFill>
);
// Full-frame demo frame of the style (headline + chips + glowing subject + pill caption + corner circle)
export const StyleDemoKD: React.FC = () => {
  const t = 9;
  return <AbsoluteFill>
    <KDBg t={t} />
    <KDKinetic t={t} top={230} size={150} words={[{t: 'اكتب', at: 0}, {t: 'استوديو', at: 0, accent: true}, {t: 'في', at: 0}, {t: 'الكومنتات', at: 0}]} />
    <KDChip label="RTL" left={80} top={760} t={t} at={0} />
    <KDChip label="60fps" right={80} top={880} t={t} at={0} phase={2} dot="#2FD8C0" />
    <KDChip label="10 styles" left={110} top={1010} t={t} at={0} phase={4} dot="#FFD23F" />
    <KDMan lt={t} s={1.0} y={-20} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 1570, height: 230, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <span style={{fontFamily: KD_FONT, fontFeatureSettings: KD_FEAT, direction: 'rtl', fontWeight: 900, fontSize: 100, lineHeight: 1.75, padding: '0.08em 0.6em', borderRadius: 100, background: 'rgba(10,8,30,.92)', border: '3px solid rgba(255,255,255,.14)', boxShadow: '0 12px 40px rgba(0,0,0,.5), 0 0 30px rgba(255,61,154,.25)', color: '#fff'}}>كلمة بكلمة</span>
    </div>
  </AbsoluteFill>;
};
