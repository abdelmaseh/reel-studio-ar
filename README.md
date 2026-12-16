<div dir="rtl" align="center">

<img src="docs/img/banner.png" alt="si7a Reel Studio - استوديو الريل" width="100%">

<br>

<a href="https://github.com/abdelmaseh/reel-studio-ar"><img src="docs/img/btn-star.png" alt="Star on GitHub" height="48"></a> <a href="https://t.me/abdelmasehrefaat"><img src="docs/img/btn-telegram.png" alt="Telegram" height="48"></a> <a href="https://instagram.com/si7a_ref3t_"><img src="docs/img/btn-instagram.png" alt="Instagram" height="48"></a>

<br><br>

**استوديو متكامل لإنتاج ريلز إعلانية عربية بجودة بريميوم، بأمر واحد.**
<br>
*A complete, batteries-included pipeline for premium vertical Arabic ad reels.*

`1080x1920` · `60fps delivery` · `H.264 + AAC` · `WhatsApp-ready under 14 MB` · `Remotion 4`

</div>

---

<div dir="rtl">

## 📖 طريقة الاستخدام | How to use

**الفكرة:** الاستوديو بيجمع ملفاتك الجاهزة (صوت، لقطات، كابشن) ويطلعلك ريل رأسي 1080x1920 جاهز للنشر. الاستوديو بيعمل المونتاج والموشن والكابشن والريندر. التعليق الصوتي واللقطات بتجهزهم إنت وتديهم له.

### الخطوات

> كل خطوة تحت فيها: الشرح، **الأمر** (انسخه كما هو)، و**صورة** لشكل النجاح. الصور من تشغيل حقيقي للأوامر.

| # | الخطوة | علامة النجاح |
|---|--------|--------------|
| 1 | نزّل الريبو | فولدر `reel-studio-ar` فيه `INSTALL.sh` |
| 2 | التثبيت | `== install complete ==` |
| 3 | جرّب الديمو | ملف `preview.png` اتعمل |
| 4 | جهّز الخامات | صوت + لقطات + نص الكابشن |
| 5 | اختار الستايل | معاينة الستايل بتفتح |
| 6 | الريندر | `wrote out.mp4` |
| 7 | فحص الجودة | `QA gate: PASS` |

#### 1️⃣ نزّل الريبو
افتح Git Bash (ويندوز) أو التيرمنال (ماك/لينكس) واكتب:

<div dir="ltr">

```bash
git clone https://github.com/abdelmaseh/reel-studio-ar.git
cd reel-studio-ar
```

</div>

<p align="center"><img src="docs/img/install/step1-clone.png" alt="git clone" width="820"></p>

#### 2️⃣ التثبيت (مرة واحدة)
بيتأكد من Node 22.18+ و Git و curl، وبيحمّل ffmpeg لوحده لو مش موجود، وبينزّل الخطوط والمؤثرات. تقدر تشغّله تاني في أي وقت بأمان.

<div dir="ltr">

```bash
./INSTALL.sh
```

</div>

<p align="center"><img src="docs/img/install/step2-install.png" alt="INSTALL.sh" width="820"></p>

> لو طلع `MISSING: ...` السكريبت بيقولك الأمر اللي تحله (مثلاً `winget install OpenJS.NodeJS.LTS`)، نفّذه وشغّل `./INSTALL.sh` تاني.

#### 3️⃣ جرّب الديمو الأول
عشان تتأكد إن كل حاجة شغالة. الأوامر من فولدر `template`:

<div dir="ltr">

```bash
cd template
npx remotion still src/index.ts Demo preview.png --frame=45
```

</div>

<p align="center"><img src="docs/img/install/step3-smoke-cmd.png" alt="remotion still" width="820"></p>

#### 4️⃣ جهّز الخامات
التعليق الصوتي واللقطات بتجهزهم إنت وتديهم للاستوديو:
- **التعليق الصوتي:** ملف `vo.mp3` أو `vo.wav` (إنت اللي بتسجله أو بتولده).
- **اللقطات:** لقطاتك، أو من مكتبة مجانية (إنجليزي بيدي نتايج أحسن، وكل لقطة معاها ملف ترخيص):

<div dir="ltr">

```bash
node scripts/broll-fetch.mjs "coffee pour" --n 3 --out work/broll
```

</div>
- **الكابشن:** النص العربي على توقيت الكلام الحقيقي:

<div dir="ltr">

```bash
python3 scripts/align-captions.py vo.wav script.txt captions.json
```

