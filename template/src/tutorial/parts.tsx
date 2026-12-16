// Style "tutorial" (شرح) — the lesson/explainer language of Arabic tutorial reels.
// Rebuilt from three references Siha sent on 2026-12-16 (two vertical reels + one long landscape lesson):
// a dark navy canvas with a per-second segmented progress bar, a WhatsApp voice-note prop, macOS browser
// cards holding UI screenshots, a headline card with one highlighted keyword, and a glowing domain pill.
// The paper variant (cream canvas, marker highlight, dark UI cards) is the same vocabulary in daylight.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Fonts, ARABIC_FONT, ARABIC_FEATURES} from '../fonts';

export type Variant = 'night' | 'paper';

export type Pal = {
  bg: string;
  glow: string;
  grid: string;
  ink: string;
  dim: string;
  accent: string; // keyword / progress fill
  accent2: string; // cyan CTA + badge
  card: string;
  cardSolid: string;
  border: string;
  shadow: string;
  green: string;
  greenDeep: string;
  greenInk: string;
  chrome: string;
  chromeInk: string;
};

export const PALETTE: Record<Variant, Pal> = {
  night: {
    bg: '#0A101E',
    glow: 'radial-gradient(ellipse 90% 52% at 50% 12%, rgba(44,96,168,0.30) 0%, rgba(10,16,30,0) 72%)',
    grid: 'rgba(255,255,255,0.045)',
    ink: '#F2F6FF',
    dim: 'rgba(226,235,255,0.62)',
    accent: '#FFC72C',
    accent2: '#22D3EE',
    card: 'rgba(11,17,30,0.72)',
    cardSolid: '#0C1322',
    border: 'rgba(255,255,255,0.12)',
    shadow: '0 34px 70px rgba(0,0,0,0.55)',
    green: '#0B5C4B',
    greenDeep: '#073B30',
    greenInk: '#CFF7E1',
    chrome: '#0F1626',
    chromeInk: '#9FB0C8',
  },
  paper: {
    bg: '#F5F2E9',
    glow: 'radial-gradient(ellipse 90% 52% at 50% 10%, rgba(255,255,255,0.85) 0%, rgba(245,242,233,0) 70%)',
    grid: 'rgba(11,18,32,0.05)',
    ink: '#0B1220',
    dim: 'rgba(11,18,32,0.62)',
    accent: '#FFD84D',
    accent2: '#1D9BF0',
    card: '#121923',
    cardSolid: '#121923',
    border: 'rgba(11,18,32,0.12)',
    shadow: '0 30px 60px rgba(11,18,32,0.20)',
    green: '#0B5C4B',
    greenDeep: '#073B30',
    greenInk: '#CFF7E1',
    chrome: '#121923',
    chromeInk: '#9FB0C8',
  },
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** spring 0..1 (optionally with overshoot), eased the way the references move: quick out, settle, no bounce spam. */
export const enter = (t: number, at: number, fps: number, stiffness = 140, damping = 16) =>
  clamp(spring({frame: Math.round((t - at) * fps), fps, config: {stiffness, damping}}));

/** ease in/out for exits and sweeps */
export const ease = (k: number) => Easing.bezier(0.4, 0, 0.2, 1)(clamp(k));

// ---------------------------------------------------------------- background

export const TutorialBg: React.FC<{t: number; variant?: Variant; grid?: number}> = ({t, variant = 'night', grid = 96}) => {
  const p = PALETTE[variant];
  return (
    <AbsoluteFill style={{background: p.bg}}>
      <AbsoluteFill style={{background: p.glow}} />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${p.grid} 1px, transparent 1px), linear-gradient(90deg, ${p.grid} 1px, transparent 1px)`,
          backgroundSize: `${grid}px ${grid}px`,
          opacity: variant === 'night' ? 0.9 : 1,
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, #000 35%, transparent 100%)',
        }}
      />
      {/* faint floor light so the dark variant never reads as flat black */}
      {variant === 'night' ? (
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 30% at 50% 100%, rgba(34,211,238,0.10), rgba(10,16,30,0) 70%)', opacity: 0.9 + Math.sin(t * 0.6) * 0.05}} />
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- small parts

/** small dark pill with a status dot — the tag that opens the paper reference */
export const PillTag: React.FC<{t: number; text: string; at?: number; top?: number; variant?: Variant; size?: number}> = ({t, text, at = 0, top = 210, variant = 'paper', size = 34}) => {
  const {fps} = useVideoConfig();
  const p = PALETTE[variant];
  const e = enter(t, at, fps, 160, 18);
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: clamp(e * 1.6),
        transform: `translateY(${(1 - e) * -18}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          direction: 'rtl',
          padding: '14px 30px',
          borderRadius: 999,
          background: p.cardSolid,
          color: variant === 'night' ? '#E8F1FF' : '#EAF2FF',
          fontFamily: ARABIC_FONT,
          fontFeatureSettings: ARABIC_FEATURES,
          fontWeight: 700,
          fontSize: size,
          boxShadow: '0 14px 30px rgba(11,18,32,0.28)',
        }}
      >
        <span style={{width: 16, height: 16, borderRadius: 999, background: p.accent2, boxShadow: `0 0 18px ${p.accent2}`}} />
        {text}
      </div>
    </div>
  );
};

