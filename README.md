# رَفّ — سامبل متجر سنيكرز

موقع سامبل (عربي RTL، موبايل أولاً) على طراز الجاليري الأسود: منتج واحد على بلوك منوّر، سلايدر بين المنتجات، وسلة بتشتغل على المتصفح.

## الملفات

```
index.html      المعرض (10 منتجات)
product.html    صفحة المنتج + السلايدر
styles.css      كل التنسيق
data.js         بيانات المنتجات (الاسم، السعر، المقاس، الوصف، الصورة)
app.js          منطق المعرض والسلايدر والسلة
art.js          رسم SVG احتياطي لو صورة منتج مش موجودة
assets/photos/  صور المنتجات
assets/fonts/   خطوط الموقع
```

## الصور: صور ستوك

الصور كلها صور ستوك من Unsplash وPexels. الترخيصين بيسمحوا بالاستخدام التجاري بدون مقابل وبدون إلزام بذكر المصوّر:

- Unsplash License — https://unsplash.com/license
- Pexels License — https://www.pexels.com/license/

**الموقع ده سامبل: الصور ستوك، والعميل بيحط صور منتجاته هو مكانها.**

| # | المنتج | الملف | المصدر | الترخيص |
|---|--------|-------|--------|---------|
| 1 | هانجر ٠٣ | `assets/photos/p01.webp` | Unsplash — https://unsplash.com/photos/a-pair-of-white-shoes-ksrsdzqxCPg | Unsplash License |
| 2 | بلينث ٠٩ | `assets/photos/p02.webp` | Unsplash — https://unsplash.com/photos/grey-and-white-air-jordan-1s-v13tnV6D9lw | Unsplash License |
| 3 | تاير ٠٤ | `assets/photos/p03.webp` | Unsplash — https://unsplash.com/photos/pair-of-white-low-top-sneakers-BeClz11lyXY (المصوّر: mnzoutfits) | Unsplash License |
| 4 | عدّاء ٠١ | `assets/photos/p04.webp` | Pexels — https://www.pexels.com/photo/minimalist-black-sneaker-on-white-background-30128844/ | Pexels License |
| 5 | قوس ٠٧ | `assets/photos/p05.webp` | Unsplash — https://unsplash.com/photos/a-white-and-black-shoe-9qyGYNJN0nI | Unsplash License |
| 6 | زيتون ٠٢ | `assets/photos/p06.webp` | Unsplash — https://unsplash.com/photos/black-and-brown-lace-up-shoe-1hhp2m7Pt9s | Unsplash License |
| 7 | فولاذ ٠٦ | `assets/photos/p07.webp` | Unsplash — https://unsplash.com/photos/unpaired-gray-nike-running-shoe-LxVxPA1LOVM | Unsplash License |
| 8 | موج ٠٥ | `assets/photos/p08.webp` | Unsplash — https://unsplash.com/photos/pair-of-black-puma-suede-IJjfPInzmdk | Unsplash License |
| 9 | بَحر ٠٨ | `assets/photos/p09.webp` | Pexels — https://www.pexels.com/photo/pair-of-new-white-snickers-from-nike-12628400/ | Pexels License |
| 10 | ليل ١٠ | `assets/photos/p10.webp` | Unsplash — https://unsplash.com/photos/white-nike-low-top-sneaker-b9e8ffVw5XY | Unsplash License |

اسم المصوّر مكتوب على صفحة كل صورة في الجدول فوق.

### معالجة الصور

الصور الأصلية مش من استوديو واحد، فالمعالجة هي اللي بتوحّدها: كل صورة اتقصّت على الخلفية بتاعتها، والحذاء اتوسّط على نفس خط الأرضية بنفس الارتفاع في كل الكروت. الخلفية والظل والإضاءة جايين من الموقع نفسه (البلوك المنوّر والظل تحت الحذاء)، فالصف بيقرا كمجموعة واحدة رغم إن الصور مختلفة.

## التشغيل

افتح `index.html` في المتصفح، أو ارفع الملفات كلها زي ما هي على GitHub Pages — كل المسارات نسبية.

واتساب: 01203974941