</div>

**مونتاج على الإيقاع (اختياري):**

<div dir="ltr">

```bash
npm run beats -- music.mp3 --out beats.json
node scripts/montage/cut-points.mjs voice.wav --out sil.json
npm run montage:plan -- --clips a.mp4 b.mp4 --beats beats.json --every 2 --seconds 20 --music song.mp3 --out src/montage/sample-edl.json
```

</div>

#### 5️⃣ اختار الستايل
عشرة ستايلات جاهزة (هورموزي، ميستر بيست، بودكاست، سينمائي، جرافيك 3D وغيرهم). المعاينة في "معرض الستايلات" تحت والتفاصيل في `docs/STYLES.md`. غيّر الرقم من 1 لـ 10:

<div dir="ltr">

```bash
npx remotion still src/index.ts StyleFrame style.png --props='{"id":"3"}'
```

</div>

#### 6️⃣ الريندر والتسليم
عدد الفريمات = الثواني × الـ fps بتاع الكومبوزيشن (المونتاج 30fps). المثال هنا ديمو بدون صوت، وتقدر تضيف `--voiceover vo.mp3` وكمان `--mix mix.txt` للمؤثرات (كل سطر: `ملف|ثانية البداية|الصوت من 0 لـ 1`):

<div dir="ltr">

```bash
bash scripts/render-reel.sh Demo 250 out.mp4
# بصوتك:
bash scripts/render-reel.sh <اسم الكومبوزيشن> <عدد الفريمات> out.mp4 --voiceover vo.mp3
```

</div>

<p align="center"><img src="docs/img/install/step6-render.png" alt="render-reel.sh" width="820"></p>

#### 7️⃣ فحص الجودة
بيفحص الحجم (تحت 14MB للواتساب)، الفريمات السوداء، علو الصوت، وإيقاع القطع. لازم يطلع `QA gate: PASS`:

<div dir="ltr">

```bash
node scripts/qa-gate.mjs out.mp4 --fps 60 --max-mb 14
```

</div>

<p align="center"><img src="docs/img/install/step7-qa.png" alt="qa-gate" width="820"></p>

#### ✅ شكل النتيجة
على اليسار الصورة من الخطوة 3 وعلى اليمين فريم من `out.mp4` اللي طلع من الخطوة 6:

<p align="center"><img src="docs/img/install/step8-output.png" alt="النتيجة" width="820"></p>

### نصايح سريعة
- الريل لازم يوصل لفكرة كاملة، والكلام المهم يخلص قبل القطع.
- لو الحجم عدّى 14MB: `--max-mb` في `render-reel.sh`.
- المرجع الكامل بالتفصيل: **[RUNBOOK.md](RUNBOOK.md)**.

</div>

<div dir="ltr">

**English summary:** run `./INSTALL.sh`, smoke-test with the `Demo` composition, prepare your own voiceover, clips and caption text, optionally plan a beat-synced EDL (`npm run montage:plan`), then render with `template/scripts/render-reel.sh <Composition> <frames> out.mp4 --voiceover vo.mp3` and check with `node scripts/qa-gate.mjs out.mp4`. The studio edits, animates, captions and renders prepared media; it does not generate the voiceover. See [RUNBOOK.md](RUNBOOK.md) for every step.

</div>

---

<div dir="rtl">

## ✨ المميزات | Capabilities

</div>

<div align="center">

<img src="docs/img/card-blur.png" alt="Real motion blur" width="32%">
<img src="docs/img/card-arabic.png" alt="Arabic done right" width="32%">
<img src="docs/img/card-trans.png" alt="8 transitions" width="32%">
<img src="docs/img/card-styles.png" alt="6 visual styles" width="32%">
<img src="docs/img/card-sfx.png" alt="408 SFX and B-roll" width="32%">
<img src="docs/img/card-qa.png" alt="Delivery QA gate" width="32%">

</div>

<div dir="ltr">