/** the per-second meter that runs under every beat of the dark reference */
export const SegmentedProgress: React.FC<{
  t: number;
  total: number;
  variant?: Variant;
  top?: number;
  width?: number;
  gap?: number;
  height?: number;
}> = ({t, total, variant = 'night', top = 1196, width = 964, gap = 8, height = 34}) => {
  const p = PALETTE[variant];
  const n = Math.max(8, Math.round(total));
  const segW = clamp((width - gap * (n - 1)) / n, 6, 26);
  const progress = clamp(t / total) * n;
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', gap, direction: 'ltr', alignItems: 'center'}}>
        {Array.from({length: n}, (_, i) => {
          const fill = clamp(progress - i);
          const active = fill > 0 && fill < 1;
          return (
            <div
              key={i}
              style={{
                width: segW,
                height,
                borderRadius: Math.min(6, segW / 2),
                background: variant === 'night' ? 'rgba(255,255,255,0.20)' : 'rgba(11,18,32,0.16)',
                overflow: 'hidden',
                boxShadow: active ? `0 0 22px ${p.accent}88` : undefined,
              }}
            >
              <div style={{width: `${fill * 100}%`, height: '100%', borderRadius: 'inherit', background: p.accent, opacity: fill > 0 ? 1 : 0}} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** headline card: «…» with one keyword lit up, words landing in order */
export type HWord = {t: string; accent?: boolean; marker?: boolean};

export const Headline: React.FC<{
  t: number;
  at?: number;
  words: HWord[];
  top?: number;
  size?: number;
  variant?: Variant;
  card?: boolean;
  width?: number;
  stagger?: number;
}> = ({t, at = 0, words, top = 1300, size = 56, variant = 'night', card = true, width = 940, stagger = 0.055}) => {
  const {fps} = useVideoConfig();
  const p = PALETTE[variant];
  const cardIn = enter(t, at, fps, 150, 17);
  const showCard = card && variant === 'night';
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          maxWidth: width,
          padding: showCard ? '22px 40px' : '0 30px',
          borderRadius: 40,
          background: showCard ? p.card : 'transparent',
          border: showCard ? `2px solid ${p.border}` : 'none',
          boxShadow: showCard ? '0 18px 44px rgba(0,0,0,0.35)' : 'none',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          gap: `0 ${size * 0.22}px`,
          direction: 'rtl',
          textAlign: 'center',
          fontFamily: ARABIC_FONT,
          fontFeatureSettings: ARABIC_FEATURES,
          fontWeight: 900,
          fontSize: size,
          lineHeight: 1.62,
          color: p.ink,
          opacity: clamp(cardIn * 1.8),
          transform: `translateY(${(1 - cardIn) * 22}px) scale(${0.96 + 0.04 * cardIn})`,
        }}
      >
        {words.map((w, i) => {
          const e = enter(t, at + 0.08 + i * stagger, fps, 240, 18);
          const lit = w.accent || w.marker;
          return (
            <span key={i} style={{position: 'relative', display: 'inline-block', opacity: clamp(e * 1.6), transform: `translateY(${(1 - e) * 16}px)`}}>
              <span
                style={{
                  position: 'relative',
                  zIndex: 1,
                  color: lit ? (w.marker ? '#0B1220' : p.accent) : p.ink,
                  padding: w.marker ? '0 0.16em' : undefined,
                  borderRadius: w.marker ? 12 : undefined,
                  backgroundImage: w.marker ? `linear-gradient(${p.accent},${p.accent})` : undefined,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: w.marker ? `${clamp((t - at - 0.18 - i * stagger) / 0.35) * 100}% 72%` : undefined,
                  backgroundPosition: w.marker ? 'right center' : undefined,
                }}
              >
                {w.t}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** WhatsApp-style voice note — the hook of the dark reference */
export const VoiceNote: React.FC<{
  t: number;
  at?: number;
  top?: number;
  name?: string;
  handle?: string;
  sub?: string;
  seconds?: number;
  avatar?: string;
  width?: number;
}> = ({t, at = 0, top = 470, name = 'عميل', handle = 'رسالة حقيقية', sub = 'رسالة صوتية حقيقية', seconds = 8, avatar = 'avatar/placeholder.jpg', width = 900}) => {
  const {fps} = useVideoConfig();
  const p = PALETTE.night;
  const e = enter(t, at, fps, 120, 15);
  const play = clamp((t - at - 0.6) / Math.min(6, seconds));
  const bars = 44;
  const h = 132;
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: clamp(e * 1.8),
        transform: `translateY(${(1 - e) * 60}px) scale(${0.94 + 0.06 * e})`,
      }}
    >
      <div
        style={{
          width,
          borderRadius: 34,
          padding: '30px 32px 32px',
          background: `linear-gradient(168deg, ${p.green} 0%, ${p.greenDeep} 100%)`,
          boxShadow: '0 40px 80px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.06)',
          fontFamily: ARABIC_FONT,
          fontFeatureSettings: ARABIC_FEATURES,
          direction: 'rtl',
        }}
      >
        {/* header */}
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 78, height: 78, borderRadius: 999, overflow: 'hidden', border: '2px solid rgba(255,255,255,0.5)'}}>
              <Img src={staticFile(avatar)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
              <div style={{color: '#FFFFFF', fontWeight: 800, fontSize: 40, display: 'flex', alignItems: 'center', gap: 12}}>
                {name}
                <span style={{color: 'rgba(207,247,225,0.75)', fontWeight: 600, fontSize: 30}}>• {handle}</span>
              </div>
              {sub && sub !== handle ? <div style={{color: 'rgba(207,247,225,0.62)', fontWeight: 500, fontSize: 28}}>{sub}</div> : null}
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 18px',
              borderRadius: 999,
              border: '1px solid rgba(207,247,225,0.35)',
              color: p.greenInk,
              fontSize: 26,
              fontWeight: 700,
              opacity: clamp(enter(t, at + 0.35, fps, 160, 18) * 1.4),
            }}
          >
            <span style={{width: 12, height: 12, borderRadius: 999, background: '#39E08B', boxShadow: '0 0 14px #39E08B'}} />
            تسجيل صوتي مباشر
          </div>
        </div>

        {/* player */}
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 24}}>
          <div
            style={{
              width: 86,
              height: 86,
              borderRadius: 999,
              background: '#12B886',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 24px rgba(0,0,0,0.35)',
              transform: `scale(${0.9 + 0.1 * enter(t, at + 0.2, fps, 220, 12)})`,
            }}
          >
            <div style={{display: 'flex', gap: 8}}>
              <span style={{width: 8, height: 26, borderRadius: 3, background: '#fff'}} />
              <span style={{width: 8, height: 26, borderRadius: 3, background: '#fff'}} />
            </div>
          </div>
          <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 5, height: h, direction: 'ltr'}}>
            {Array.from({length: bars}, (_, i) => {
              const seed = Math.sin(i * 1.7) * 0.5 + 0.5;
              const wobble = 0.72 + 0.28 * Math.sin(t * 3.4 + i * 0.5);
              const bh = (0.28 + 0.72 * seed) * h * wobble;
              const played = i / bars <= play;
              return (
                <span
                  key={i}
                  style={{
                    flex: 1,
                    height: Math.max(10, bh),
                    borderRadius: 3,
                    background: played ? 'rgba(223,248,234,0.95)' : 'rgba(207,247,225,0.38)',
                  }}
                />
              );
            })}
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, direction: 'ltr'}}>
          <div style={{color: 'rgba(207,247,225,0.8)', fontSize: 26, fontFamily: 'Inter, Helvetica, Arial, sans-serif', fontWeight: 600}}>
            0:{String(Math.round(play * seconds)).padStart(2, '0')} / 0:{String(seconds).padStart(2, '0')}
          </div>
          <div style={{color: 'rgba(207,247,225,0.7)', fontSize: 26, display: 'flex', alignItems: 'center', gap: 10}}>
            <span>2:14 PM</span>
            <span style={{color: '#7FE3B0', opacity: clamp(enter(t, at + 0.9, fps, 200, 14) * 1.4)}}>✓✓</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/** macOS browser window that holds a screen recording / UI shot */
