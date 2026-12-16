// Style "tutorial" (شرح) — demo reel, style cards and gallery frame.
// The demo is built on the same scene engine a real client ad uses (TutorialAd), so what you see here is
// exactly the format the ad will be assembled from: scenes with footage, a caption each, voiceover per scene.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  Browser,
  CtaPill,
  Headline,
  PALETTE,
  PillTag,
  SegmentedProgress,
  SkeletonApp,
  TutorialBg,
  UiCard,
  NumberedRows,
  type Variant,
} from './parts';
import {TutorialAd, type EndCard, type Scene} from './TutorialAd';

const DEMO_SCENES: Scene[] = [
  {
    dur: 4,
    kind: 'statement',
    label: 'ستايل الشرح • tutorial',
    caption: [{t: 'إزاي'}, {t: 'تعمل'}, {t: 'ريل'}, {t: 'شرح'}, {t: 'في'}, {t: '٣'}, {t: 'خطوات', marker: true}],
  },
  {
    dur: 5,
    kind: 'voice',
    voice: {name: 'عميل', handle: 'رسالة حقيقية', seconds: 8},
    caption: [{t: 'اسمع', accent: true}, {t: 'الرسالة'}, {t: 'دي'}, {t: 'الأول'}],
  },
  {
    dur: 5,
    kind: 'media',
    label: 'الأداة',
    url: 'file:///studio-preview.html',
    chip: 'tutorial',
    caption: [{t: 'افتح'}, {t: 'الأداة'}, {t: 'واختار'}, {t: 'الستايل', accent: true}],
  },
  {
    dur: 5,
    kind: 'steps',
    rows: ['التخطيط', 'التقييم', 'التقديم'],
    active: 1,
    badge: '٣ خطوات وخلصت ✓',
    caption: [{t: 'التخطيط،'}, {t: 'التقييم،'}, {t: 'التقديم', marker: true}],
  },
];

const COMPARE_SCENE: Scene = {
  dur: 5,
  kind: 'compare',
  phoneLabel: 'شخص واحد',
  screenLabel: 'ناس كتير في نفس الوقت',
  screenSrc: 'demo/site-screen.jpg',
  caption: [{t: 'إعلانك'}, {t: 'قدام'}, {t: 'ناس'}, {t: 'كتير', marker: true}],
};

const DEMO_END: EndCard = {logo: 'demo/brand-logo.jpg', line: 'أول شاشة إعلانات في طما', number: '01015226401', cta: 'التفاصيل هنا', domain: 'eshaar.example'};

export type TutorialProps = {variant?: Variant};

export const TutorialReel: React.FC<TutorialProps> = ({variant = 'night'}) => (
  <TutorialAd variant={variant} scenes={DEMO_SCENES} end={DEMO_END} endDur={5} />
);

// ---------------------------------------------------------------- gallery card (1 frame)

export const StyleCardTutorial: React.FC = () => {
  const t = 9;
  return (
    <AbsoluteFill>
      <TutorialBg t={t} variant="night" />
      <PillTag t={t} at={0} top={150} variant="night" text="ستايل الشرح • tutorial" />
      <Headline t={t} at={0} top={260} size={80} card={false} words={[{t: 'شرح'}, {t: 'بالكروت', marker: true}]} />
      <Browser t={t} at={0} top={470} url="file:///studio-preview.html" chip="tutorial" width={900} height={430}>
        <SkeletonApp t={t} variant="night" accent="#FFC72C" />
      </Browser>
      <Headline t={t} at={0} top={1010} size={46} card words={[{t: '«'}, {t: 'نوتة'}, {t: 'صوتية،'}, {t: 'شاشة،'}, {t: 'وخطوات', accent: true}, {t: '»'}]} />
      <SegmentedProgress t={t} total={24} variant="night" top={1180} width={860} />
      <CtaPill t={t} at={0} top={1310} domain="studio.example" variant="night" />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: 'Inter, Helvetica, Arial, sans-serif', fontWeight: 800, fontSize: 44, color: 'rgba(226,235,255,0.75)', direction: 'ltr'}}>tutorial</div>
    </AbsoluteFill>
  );
};

/** one representative frame of the style for the README gallery */
export const StyleDemoTutorial: React.FC = () => {
  const t = 11;
  return (
    <AbsoluteFill>
      <TutorialBg t={t} variant="night" />
      <PillTag t={t} at={0} top={160} variant="night" text="ستايل الشرح • tutorial" />
      <Browser t={t} at={0} top={330} url="file:///studio-preview.html" chip="tutorial" width={980} height={600}>
        <SkeletonApp t={t} variant="night" accent="#FFC72C" />
      </Browser>
      <Headline t={t} at={0} top={1020} size={60} words={[{t: 'افتح'}, {t: 'الأداة'}, {t: 'واختار'}, {t: 'الستايل', accent: true}]} />
      <SegmentedProgress t={t} total={24} variant="night" top={1240} />
      <CtaPill t={t} at={0} top={1380} domain="studio.example" variant="night" />
    </AbsoluteFill>
  );
};

/** daylight variant, same vocabulary */
export const StyleCardTutorialPaper: React.FC = () => {
  const t = 9;
  return (
    <AbsoluteFill>
      <TutorialBg t={t} variant="paper" grid={72} />
      <PillTag t={t} at={0} top={190} variant="paper" text="نظام إنتاج الريلز بالكود" />
      <Headline t={t} at={0} top={300} size={78} variant="paper" card={false} words={[{t: 'كل'}, {t: 'الفيديو'}, {t: 'من'}, {t: 'فولدر', marker: true}, {t: 'واحد'}]} />
      <UiCard t={t} at={0} top={520} width={900} height={440} variant="paper" badge="معاينة الستايلات ✓">
        <NumberedRows t={t} at={0} rows={['التخطيط', 'التقييم', 'التقديم']} active={0} variant="paper" />
      </UiCard>
      <SegmentedProgress t={t} total={24} variant="paper" top={1160} width={860} />
      <CtaPill t={t} at={0} top={1290} domain="studio.example" variant="paper" />
      <div style={{position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center', fontFamily: 'Inter, Helvetica, Arial, sans-serif', fontWeight: 800, fontSize: 44, color: 'rgba(11,18,32,0.65)', direction: 'ltr'}}>tutorial · paper</div>
    </AbsoluteFill>
  );
};

export {PALETTE};