| | الميزة / Feature | التفاصيل / Details |
|:-:|---|---|
| 🎥 | **Real motion blur** | `@remotion/motion-blur` (`CameraBlur`, `Smear`) with shutter presets. No more render-at-4x-fps oversampling. A documented 50fps × 4-subframe fallback stays in the runbook. |
| 🔤 | **Arabic done right** | Tajawal per-word RTL captions driven by Whisper word timings, with a real kashida (tatweel) engine that only stretches legal joining slots, plus a lint gate that blocks delivery on broken shaping (split joins, presentation forms, tatweel at word edges, ZWJ inside words). |
| 🎞️ | **8 curated transitions** | Ported from reel-studio's transitions-v4: page-turn (Arabic-book direction), ink-slab, lens-zoom, iris, dot-zoom, zoom-through, blinds, plus whip-pan with built-in speed-based blur and a light-scan sheen. |
| 🎨 | **6 named visual styles** | `cinematic`, `gold`, `minimal`, `pop`, `vhs`, `3d`. Each sets palette, caption treatment, default transition, grain/vignette and SFX flavor. Switch a whole reel with one constant. The `3d` style keeps pop energy with real depth: perspective, parallax layers, contact shadows, DOF blur, extruded text (see RUNBOOK section 3D and `Demo3D`). |
| 🧭 | **108-move catalog** | Energy/family/cue metadata and a planner discipline (3 core moves + accents per video), adapted from video-ad-editor. |
| 🔊 | **408-sound CC0 SFX pack** | With a searchable catalog. |
| 📹 | **B-roll fetcher** | `broll-fetch.mjs` searches and downloads free stock clips (Coverr keyless by default; Mixkit; Pexels/Pixabay with free API keys) and writes a license manifest per clip. |
| 📈 | **Audio-reactive graphics** | Band/energy/ducking/onset analysis hooks (`audioviz.ts`). |
| ✅ | **Delivery QA gate** | Container spec, full decode, black/freeze-frame detection, audio peak level, and the Arabic caption lint. The gate fails, the reel doesn't ship. |

</div>


---

<div dir="rtl">

## 🌌 ستايل جديد: كينتيك دارك | Kinetic dark

<div align="center">
<img src="docs/img/style-kinetic-dark.jpg" width="220" alt="kinetic-dark style">
</div>

خلفية كحلي شبه أسود بتوهج بنفسجي/وردي، عناوين تقيلة بتنزل كلمة كلمة، كابشن في كبسولة غامقة، وشخصية بتوهج. التفاصيل والاستخدام في [`docs/kinetic-dark.md`](docs/kinetic-dark.md).

---

## 🧑‍🎨 ستايل جديد: إلستريشن فيكتور | Vector avatar

شخصية فيكتور بخط رفيع وتظليل ناعم على خلفية زرقا متدرجة مع جريد خفيف، وعنوان أبيض كبير وأيقونة عايمة. البورتريه والنص طبقتين منفصلتين، وتقدر تحط صورتك بدل الشخصية البديلة. التفاصيل في [docs/vector-avatar.md](docs/vector-avatar.md).

<img src="docs/img/style-vector-avatar.jpg" alt="إلستريشن فيكتور" width="220">

</div>

---

<div dir="rtl">


## 🎓 ستايل جديد: شرح | Tutorial

<img src="docs/img/style-tutorial.jpg" width="220" alt="tutorial style"> <img src="docs/img/style-tutorial-paper.jpg" width="220" alt="tutorial paper style">

لوك الشرح: كانفس كحلي (أو كريمي) فيه كارت ميديا جوه نافذة براوزر، نوتة صوتية بشكل واتساب، عنوان عربي فيه كلمة مضيئة، وشريط تقدم ثانية بثانية تحت كل حاجة، وبيل الدومين في الآخر. اتبنى من تلات مراجع بعتها صهيب (ريلين + درس أفقي) واتحللوا فريم فريم. الكومبوزيشن `tutorial` هو الديمو، و`tutorial-ad` هو السلوت اللي بيتحط فيه إعلان حقيقي (مشاهد + كابشن + تعليق صوتي + كارت براند). التفاصيل: `docs/tutorial.md`.

## 🆕 التحديث الجديد | What's new: Montage toolkit, 3D B-roll, subject isolation, style pack

</div>

<div align="center">

<img src="docs/img/styles/style-1.jpg" alt="كابشن هورموزي" width="19%"> <img src="docs/img/styles/style-2.jpg" alt="ميستر بيست" width="19%"> <img src="docs/img/styles/style-3.jpg" alt="كاريوكي" width="19%"> <img src="docs/img/styles/style-4.jpg" alt="وثائقي" width="19%"> <img src="docs/img/styles/style-5.jpg" alt="كليب بودكاست" width="19%"> <img src="docs/img/styles/style-6.jpg" alt="تايبوجرافي متحرك" width="19%"> <img src="docs/img/styles/style-7.jpg" alt="شاشة منقسمة" width="19%"> <img src="docs/img/styles/style-8.jpg" alt="هوك + شريط تقدم" width="19%"> <img src="docs/img/styles/style-9.jpg" alt="جرافيك 3D" width="19%"> <img src="docs/img/styles/style-10.jpg" alt="تلوين سينمائي" width="19%"> 