export const Browser: React.FC<{
  t: number;
  at?: number;
  top?: number;
  url?: string;
  chip?: string;
  width?: number;
  height?: number;
  children?: React.ReactNode;
  variant?: Variant;
}> = ({t, at = 0, top = 380, url = 'file:///my-brand-preview.html', chip = 'Tutorial', width = 980, height = 620, children, variant = 'night'}) => {
  const {fps} = useVideoConfig();
  const p = PALETTE[variant];
  const e = enter(t, at, fps, 110, 16);
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: clamp(e * 1.8),
        transform: `translateY(${(1 - e) * 46}px) scale(${0.955 + 0.045 * e}) perspective(1600px) rotateX(${(1 - e) * 6}deg)`,
      }}
    >
      <div
        style={{
          width,
          borderRadius: 26,
          background: p.chrome,
          boxShadow: p.shadow,
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div style={{height: 66, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 10, direction: 'ltr', borderBottom: '1px solid rgba(255,255,255,0.06)'}}>
          <span style={{width: 13, height: 13, borderRadius: 999, background: '#FF5F57'}} />
          <span style={{width: 13, height: 13, borderRadius: 999, background: '#FEBC2E'}} />
          <span style={{width: 13, height: 13, borderRadius: 999, background: '#28C840'}} />
          <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}>
            <div
              style={{
                minWidth: 520,
                height: 38,
                borderRadius: 999,
                background: 'rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                color: p.chromeInk,
                fontSize: 20,
                fontFamily: 'Inter, Helvetica, Arial, sans-serif',
              }}
            >
              <svg width="14" height="16" viewBox="0 0 14 16" fill="none"><rect x="1" y="7" width="12" height="8" rx="2" stroke="#9FB0C8" strokeWidth="1.4" /><path d="M4 7V5a3 3 0 016 0v2" stroke="#9FB0C8" strokeWidth="1.4" /></svg>
              {url}
            </div>
          </div>
          <div style={{padding: '7px 16px', borderRadius: 10, background: 'rgba(34,211,238,0.14)', color: p.accent2, fontSize: 19, fontWeight: 700, fontFamily: 'Inter, Helvetica, Arial, sans-serif'}}>{chip}</div>
        </div>
        <div style={{height, padding: 18, background: p.cardSolid, direction: 'rtl'}}>{children}</div>
      </div>
    </div>
  );
};

