/* بيانات المنتجات — كل حاجة بتتعدل من هنا: الاسم، السعر، الألوان، المقاسات */
window.PRODUCTS = [
  {
    id: 'hangar-03', code: 'HGR — 03', name: 'هانجر ٠٣', model: 'runner',
    price: 2450, color: 'أزرق ملكي', swatch: '#1e4fd8', photo: 'assets/photos/p01.webp',
    palette: { base: '#1e4fd8', panel: '#12318f', sole: '#d8e6f7', accent: '#0b1f5c', lace: '#eef4ff' },
    desc: 'نعل هوائي تخين وجلد مدعّم من الجنب. أتقل حاجة في المعرض وأكتر واحدة بتتلبس كل يوم.',
    specs: [['الخامة', 'جلد صناعي + شبك'], ['النعل', 'إيفا + وحدات هوائية'], ['المقاسات', '40 — 45'], ['الوزن', '330 جم']]
  },
  {
    id: 'plinth-09', code: 'PLN — 09', name: 'بلينث ٠٩', model: 'court',
    price: 2190, color: 'عاجي / برتقالي', swatch: '#ff5a1f', photo: 'assets/photos/p02.webp',
    palette: { base: '#e9e6df', panel: '#cfcbc1', sole: '#f5f3ec', accent: '#ff5a1f', lace: '#efece4' },
    desc: 'سنيكر منخفض بخط نضيف وكعب برتقالي. أهدى لوك في المجموعة.',
    specs: [['الخامة', 'جلد طبيعي'], ['النعل', 'مطاط مضغوط'], ['المقاسات', '40 — 45'], ['الوزن', '290 جم']]
  },
  {
    id: 'tier-04', code: 'TIR — 04', name: 'تاير ٠٤', model: 'court',
    price: 2750, color: 'أبيض / فضي', swatch: '#dcdcdc', photo: 'assets/photos/p03.webp',
    palette: { base: '#e9b6c9', panel: '#d79ab0', sole: '#f6e2e8', accent: '#b06a86', lace: '#f9eef3' },
    cfg: { sole: 0.28, soleToe: 0.18 },
    desc: 'نعل أعلى شوية وقصة واسعة. لونه بيفتح مع الوقت مش بيغمق.',
    specs: [['الخامة', 'شمواه صناعي'], ['النعل', 'إيفا مرن'], ['المقاسات', '40 — 45'], ['الوزن', '310 جم']]
  },
  {
    id: 'runner-01', code: 'RUN — 01', name: 'عدّاء ٠١', model: 'high',
    price: 2650, color: 'أسود', swatch: '#17181a', photo: 'assets/photos/p04.webp',
    palette: { base: '#17181a', panel: '#2a2c30', sole: '#3a3d42', accent: '#c8ff00', lace: '#2a2c30' },
    desc: 'أسود مطفي بقماش تقيل. بيتلبس مع أي حاجة ومش بيبان فيه التراب.',
    specs: [['الخامة', 'شبك تقيل'], ['النعل', 'إيفا + مطاط'], ['المقاسات', '40 — 45'], ['الوزن', '320 جم']]
  },
  {
    id: 'arc-07', code: 'ARC — 07', name: 'قوس ٠٧', model: 'court',
    price: 2390, color: 'أبيض / أزرق', swatch: '#e6eefc', photo: 'assets/photos/p05.webp',
    palette: { base: '#d9c9b0', panel: '#c2b096', sole: '#efe6d6', accent: '#8a7355', lace: '#efe6d6' },
    desc: 'أبيض بنعل أزرق فاتح. أسهل لون في التنسيق مع البنطلونات الفاتحة.',
    specs: [['الخامة', 'كانفاس'], ['النعل', 'مطاط'], ['المقاسات', '40 — 45'], ['الوزن', '280 جم']]
  },
  {
    id: 'olive-02', code: 'OLV — 02', name: 'زيتون ٠٢', model: 'runner',
    price: 2490, color: 'زيتوني / رمادي', swatch: '#4a5a3a', photo: 'assets/photos/p06.webp',
    palette: { base: '#4a5a3a', panel: '#37452a', sole: '#e7e2d2', accent: '#c9d36b', lace: '#e7e2d2' },
    desc: 'أخضر زيتوني على نعل فاتح. اللون اللي بيخلص الأول كل مرة.',
    specs: [['الخامة', 'جلد صناعي'], ['النعل', 'إيفا'], ['المقاسات', '40 — 45'], ['الوزن', '300 جم']]
  },
  {
    id: 'steel-06', code: 'STL — 06', name: 'فولاذ ٠٦', model: 'runner',
    price: 2590, color: 'رمادي / فضي', swatch: '#9aa0a6', photo: 'assets/photos/p07.webp',
    palette: { base: '#9aa0a6', panel: '#7d848b', sole: '#dfe3e7', accent: '#ff3b30', lace: '#eef1f4' },
    desc: 'رمادي فولاذي بتفصيلة فاتحة. النعل أفتح من الجسم فبيبان أخف.',
    specs: [['الخامة', 'شبك + جلد'], ['النعل', 'إيفا + وحدات هوائية'], ['المقاسات', '40 — 45'], ['الوزن', '325 جم']]
  },
  {
    id: 'maroon-05', code: 'WAV — 05', name: 'موج ٠٥', model: 'court',
    price: 2690, color: 'كحلي / أبيض', swatch: '#1c2438', photo: 'assets/photos/p08.webp',
    palette: { base: '#6d1f2e', panel: '#4e1521', sole: '#e8d9c0', accent: '#d4a34a', lace: '#e8d9c0' },
    desc: 'كحلي غامق بخط أبيض على الجنب. بيتلبس في المناسبات زي ما بيتلبس عادي.',
    specs: [['الخامة', 'جلد طبيعي'], ['النعل', 'مطاط'], ['المقاسات', '40 — 45'], ['الوزن', '295 جم']]
  },
  {
    id: 'sand-08', code: 'SEA — 08', name: 'بَحر ٠٨', model: 'runner',
    price: 2290, color: 'أزرق / رمادي', swatch: '#5a6b7a', photo: 'assets/photos/p09.webp',
    palette: { base: '#c9a882', panel: '#a98a68', sole: '#efe4d4', accent: '#5a4632', lace: '#efe4d4' },
    desc: 'أرخص واحد في المعرض وأخفهم. أزرق باهت على نعل أبيض.',
    specs: [['الخامة', 'كانفاس'], ['النعل', 'إيفا'], ['المقاسات', '40 — 45'], ['الوزن', '270 جم']]
  },
  {
    id: 'night-10', code: 'NGT — 10', name: 'ليل ١٠', model: 'court',
    price: 2850, color: 'أبيض / رمادي', swatch: '#e4e4e4', photo: 'assets/photos/p10.webp',
    palette: { base: '#1c2438', panel: '#131a29', sole: '#cfd6e2', accent: '#4a6bff', lace: '#cfd6e2' },
    desc: 'أبيض على نعل رمادي. أهدى لون في المجموعة وأغلاهم خامة.',
    specs: [['الخامة', 'جلد طبيعي'], ['النعل', 'مطاط مضغوط'], ['المقاسات', '40 — 45'], ['الوزن', '300 جم']]
  }
];

window.SHOP = {
  brand: 'رَفّ',
  brandLatin: 'RAF',
  whatsapp: '201203974941',
  sizes: ['40', '41', '42', '43', '44', '45'],
  currency: 'ج.م'
};