</div>

| Feature | What it does | Where |
|---|---|---|
| **Montage toolkit** | beat detection, silence cut points, cut snapping, beat-synced EDL planner, pacing QA lint | `template/src/montage/` |
| **3D B-roll (Broll3D)** | CSS-3D headline/number/chip callouts in the top band, never over the face | `template/src/broll3d/` |
| **Punch captions (Hormozi style)** | 1-3 words, Cairo 900, thick outline, one accent word, word-level timing | `template/src/captions/PunchCaptions.tsx` |
| **Subject isolation / text behind subject** | person cutout PNG sequence + 3D text between room and person via the `behind` clip field | `scripts/subject_matte.py`, `Montage.tsx` |
| **Style pack** | 10 style looks (`StyleFrame` composition, id 1..10): Hormozi, MrBeast, karaoke, documentary, podcast clip, kinetic typography, split screen (on request), hook + progress bar, 3D callouts, cinematic grade | `template/src/styleboard/`, `docs/STYLES.md` |
| **Progress bar, varied punch-ins, SFX placement** | retention elements from the pro talking-head style guide | `Montage.tsx`, `docs/STYLES.md` |

Notes: the style images above are in-studio renders of each look on free stock stills from Coverr (free for commercial use, no attribution needed; not screenshots of real creators). External reference sources for each style are listed in `docs/STYLES.md`. Delivery is 30fps for the 3D-heavy montage composition.

---

<div dir="rtl">

## 🖼️ معاينة من الريندر | Real render previews

</div>

<div dir="ltr">

*Frames rendered straight from this repo's `Demo` and `Demo3D` compositions.*

</div>

<div align="center">

| Title card | Captions + kashida | 3D hook | 3D title |
|:-:|:-:|:-:|:-:|
| <img src="docs/img/shot-title.jpg" width="200" alt="Title card frame"> | <img src="docs/img/shot-captions.jpg" width="200" alt="Captions frame"> | <img src="docs/img/shot-3d-hook.jpg" width="200" alt="3D hook frame"> | <img src="docs/img/shot-3d-title.jpg" width="200" alt="3D title frame"> |

</div>

---

<div dir="rtl">

## 🎨 معرض الستايلات | Style gallery

</div>

<div align="center">

| `cinematic` | `gold` | `minimal` | `pop` | `vhs` | `3d` |
|:-:|:-:|:-:|:-:|:-:|:-:|
| <img src="docs/img/style-cinematic.jpg" width="130" alt="cinematic style"> | <img src="docs/img/style-gold.jpg" width="130" alt="gold style"> | <img src="docs/img/style-minimal.jpg" width="130" alt="minimal style"> | <img src="docs/img/style-pop.jpg" width="130" alt="pop style"> | <img src="docs/img/style-vhs.jpg" width="130" alt="vhs style"> | <img src="docs/img/style-3d.jpg" width="130" alt="3d style"> |
| dark teal, default | luxury gold | clean light | loud pop | gritty VHS | real depth |

</div>

<div dir="ltr">

Set it once in `template/src/styles.ts` (`ACTIVE_STYLE`) or per composition via `defaultProps: {styleName: 'gold'}`.

</div>

---

<div dir="rtl">

## 🚀 التثبيت السريع | Quickstart

</div>

<div dir="ltr">

**Requirements:** Node.js 22.18+ (24 LTS is fine; the QA gate runs TypeScript natively), Git, curl. On Windows use **Git Bash**
(`winget install OpenJS.NodeJS.LTS` and `winget install Git.Git`). `INSTALL.sh` checks them first and
tells you exactly what is missing. **ffmpeg/ffprobe are installed automatically** into `tools/ffmpeg/bin`
inside the repo if they are not already on your PATH (no admin rights, no PATH edits;
`render-reel.sh` and `qa-gate.mjs` use that local copy first). macOS: `brew install ffmpeg`.

</div>

<div dir="ltr">

```bash
./INSTALL.sh                      # one-command setup (node modules, fonts, SFX, vendor copy)
cd template
npx remotion still src/index.ts Demo preview.png --frame=45   # smoke test
bash scripts/render-reel.sh Demo 250 out.mp4        # silent demo; add --voiceover vo.mp3 / --mix mix.txt for audio
node scripts/qa-gate.mjs out.mp4
```