/** dark rounded card (the paper reference's UI shots) with an optional cyan badge */
export const UiCard: React.FC<{t: number; at?: number; top?: number; width?: number; height?: number; variant?: Variant; children?: React.ReactNode; badge?: string}> = ({t, at = 0, top = 420, width = 900, height = 520, variant = 'night', children, badge}) => {
  const {fps} = useVideoConfig();
  const p = PALETTE[variant];
  const e = enter(t, at, fps, 120, 16);
  const b = enter(t, at + 0.55, fps, 220, 14);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: clamp(e * 1.8), transform: `translateY(${(1 - e) * 40}px) scale(${0.96 + 0.04 * e})`}}>
      <div style={{position: 'relative'}}>
        <div style={{width, height, borderRadius: 30, background: p.cardSolid, boxShadow: p.shadow, padding: 34, overflow: 'hidden'}}>{children}</div>
        {badge ? (
          <div
            style={{
              position: 'absolute',
              bottom: -26,
              left: '50%',
              transform: `translateX(-50%) scale(${0.8 + 0.2 * b})`,
              opacity: clamp(b * 1.5),
              padding: '14px 30px',
              borderRadius: 999,
              background: '#0E3A5C',
              border: '2px solid rgba(34,211,238,0.55)',
              color: '#DCF6FF',
              fontFamily: ARABIC_FONT,
              fontFeatureSettings: ARABIC_FEATURES,
              fontWeight: 800,
              fontSize: 30,
              whiteSpace: 'nowrap',
              boxShadow: '0 16px 34px rgba(0,0,0,0.35)',
            }}
          >
            {badge}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/** numbered step rows — the "01 / 02 / 03" list the dark reference uses inside its cards */
export const NumberedRows: React.FC<{t: number; at?: number; rows: string[]; active?: number; variant?: Variant}> = ({t, at = 0, rows, active = 0, variant = 'night'}) => {
  const {fps} = useVideoConfig();
  const p = PALETTE[variant];
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 18, direction: 'rtl'}}>
      {rows.map((r, i) => {
        const e = enter(t, at + i * 0.12, fps, 200, 17);
        const on = i === active;
        return (
          <div
            key={r}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              padding: '20px 24px',
              borderRadius: 20,
              background: on ? 'rgba(255,199,44,0.10)' : 'rgba(255,255,255,0.04)',
              border: `2px solid ${on ? 'rgba(255,199,44,0.65)' : 'rgba(255,255,255,0.10)'}`,
              opacity: clamp(e * 1.6),
              transform: `translateX(${(1 - e) * -26}px)`,
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 14,
                background: on ? p.accent : 'rgba(255,255,255,0.08)',
                color: on ? '#0B1220' : '#F2F6FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Inter, Helvetica, Arial, sans-serif',
                fontWeight: 800,
                fontSize: 26,
                direction: 'ltr',
              }}
            >
              {String(i + 1).padStart(2, '0')}
            </div>
            <div style={{color: '#F2F6FF', fontFamily: ARABIC_FONT, fontFeatureSettings: ARABIC_FEATURES, fontWeight: 800, fontSize: 38}}>{r}</div>
          </div>
        );
      })}
    </div>
  );
};

