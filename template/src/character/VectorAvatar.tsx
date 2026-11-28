// Style «إلستريشن فيكتور» (vector avatar). Three separate layers:
//   1. portrait: a clean 1080x1920 illustration (bold thin outline, soft painted shading, cobalt gradient + fine grid, no text baked in)
//   2. text: small top line + big white headline, drawn by the composition (turn off with text={false})
//   3. icon: optional floating app tile (icon={null} hides it)
// Swap the character by passing your own portrait: portraitImg="avatar/my-portrait.jpg" (a file under public/).
import React from 'react';
import {AbsoluteFill, Img, staticFile, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Fonts, ARABIC_FONT, ARABIC_FEATURES} from '../fonts';

export type AvatarIcon = {label: string; bg: string; fg: string};
export type VectorProps = {
  portraitImg?: string;
  top?: string;
  head?: string;
  text?: boolean;
  icon?: AvatarIcon | null;
};
const AR: React.CSSProperties = {fontFamily: ARABIC_FONT, fontFeatureSettings: ARABIC_FEATURES, direction: 'rtl'};

export const VectorAvatar: React.FC<VectorProps> = ({
  portraitImg = 'avatar/placeholder.jpg',
  top = 'تعالى أقولك إزاي توفّر لحد',
  head = '٨٠٪ من وقتك',
  text = true,
  icon = {label: 'Ps', bg: '#001E36', fg: '#31A8FF'},
}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const pop = spring({frame: f, fps, config: {damping: 12, stiffness: 140}});
  const fl = Math.sin(f / 22) * 14;
  const size = head.length > 13 ? 124 : head.length > 10 ? 140 : 168;
  return (
    <AbsoluteFill style={{background: '#1F4FD0'}}>
      <Fonts />
      <Img src={staticFile(portraitImg)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translateY(${Math.sin(f / 18) * 4}px) scale(1.01)`}} />
      {text && <>
        <div style={{position: 'absolute', top: 120, left: 60, right: 60, textAlign: 'center', ...AR, fontWeight: 500, fontSize: 70, color: 'rgba(225,235,255,.88)', opacity: pop}}>{top}</div>
        <div style={{position: 'absolute', top: 230, left: 20, right: 20, textAlign: 'center', ...AR, fontWeight: 900, fontSize: size, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#fff', textShadow: '0 10px 0 rgba(10,24,64,.35)', transform: `translateY(${(1 - pop) * 40}px) scale(${0.95 + pop * 0.05})`, opacity: pop}}>{head}</div>
      </>}
      {icon && <div style={{position: 'absolute', left: 150, top: 470 + fl, width: 260, height: 260, borderRadius: 56, background: icon.bg, boxShadow: '0 30px 50px rgba(5,15,60,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 900, fontSize: 150, letterSpacing: -6, color: icon.fg, transform: `rotate(${-4 + Math.sin(f / 30) * 2}deg) scale(${pop})`}}>{icon.label}</div>}
    </AbsoluteFill>
  );
};
