// Style "tutorial" (شرح) — the scene engine.
// A lesson reel is a fixed vertical rhythm: media card on top, one on-screen Arabic caption under it,
// a per-second meter under everything, then a brand end card. This file is the part that makes the style
// able to carry a real client ad: N scenes, each with its own footage/photo, caption and voiceover line.
import React from 'react';
import {ARABIC_FONT, ARABIC_FEATURES} from '../fonts';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {
  AvatarRing,
  Browser,
  PhoneMock,
  ScreenProp,
  CtaPill,
  Headline,
  NumberedRows,
  PALETTE,
  PillTag,
  SegmentedProgress,
  SkeletonApp,
  TutorialBg,
  UiCard,
  VoiceNote,
  type HWord,
  type Variant,
} from './parts';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export type Media = {kind: 'image' | 'video'; src: string; startFrom?: number};

export type Scene = {
  /** seconds this scene holds */
  dur: number;
  kind?: 'media' | 'voice' | 'steps' | 'statement' | 'compare' | 'screen';
  /** on-screen Arabic caption (one line per scene) */
  caption?: HWord[];
  /** small pill above the card */
  label?: string;
  media?: Media;
  url?: string;
  chip?: string;
  badge?: string;
  /** voiceover line for this scene: a file in template/public */
  vo?: string;
  // voice-note scene
  voice?: {name?: string; handle?: string; sub?: string; seconds?: number; avatar?: string};
  // steps scene
  rows?: string[];
  active?: number;
  // compare scene: one phone against the real screen
  phones?: number;
  phoneLabel?: string;
  screenLabel?: string;
  screenSrc?: string;
  screenH?: number;
  phoneSrc?: string;
};

export type EndCard = {
  avatar?: string;
  logo?: string;
  brand?: string;
  line?: string;
  number?: string;
  cta?: string;
  domain?: string;
  vo?: string;
};

export type TutorialAdProps = {
  variant?: Variant;
  scenes: Scene[];
  end?: EndCard;
  /** seconds the brand end card holds (default 4) */
  endDur?: number;
  /** words per second for the headline stagger */
  stagger?: number;
};