/** «التفاصيل هنا ←» plus the glowing domain pill */
export const CtaPill: React.FC<{t: number; at?: number; top?: number; label?: string; domain?: string; variant?: Variant}> = ({t, at = 0, top = 1540, label = 'التفاصيل هنا', domain = 'studio.example', variant = 'night'}) => {
  const {fps} = useVideoConfig();
  const p = PALETTE[variant];
  const e = enter(t, at, fps, 150, 17);
  const pill = enter(t, at + 0.15, fps, 130, 15);
  const glow = 0.55 + 0.45 * Math.sin(t * 2.2);
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 26,
        direction: 'rtl',
        opacity: clamp(e * 1.6),
        transform: `translateY(${(1 - e) * 24}px)`,
      }}
    >
      <div style={{color: variant === 'paper' ? '#0B1220' : p.accent, fontFamily: ARABIC_FONT, fontFeatureSettings: ARABIC_FEATURES, fontWeight: 900, fontSize: 44}}>{label}</div>
      <svg width="44" height="30" viewBox="0 0 44 30" fill="none" style={{opacity: 0.9}}>
        <path d="M42 15H4M4 15l11-11M4 15l11 11" stroke={p.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '16px 34px',
          borderRadius: 999,
          background: variant === 'night' ? 'rgba(10,16,30,0.65)' : 'rgba(255,255,255,0.85)',
          border: `2px solid ${p.accent2}`,
          boxShadow: `0 0 ${28 + glow * 26}px rgba(34,211,238,${0.28 + glow * 0.22})`,
          transform: `scale(${0.92 + 0.08 * pill})`,
          opacity: clamp(pill * 1.6),
        }}
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.2" stroke={p.accent2} strokeWidth="1.9" />
          <ellipse cx="12" cy="12" rx="4" ry="9.2" stroke={p.accent2} strokeWidth="1.6" />
          <path d="M2.8 12h18.4" stroke={p.accent2} strokeWidth="1.6" />
        </svg>
        <div style={{fontFamily: 'Inter, Helvetica, Arial, sans-serif', fontWeight: 800, fontSize: 42, color: variant === 'night' ? '#FFFFFF' : p.ink, direction: 'ltr'}}>{domain}</div>
      </div>
    </div>
  );
};

