<div dir="rtl">

# ستايل «إلستريشن فيكتور» | Vector avatar

شخصية مرسومة بشكل فيكتور (خط خارجي رفيع، تظليل ناعم، إضاءة دافية من الشمال) فوق خلفية زرقا متدرجة من الكوبالت للملكي مع جريد خفيف جداً. العنوان كبير وأبيض فوق، وفوقه سطر صغير، وأيقونة تطبيق عايمة في النص.

<img src="img/style-vector-avatar.jpg" alt="معاينة ستايل إلستريشن فيكتور" width="260">

## الطبقات

الستايل مقسوم لتلات طبقات منفصلة، فتقدر تغيّر أي واحدة من غير ما تلمس الباقي:

| الطبقة | بتعمل إيه | الـ prop |
|---|---|---|
| 1. البورتريه | صورة رأسية 1080x1920 فيها الشخصية والخلفية (بدون أي نص جواها) | `portraitImg` |
| 2. النص | سطر صغير + عنوان أبيض كبير، بيترسموا من الكومبوزيشن نفسه | `top` و`head` و`text` |
| 3. الأيقونة | مربع أيقونة عايم (Ps / Pr / Ae ...) | `icon` (أو `null` لإخفائها) |

لو عايز البورتريه لوحده نضيف: `text: false` و`icon: null`.

## جرّب الديمو

الكومبوزيشن اسمها `vector-avatar`، وبتشتغل بشخصية بديلة (مش شخص حقيقي) موجودة في `template/public/avatar/placeholder.jpg`:

```bash
cd template
npx remotion still src/index.ts vector-avatar out.png --frame=60
```

غيّر الكلام والأيقونة من ملف props:

```bash
echo '{"top":"ومن غير اشتراكات","head":"ريلز في ١٠ دقايق","icon":{"label":"Pr","bg":"#00005B","fg":"#9999FF"}}' > props.json
npx remotion still src/index.ts vector-avatar out.png --props=props.json --frame=60
```

## إزاي تحط صورتك إنت

1. اعمل بورتريه بنفس الستايل (رأسي 1080x1920، الشخص تحت في الكادر وفوقه مساحة فاضية للعنوان، خلفية زرقا + جريد، **من غير أي نص**).
2. حطه في `template/public/avatar/` (مثلاً `me.jpg`).
3. ابعت مساره في الـ props:

```bash
echo '{"portraitImg":"avatar/me.jpg"}' > props.json
npx remotion still src/index.ts vector-avatar out.png --props=props.json --frame=60
```

نصيحة: لو الصورة فيها وشك، خليها في `.gitignore` قبل ما ترفع الريبو، عشان متترفعش بالغلط.

</div>