</div>

<div dir="ltr">

Delivery container is **60fps by default**; pass `--fps` to override.
Then read **[RUNBOOK.md](RUNBOOK.md)**, the full production manual (Egyptian Arabic + English):
shot list discipline, physics rules, caption gate, B-roll workflow, QA, compression.

</div>

---

<div dir="rtl">

## ❓ أسئلة شائعة | FAQ

</div>

<div dir="ltr">

<details>
<summary><b>إيه المطلوب عشان أشغّله؟ | What do I need installed?</b></summary>

<br>

Node.js 22.18+, Git and curl. `INSTALL.sh` checks all three and prints the exact fix for anything missing. ffmpeg and ffprobe are downloaded locally into `tools/ffmpeg/bin` if you don't have them (on macOS use `brew install ffmpeg`).

</details>

<details>
<summary><b>أغيّر الستايل إزاي؟ | How do I switch the style?</b></summary>

<br>

Change `ACTIVE_STYLE` in `template/src/styles.ts`, or set `defaultProps: {styleName: 'gold'}` on a single composition. Palette, captions, transition, grain and SFX flavor all follow.

</details>

<details>
<summary><b>الفيديو ما عدّاش بوابة الجودة؟ | The QA gate failed, what now?</b></summary>

<br>

That is by design. `node scripts/qa-gate.mjs out.mp4` reports which check failed (container spec, decode, black/freeze frames, audio peak or Arabic caption lint). Fix it and render again. The RUNBOOK covers each case.

</details>

<details>
<summary><b>اللقطات والمؤثرات مرخصة؟ | Are the B-roll clips and SFX licensed?</b></summary>

<br>

The SFX pack is CC0. `broll-fetch.mjs` writes a license manifest next to every downloaded clip so you can check terms before shipping.

</details>

<details>
<summary><b>الكابشن العربي بيتكسر؟ | Will Arabic captions break?</b></summary>

<br>

The kashida engine only stretches legal joining slots, and the lint gate blocks delivery on split joins, presentation forms, tatweel at word edges and ZWJ inside words.

</details>

</div>

---

<div dir="rtl">

## 📁 هيكل المشروع | Layout

</div>

<div dir="ltr">

```
INSTALL.sh            one-command setup, safe to re-run
RUNBOOK.md            production manual (AR + EN)
README.md             this file
LICENSE / ATTRIBUTION.md / LICENSES/
docs/                 README images (banner, buttons, cards, render previews)
vendor/               ported modules with their license headers (see ATTRIBUTION.md)
template/             the Remotion project (src/, scripts/, public/)
assets/sfx/           CC0 sound pack (cloned by INSTALL.sh)
```

</div>

---

<div align="center">

## 👤 عن المؤلف | About si7a

<img src="docs/author.jpg" alt="Siha Refaat - si7a" width="140">

**Siha Refaat (si7a)**, builder of Reel Studio.
بعمل أدوات بتحوّل كلمة واحدة لريل عربي سينمائي كامل.
*I make tools that turn a single word into a finished, cinematic Arabic reel.*

<a href="https://t.me/abdelmasehrefaat"><img src="docs/img/btn-telegram.png" alt="Telegram" height="44"></a> <a href="https://instagram.com/si7a_ref3t_"><img src="docs/img/btn-instagram.png" alt="Instagram" height="44"></a>

Telegram: [t.me/abdelmasehrefaat](https://t.me/abdelmasehrefaat) · Instagram: [@si7a_ref3t_](https://instagram.com/si7a_ref3t_)

لو عندك فكرة أو سؤال أو جربت الاستوديو، كلمني على أي حساب فيهم.

</div>

---

## Credits

Built on the shoulders of three open projects. See [ATTRIBUTION.md](ATTRIBUTION.md) for the full notices:
[mohamedabdou-ai/reel-studio](https://github.com/mohamedabdou-ai/reel-studio) (Apache-2.0; the ported transitions come from its transitions-v4),
[majedphotos/video-ad-editor](https://github.com/majedphotos/video-ad-editor) (MIT),
[Reodelbasalan/adbertiser-sfx](https://github.com/Reodelbasalan/adbertiser-sfx) (CC0),
plus the cinematic-motion craft references. Tajawal font (OFL). Remotion (remotion.dev).
Images in `docs/img/` are original to this repo and were rendered from it.