/** circular presenter head with the gold ring and the two faint outer rings */
export const AvatarRing: React.FC<{t: number; at?: number; top?: number; size?: number; src?: string; variant?: Variant}> = ({t, at = 0, top = 250, size = 320, src = 'avatar/placeholder.jpg', variant = 'night'}) => {
  const {fps} = useVideoConfig();
  const p = PALETTE[variant];
  const e = enter(t, at, fps, 110, 14);
  const breath = 1 + Math.sin(t * 1.4) * 0.012;
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: clamp(e * 1.7), transform: `scale(${(0.82 + 0.18 * e) * breath})`}}>
      <div style={{position: 'relative', width: size, height: size}}>
        {[1.28, 1.14].map((k, i) => (
          <div key={i} style={{position: 'absolute', inset: 0, transform: `scale(${k})`, borderRadius: 999, border: `2px solid ${p.accent}`, opacity: 0.1 - i * 0.03}} />
        ))}
        <div style={{position: 'absolute', inset: 0, borderRadius: 999, overflow: 'hidden', border: `6px solid ${p.accent}`, boxShadow: `0 0 60px ${p.accent}55`}}>
          <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
      </div>
    </div>
  );
};

/** the thin stacked waveform lines that run behind the landscape lesson */
export const WaveLines: React.FC<{t: number; top?: number; opacity?: number; color?: string; height?: number}> = ({t, top = 560, opacity = 0.55, color = '#2E7DF6', height = 220}) => {
  const path = (amp: number, phase: number, freq: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const x = (i / 40) * 1080;
      const y = height / 2 + Math.sin(i * freq + t * 2 + phase) * amp + Math.sin(i * freq * 2.3 + t * 1.1) * amp * 0.25;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, height, opacity}}>
      <svg width="1080" height={height} viewBox={`0 0 1080 ${height}`} fill="none">
        <path d={path(38, 0, 0.42)} stroke={color} strokeWidth="4" strokeLinecap="round" />
        <path d={path(24, 1.6, 0.55)} stroke="#7FB2FF" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <path d={path(14, 3.1, 0.7)} stroke="#BFD8FF" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      </svg>
    </div>
  );
};