const MediaBox: React.FC<{media: Media; radius?: number}> = ({media, radius = 18}) => (
  <div style={{width: '100%', height: '100%', borderRadius: radius, overflow: 'hidden', position: 'relative', background: '#05080f'}}>
    {media.kind === 'video' ? (
      <OffthreadVideo src={staticFile(media.src)} startFrom={media.startFrom ? Math.round(media.startFrom * 30) : undefined} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    ) : (
      <Img src={staticFile(media.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    )}
    {/* the thin edge light the reference keeps on every screen card */}
    <div style={{position: 'absolute', inset: 0, borderRadius: radius, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.10)'}} />
  </div>
);

const SceneBody: React.FC<{scene: Scene; t: number; variant: Variant}> = ({scene, t, variant}) => {
  const kind = scene.kind ?? (scene.media ? 'media' : scene.caption ? 'statement' : 'media');
  const caption = scene.caption ?? [];

  if (kind === 'voice') {
    return (
      <>
        {/* the big presenter circle the reference opens on, then the note drops under it */}
        {scene.voice?.avatar ? <AvatarRing t={t} at={0} top={230} size={280} src={scene.voice.avatar} variant={variant} /> : null}
        <VoiceNote t={t} at={0.15} top={scene.voice?.avatar ? 560 : 520} name={scene.voice?.name} handle={scene.voice?.handle} sub={scene.voice?.sub} seconds={scene.voice?.seconds ?? 8} avatar={scene.voice?.avatar} />
        {caption.length ? <Headline t={t} at={0.25} top={1275} size={58} variant={variant} words={caption} /> : null}
      </>
    );
  }

  if (kind === 'steps') {
    return (
      <>
        <UiCard t={t} at={0} top={400} width={900} height={470} variant={variant} badge={scene.badge}>
          <NumberedRows t={t} at={0.15} rows={scene.rows ?? ['التخطيط', 'التقييم', 'التقديم']} active={scene.active ?? 1} variant={variant} />
        </UiCard>
        {caption.length ? <Headline t={t} at={0.2} top={1275} size={58} variant={variant} words={caption} /> : null}
      </>
    );
  }

  if (kind === 'compare') {
    const n = Math.max(1, scene.phones ?? 1);
    const pw = n === 1 ? 320 : n === 2 ? 250 : 210;
    return (
      <>
        <div style={{position: 'absolute', top: 360, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
          {Array.from({length: n}, (_, i) => (
            <div key={i} style={{transform: `translateY(${(i % 2 === 0 ? 1 : -1) * (n > 1 ? 26 : 0)}px)`}}>
              <PhoneMock t={t} at={i * 0.12} w={pw} src={scene.phoneSrc} label={n === 1 ? scene.phoneLabel : undefined} />
            </div>
          ))}
          {scene.screenSrc ? (
            <>
              <div style={{fontFamily: ARABIC_FONT, fontWeight: 900, fontSize: 54, color: PALETTE[variant].accent, opacity: 0.9}}>≠</div>
              <ScreenProp t={t} at={0.1} w={400} src={scene.screenSrc} label={scene.screenLabel} />
            </>
          ) : null}
        </div>
        {n > 1 && scene.phoneLabel ? (
          <div style={{position: 'absolute', top: 900, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
            <div style={{padding: '10px 24px', borderRadius: 999, background: 'rgba(10,16,30,0.8)', border: '2px solid rgba(255,255,255,0.18)', color: '#F2F6FF', fontFamily: ARABIC_FONT, fontWeight: 800, fontSize: 30}}>{scene.phoneLabel}</div>
          </div>
        ) : null}
        {caption.length ? <Headline t={t} at={0.25} top={1275} size={58} variant={variant} words={caption} /> : null}
      </>
    );
  }

  if (kind === 'screen') {
    return (
      <>
        {scene.label ? <PillTag t={t} at={0} top={210} variant={variant} text={scene.label} /> : null}
        <div style={{position: 'absolute', top: 330, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          {scene.screenSrc ? <ScreenProp t={t} at={0} w={620} h={scene.screenH ?? 720} src={scene.screenSrc} label={scene.screenLabel} /> : null}
        </div>
        {caption.length ? <Headline t={t} at={0.2} top={1275} size={58} variant={variant} words={caption} /> : null}
      </>
    );
  }

  if (kind === 'statement') {
    return (
      <>
        {scene.label ? <PillTag t={t} at={0} top={250} variant={variant} text={scene.label} /> : null}
        {caption.length ? <Headline t={t} at={0.05} top={560} size={78} variant={variant} card={false} words={caption} /> : null}
      </>
    );
  }

  // media: a real photo or clip, framed in the style's browser window
  return (
    <>
      {scene.label ? <PillTag t={t} at={0} top={200} variant={variant} text={scene.label} /> : null}
      <Browser t={t} at={0} top={330} url={scene.url ?? 'file:///preview.html'} chip={scene.chip ?? 'tutorial'} width={980} height={620} variant={variant}>
        {scene.media ? <MediaBox media={scene.media} /> : <SkeletonApp t={t} variant={variant} accent={PALETTE[variant].accent} />}
      </Browser>
      {caption.length ? <Headline t={t} at={0.2} top={1275} size={58} variant={variant} words={caption} /> : null}
      {scene.badge ? (
        <div style={{position: 'absolute', top: 900, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{padding: '12px 26px', borderRadius: 999, background: '#0E3A5C', border: '2px solid rgba(34,211,238,0.55)', color: '#DCF6FF', fontFamily: "'Cairo', 'Tajawal', sans-serif", fontWeight: 800, fontSize: 28}}>{scene.badge}</div>
        </div>
      ) : null}
    </>
  );
};

/** the brand end card: logo on its plate, brand line, number, domain pill */
export const TutorialEndCard: React.FC<{t: number; end: EndCard; variant: Variant}> = ({t, end, variant}) => {
  const p = PALETTE[variant];
  return (
    <>
      {end.avatar && !end.logo ? (
        <div style={{position: 'absolute', top: 360, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 260, height: 260, borderRadius: 999, overflow: 'hidden', border: `6px solid ${p.accent}`, boxShadow: `0 0 60px ${p.accent}55`}}>
            <Img src={staticFile(end.avatar)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </div>
        </div>
      ) : null}
      {end.logo ? (
        <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: '#FFFFFF', borderRadius: 28, padding: '22px 28px', boxShadow: '0 30px 70px rgba(0,0,0,0.45)'}}>
            <Img src={staticFile(end.logo)} style={{width: 320, display: 'block'}} />
          </div>
        </div>
      ) : null}
      {end.brand ? (
        <div style={{position: 'absolute', top: 840, left: 0, right: 0, textAlign: 'center', color: p.ink, fontFamily: "'Cairo', 'Tajawal', sans-serif", fontWeight: 900, fontSize: 64}}>{end.brand}</div>
      ) : null}
      {end.line ? (
        <div style={{position: 'absolute', top: 935, left: 0, right: 0, textAlign: 'center', color: p.dim, fontFamily: "'Cairo', 'Tajawal', sans-serif", fontWeight: 700, fontSize: 40}}>{end.line}</div>
      ) : null}
      {end.number ? (
        <div style={{position: 'absolute', top: 1010, left: 0, right: 0, textAlign: 'center', color: p.accent, fontFamily: 'Inter, Helvetica, Arial, sans-serif', fontWeight: 800, fontSize: 58, direction: 'ltr'}}>{end.number}</div>
      ) : null}
      {end.cta ? <CtaPill t={t} at={0.15} top={1400} label={end.cta} domain={end.domain ?? 'studio.example'} variant={variant} /> : null}
    </>
  );
};

export const TutorialAd: React.FC<TutorialAdProps> = ({variant = 'night', scenes, end, endDur = 4, stagger = 0.055}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const p = PALETTE[variant];
  const total = Math.max(1, scenes.reduce((a, s) => a + s.dur, 0) + (end ? endDur : 0));

  let cursor = 0;
  const slots = scenes.map((s) => {
    const from = cursor;
    cursor += s.dur;
    return {scene: s, from, to: cursor};
  });

  return (
    <AbsoluteFill style={{background: p.bg}}>
      <TutorialBg t={t} variant={variant} />

      {slots.map(({scene, from, to}, i) => (
        <Sequence key={i} from={Math.round(from * fps)} durationInFrames={Math.round((to - from) * fps)}>
          <SceneSlot scene={scene} from={from} to={to} variant={variant} stagger={stagger} />
          {scene.vo ? <Audio src={staticFile(scene.vo)} /> : null}
        </Sequence>
      ))}

      {end ? (
        <Sequence from={Math.round(cursor * fps)} durationInFrames={Math.round(endDur * fps)}>
          <EndSlot t0={cursor} end={end} variant={variant} />
          {end.vo ? <Audio src={staticFile(end.vo)} /> : null}
        </Sequence>
      ) : null}

      <SegmentedProgress t={t} total={total} variant={variant} top={1196} />
    </AbsoluteFill>
  );
};

/** one scene slot: local time, enter, hold, 0.3s fade out so the meter keeps running through the change */
const SceneSlot: React.FC<{scene: Scene; from: number; to: number; variant: Variant; stagger: number}> = ({scene, from, to, variant, stagger}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = f / fps;
  const out = clamp((local - ((to - from) - 0.3)) / 0.3);
  const op = (1 - out) * clamp(local / 0.12);
  return (
    <AbsoluteFill style={{opacity: op, transform: `scale(${1 - 0.012 * out})`}}>
      <SceneBody scene={scene} t={local} variant={variant} />
    </AbsoluteFill>
  );
};

const EndSlot: React.FC<{t0: number; end: EndCard; variant: Variant}> = ({t0, end, variant}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <TutorialEndCard t={f / fps} end={end} variant={variant} />
    </AbsoluteFill>
  );
};
