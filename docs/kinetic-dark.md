# ستايل كينتيك دارك | `kinetic-dark`

لوك داكن مأخوذ من ريلز الإعلانات الحديثة: خلفية كحلي شبه أسود وفيها توهج بنفسجي/ماجنتا ورا الشخصية، حروف تقيلة بتنزل كلمة كلمة على الإيقاع، وكلمة واحدة بلون وردي.

## اللي جواه (`template/src/kit/KineticDark.tsx`)
| المكوّن | وظيفته |
|---|---|
| `KDBg` | الخلفية الداكنة + التوهج البنفسجي/الوردي ورا الشخصية |
| `KDMan` | الشخصية مقصوصة بحافة بيضا رفيعة وتوهج ماجنتا |
| `KDCircle` | الشخصية صغيرة جوه دايرة بحلقة وردي في ركن الشاشة |
| `KDKinetic` | عنوان كبير، كل كلمة تنزل في وقتها، `accent: true` للكلمة الوردي |
| `KDChip` / `KDBadge` | كروت وشرايح UI زجاجية عايمة وتسميات |
| `WordCaptions` + `pill` | كابشن كلمة بكلمة جوه كبسولة غامقة في التلت الأخير |
| `CornerInset` | لقطة صغيرة (خام / بعد) في ركن، فيها `border` و`labelBg` للتناسق مع الستايل |

الحركة (`kit/Motion.tsx`: punch / pull / drift / beat) والصوت (`scripts/sfx-from-timeline.py`) شغالين معاه زي أي ستايل.

## جرّبه
```bash
cd template
npx remotion still src/index.ts style-card-kinetic-dark card.png
npx remotion still src/index.ts style-demo-kinetic-dark demo.png
```
كارت الستايل: `docs/img/style-kinetic-dark.jpg`. الشخصية الافتراضية مولّدة ومحايدة (`public/avatar/placeholder-cut.png`).

## هات شخصيتك
ادّي `src` لأي PNG شفاف (بوست 1080x914): `<KDMan src="local/me.png" .../>`. الملف يفضل عندك محلي.

## الأمان على الحواف
`kit/safe.ts`: هامش 120px فوق وتحت و60px جنب. الكابشن فيه line-height 1.75 وpadding عشان الحروف العربي ما تتقصش. الـ punch-in بيكبّر من النص فخلّي العناوين اللي قريبة من الحافة بحركة أقل.

## أداة مساعدة
`scripts/inpaint-region.py` بتشيل لوجو/طبعة من صورة (مثلا ماركة على تيشيرت في لقطة "خام") قبل ما تستخدمها.