/** a UI screenshot stand-in: rows of skeleton bars, so the browser card reads as a real app without shipping a screenshot */
export const SkeletonApp: React.FC<{t: number; variant?: Variant; accent?: string}> = ({t, variant = 'night', accent = '#FFC72C'}) => {
  const p = PALETTE[variant];
  const rows = [0.86, 0.62, 0.74, 0.5, 0.68];
  const styles = ['سينمائي', 'دهبي', 'مينيمال'];
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 16, height: '100%'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
          <span style={{width: 18, height: 18, borderRadius: 6, background: accent}} />
          <span style={{width: 130, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.18)'}} />
          <span style={{width: 74, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.10)'}} />
        </div>
        <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
          <span style={{width: 54, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.12)'}} />
          <span style={{width: 96, height: 30, borderRadius: 999, background: accent, opacity: 0.9}} />
        </div>
      </div>
      <div style={{flex: 1, display: 'flex', gap: 16}}>
        {/* the design being previewed */}
        <div style={{flex: 1.35, borderRadius: 16, background: 'rgba(255,255,255,0.05)', border: `1px solid ${p.border}`, padding: 20, display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{width: 96, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.14)'}} />
            <span style={{width: 42, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.10)'}} />
          </div>
          <div style={{width: '78%', height: 26, borderRadius: 8, background: accent, opacity: 0.92, transform: `scaleX(${0.96 + Math.sin(t * 1.2) * 0.02})`, transformOrigin: 'right center'}} />
          {rows.map((w, i) => (
            <div key={i} style={{width: `${w * 100}%`, height: 12, borderRadius: 6, background: i === 1 ? 'rgba(255,255,255,0.26)' : 'rgba(255,255,255,0.16)'}} />
          ))}
          <div style={{marginTop: 'auto', height: 34, borderRadius: 10, background: 'rgba(34,211,238,0.16)', border: '1px solid rgba(34,211,238,0.35)', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8}}>
            <span style={{width: 10, height: 10, borderRadius: 999, background: '#22D3EE'}} />
            <span style={{width: 120, height: 10, borderRadius: 5, background: 'rgba(34,211,238,0.45)'}} />
          </div>
        </div>
        {/* the style list */}
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 10}}>
          {styles.map((s, i) => {
            const on = i === 1;
            return (
              <div
                key={s}
                style={{
                  flex: 1,
                  borderRadius: 14,
                  background: on ? 'rgba(255,199,44,0.12)' : 'rgba(255,255,255,0.04)',
                  border: `1.5px solid ${on ? 'rgba(255,199,44,0.6)' : 'rgba(255,255,255,0.10)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '0 14px',
                }}
              >
                <span style={{width: 34, height: 34, borderRadius: 9, background: on ? accent : 'rgba(255,255,255,0.12)'}} />
                <span style={{width: 72, height: 11, borderRadius: 6, background: on ? 'rgba(255,199,44,0.75)' : 'rgba(255,255,255,0.18)'}} />
                {on ? <span style={{marginLeft: 'auto', color: accent, fontSize: 22, fontWeight: 900}}>✓</span> : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** mount the Arabic faces once per composition */
export const TutorialFonts: React.FC = () => <Fonts />;

/** tiny helper used by the demo composition: frame -> seconds */
export const useT = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};

export {clamp, interpolate};

/** phone mockup: an ad playing on one person's phone, drawn in the style's own vocabulary */
export const PhoneMock: React.FC<{t: number; at?: number; w?: number; src?: string; label?: string; accent?: string}> = ({t, at = 0, w = 320, src, label, accent = '#FFC72C'}) => {
  const {fps} = useVideoConfig();
  const e = enter(t, at, fps, 130, 15);
  const h = w * 2.06;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: clamp(e * 1.6), transform: `translateY(${(1 - e) * 40}px) scale(${0.94 + 0.06 * e})`}}>
      <div style={{width: w, height: h, borderRadius: w * 0.16, background: '#0B1220', border: '3px solid rgba(255,255,255,0.18)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', padding: w * 0.045, position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: w * 0.06, left: '50%', transform: 'translateX(-50%)', width: w * 0.3, height: w * 0.045, borderRadius: 999, background: '#05080f', zIndex: 2}} />
        <div style={{width: '100%', height: '100%', borderRadius: w * 0.11, overflow: 'hidden', background: '#111a2b', position: 'relative'}}>
          {src ? <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : (
            <div style={{padding: 14, display: 'flex', flexDirection: 'column', gap: 10, height: '100%', background: 'linear-gradient(165deg, #16233b 0%, #0a101e 100%)'}}>
              <div style={{background: '#fff', borderRadius: 12, padding: '8px 10px', display: 'flex', justifyContent: 'center'}}>
                <Img src={staticFile('demo/brand-logo.jpg')} style={{width: '58%', display: 'block'}} />
              </div>
              <div style={{width: '88%', height: 14, borderRadius: 6, background: accent, opacity: 0.95}} />
              <div style={{width: '70%', height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.28)'}} />
              <div style={{width: '54%', height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.18)'}} />
              <div style={{marginTop: 'auto', height: 26, borderRadius: 999, background: accent, opacity: 0.92}} />
            </div>
          )}
        </div>
      </div>
      {label ? <div style={{padding: '10px 22px', borderRadius: 999, background: 'rgba(10,16,30,0.8)', border: '2px solid rgba(255,255,255,0.18)', color: '#F2F6FF', fontFamily: ARABIC_FONT, fontFeatureSettings: ARABIC_FEATURES, fontWeight: 800, fontSize: 30}}>{label}</div> : null}
    </div>
  );
};

/** the screen prop: the real LED panel photo, framed as a lit sign */
export const ScreenProp: React.FC<{t: number; at?: number; w?: number; h?: number; src: string; label?: string}> = ({t, at = 0, w = 420, h, src, label}) => {
  const hh = h ?? Math.round(w * 1.35);
  const {fps} = useVideoConfig();
  const e = enter(t, at + 0.1, fps, 120, 15);
  const glow = 0.5 + 0.5 * Math.sin(t * 2);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: clamp(e * 1.6), transform: `translateY(${(1 - e) * 40}px) scale(${0.94 + 0.06 * e})`}}>
      <div style={{width: w, height: hh, borderRadius: 22, overflow: 'hidden', border: '3px solid rgba(255,255,255,0.16)', boxShadow: `0 30px 70px rgba(0,0,0,0.55), 0 0 ${30 + glow * 40}px rgba(34,211,238,0.25)`}}>
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
      </div>
      {label ? <div style={{padding: '10px 22px', borderRadius: 999, background: 'rgba(10,16,30,0.8)', border: '2px solid rgba(34,211,238,0.55)', color: '#DCF6FF', fontFamily: ARABIC_FONT, fontFeatureSettings: ARABIC_FEATURES, fontWeight: 800, fontSize: 30}}>{label}</div> : null}
    </div>
  );
};
