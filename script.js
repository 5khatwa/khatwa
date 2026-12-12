/* ==========================================================================
   Khatwa — script.js  (plain ES5, no libraries)
   1. CONFIG          – your contact details and links
   2. DATA            – packages, add-ons, palettes, texts (Arabic + English)
   3. STAGE           – the cinematic package selector (click, hold, Reset)
   4. SECTIONS        – renders packages, steps, samples, FAQ
   5. ORDER FORM      – summary, validation, email alert on every order
   ========================================================================== */
(function () {
'use strict';

/* ---------- 1. CONFIG ---------- */
var CONFIG = {
  email: '5khatwaaa@gmail.com',
  instapay: '01117736111',
  // Orders are sent with Web3Forms. The access key is the hidden "access_key" input in index.html.
  endpoint: 'https://api.web3forms.com/submit',
  // Attaching the transfer screenshot to the email needs a Web3Forms Pro plan.
  // Keep false on the free plan (the customer types the Instapay sender instead). Set true after upgrading.
  attachScreenshot: false,
  social: { instagram: '', facebook: '', tiktok: '', whatsapp: '' }   // paste full https:// links to show them
};

/* ---------- helpers ---------- */
function $(id) { return document.getElementById(id); }
function qs(s, r) { return (r || document).querySelector(s); }
function qsa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function fmt(n) { return Number(n).toLocaleString('en-US'); }
var lang = 'ar';
try { var saved = localStorage.getItem('khatwa-lang'); if (saved === 'en' || saved === 'ar') { lang = saved; } } catch (e) {}
function L(ar, en) { return lang === 'ar' ? ar : en; }
function T(tag, ar, en, cls) {
  var e = document.createElement(tag);
  e.textContent = ar; e.setAttribute('data-ar', ar); e.setAttribute('data-en', en);
  if (cls) { e.className = cls; }
  return e;
}
var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 2. DATA ---------- */
var PACKAGES = [
  { id: 'start', price: 2000, name: ['ابدأ', 'Start'], target: 2,
    forWho: ['لمن يجرّب فكرته ويريد حضوراً أونلاين أنيقاً.', 'For people testing an idea who want a polished online presence.'],
    features: [
      ['حتى 5 صفحات: الرئيسية، من نحن، الخدمات أو المنتجات، الأعمال، تواصل', 'Up to 5 pages: home, about, services or products, work, contact'],
      ['اختر ألوان موقعك من 6 باليتات جاهزة أو بلون براندك', 'Pick your colors from 6 ready palettes or use your brand color'],
      ['نسخة عربية وإنجليزية مع زر تبديل اللغة', 'Arabic and English versions with a language switch'],
      ['متوافق مع الموبايل والتابلت', 'Works on phones and tablets'],
      ['زر واتساب وروابط السوشيال ميديا', 'WhatsApp button and social media links'],
      ['فورم تواصل تصلك رسائله على إيميلك', 'Contact form that delivers to your email'],
      ['دومين واستضافة لأول سنة', 'Domain and hosting for the first year'],
      ['إعداد SEO أساسي ليظهر موقعك في جوجل', 'Basic SEO so your site can show up on Google'],
      ['جولة تعديلات واحدة بعد التسليم', 'One revision round after delivery']
    ] },
  { id: 'grow', price: 4000, name: ['انطلق', 'Grow'], target: 4,
    flag: ['الأنسب للمتاجر', 'Best for stores'],
    forWho: ['لمن جاهز لبيع منتجاته أونلاين وتلقي الطلبات.', 'For people ready to sell online and take orders.'],
    plus: ['كل ما في ابدأ، وبالإضافة:', 'Everything in Start, plus:'],
    features: [
      ['متجر إلكتروني كامل: منتجات، مقاسات، ألوان، وسلة', 'A complete online store: products, sizes, colors and a cart'],
      ['حتى 30 منتجاً نرفعها لك', 'Up to 30 products uploaded by us'],
      ['دفع إنستا باي وفودافون كاش والبطاقات', 'Instapay, Vodafone Cash and card payments'],
      ['ربط شركات الشحن', 'Shipping company integration'],
      ['لوحة تحكم لإدارة الطلبات والمخزون', 'Dashboard to manage orders and stock'],
      ['إيميل بيزنس باسم البراند', 'Business email on your brand domain'],
      ['SEO لصفحات المنتجات', 'SEO for product pages'],
      ['جولتا تعديلات بدلاً من واحدة', 'Two revision rounds instead of one']
    ] },
  { id: 'pro', price: 8000, name: ['كبّر', 'Scale'], target: 5,
    forWho: ['للبراند الذي يريد التوسع بهوية كاملة وتطبيق خاص به.', 'For brands ready to expand with a full identity and their own app.'],
    plus: ['كل ما في انطلق، وبالإضافة:', 'Everything in Grow, plus:'],
    features: [
      ['تطبيق موبايل أو PWA باسم البراند', 'A mobile app or PWA under your brand'],
      ['هوية بصرية كاملة: لوجو وألوان وخطوط', 'A full visual identity: logo, colors and fonts'],
      ['ربط بكسل فيسبوك وإنستجرام وتتبع الإعلانات', 'Facebook and Instagram pixel with ad tracking'],
      ['تقارير وتحليلات للمبيعات', 'Sales reports and analytics'],
      ['كوبونات ونظام ولاء للعملاء', 'Coupons and a customer loyalty system'],
      ['دعم فني لمدة 3 شهور', '3 months of technical support'],
      ['3 جولات تعديلات', 'Three revision rounds']
    ] }
];
var ADDONS = [
  { id: 'content', price: 500, name: ['كتابة محتوى الموقع', 'Website copywriting'] },
  { id: 'photos', price: 1500, name: ['تصوير منتجات احترافي (حتى 10 منتجات)', 'Professional product photos (up to 10)'] },
  { id: 'lang', price: 800, name: ['لغة إضافية', 'An extra language'] },
  { id: 'social', price: 1500, name: ['إدارة السوشيال ميديا (شهرياً)', 'Social media management (monthly)'] },
  { id: 'logo', price: 1000, name: ['تصميم لوجو', 'Logo design'] },
  { id: 'maintenance', price: 1500, name: ['صيانة شهرية', 'Monthly maintenance'] }
];
var PALETTES = [
  { id: 'Teal', name: ['تيل', 'Teal'], c: ['#0F766E', '#14B8A6', '#F59E0B'] },
  { id: 'Indigo', name: ['نيلي', 'Indigo'], c: ['#312E81', '#6366F1', '#F472B6'] },
  { id: 'Rose', name: ['وردي', 'Rose'], c: ['#9F1239', '#FB7185', '#FDE68A'] },
  { id: 'Orange', name: ['برتقالي', 'Orange'], c: ['#9A3412', '#FB923C', '#FEF3C7'] },
  { id: 'Olive', name: ['زيتوني', 'Olive'], c: ['#3F6212', '#84CC16', '#E7E5E4'] },
  { id: 'Black and gold', name: ['أسود وذهبي', 'Black and gold'], c: ['#0B0B0F', '#27272A', '#D4A017'] }
];
var STEPS = [
  [['اختر باقتك', 'Pick a package'], ['قارن الباقات واختر ما يناسب مرحلة مشروعك.', 'Compare the packages and pick the one that fits your stage.']],
  [['اكتب بيانات مشروعك وادفع', 'Describe your project and pay'], ['املأ نموذج الطلب، حوّل المبلغ عبر إنستا باي، وسجّل بيانات التحويل.', 'Fill in the order form, transfer through Instapay and enter the transfer details.']],
  [['نبني موقعك', 'We build your site'], ['يبدأ الفريق التنفيذ ونتواصل معك لأي تفصيل.', 'The team starts building and contacts you for any detail.']],
  [['تستلم موقعك', 'You get your site'], ['تراجع الموقع، نعدل ما تحتاجه، ثم يُسلَّم لك وتدفع الباقي إن اخترت الدفع على دفعتين.', 'You review it, we adjust what you need, then it is handed over and you pay the rest if you chose two payments.']]
];
var WORK = [
  { k: 'shop', c: ['#FFF7ED', '#9A3412', '#FB923C'], t: ['براند ملابس', 'Clothing brand'], d: ['متجر بمقاسات وألوان وسلة وشحن.', 'Store with sizes, colors, cart and shipping.'] },
  { k: 'menu', c: ['#F7F7F2', '#3F6212', '#84CC16'], t: ['مطعم أو كافيه', 'Restaurant or café'], d: ['منيو أونلاين وطلب ديليفري وحجز طاولات.', 'Online menu, delivery orders and table booking.'] },
  { k: 'book', c: ['#F0F9FF', '#0C4A6E', '#0EA5E9'], t: ['عيادة أو مكتب', 'Clinic or office'], d: ['حجز مواعيد ومعرض أعمال وتواصل سريع.', 'Appointment booking, portfolio and quick contact.'] },
  { k: 'course', c: ['#F5F3FF', '#312E81', '#6366F1'], t: ['كورسات وتعليم', 'Courses'], d: ['عرض الكورسات والاشتراكات والدفع.', 'Course catalog, subscriptions and payment.'] }
];
var FAQ = [
  [['كيف أدفع؟', 'How do I pay?'], ['الدفع عبر إنستا باي إلى الرقم المعروض في نموذج الطلب. يمكنك دفع المبلغ كاملاً، أو 50% الآن و50% عند تسليم الموقع.', 'Payment is through Instapay to the number shown in the order form. You can pay in full, or 50% now and 50% when the site is delivered.']],
  [['ماذا يحدث بعد أن أرسل الطلب؟', 'What happens after I send my order?'], ['يصلنا طلبك على الإيميل مع بيانات التحويل، ونراجع التحويل ثم نتواصل معك لتأكيد الطلب وبدء التنفيذ.', 'Your order reaches our email with the transfer details. We verify the transfer and contact you to confirm and start work.']],
  [['هل أستطيع تغيير الألوان لاحقاً؟', 'Can I change the colors later?'], ['نعم، يمكنك طلب تغيير الألوان ضمن جولات التعديلات المضمنة في باقتك.', 'Yes, a color change can use one of the revision rounds included in your package.']],
  [['من يملك الدومين والموقع؟', 'Who owns the domain and the site?'], ['الدومين والموقع باسمك أنت. نحن نبنيه ونسلّمه لك.', 'The domain and the site are yours. We build it and hand it over.']],
  [['هل أستطيع الانتقال إلى باقة أكبر لاحقاً؟', 'Can I move to a bigger package later?'], ['نعم، تواصل معنا ونحسب لك الفرق بين الباقتين.', 'Yes, contact us and we will work out the difference between the two packages.']],
  [['ماذا أحتاج أن أجهز قبل الطلب؟', 'What should I prepare before ordering?'], ['اسم البراند، ولوجو إن كان لديك، وأي صور أو نصوص تريدها. وإن لم تكن جاهزة يمكنك إضافة كتابة المحتوى أو التصوير من الإضافات.', 'Your brand name, a logo if you have one, and any photos or text you want. If you do not have them yet, add copywriting or photography from the add-ons.']]
];
var HERO_TITLE = [['ابدأ', 'مشروعك', 'أونلاين'], ['Launch', 'your', 'brand']];

var state = { pkg: 'start', addons: {}, pay: 'half', palette: 'Teal', custom: null, file: null };

/* ==========================================================================
   3. STAGE
   ========================================================================== */
var stage = $('stage'), ctl = $('ctl'), live = $('live');
var buttons = qsa('.cells button.cell', ctl);
var DURATION = reduceMotion ? 160 : 2080;
var token = 0, locked = false, scene = 'base', rafId = 0, progress = 0, titleTimer = 0, labelTimer = 0;
var stairPts = [[50, 396], [180, 340], [340, 276], [500, 212], [660, 148], [820, 84]];   // ground + top of each step
var orb = $('orb'), stepEls = qsa('#steps .step');

function pkgById(id) { for (var i = 0; i < PACKAGES.length; i++) { if (PACKAGES[i].id === id) { return PACKAGES[i]; } } return PACKAGES[0]; }
function announce(msg) { live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30); }

/* orb position + lit steps for a progress value u (0..5) */
function setProgress(u) {
  progress = u;
  var i = Math.min(4, Math.floor(u)), f = u - i;
  var a = stairPts[i], b = stairPts[i + 1];
  var x = a[0] + (b[0] - a[0]) * f;
  var y = a[1] + (b[1] - a[1]) * f - Math.sin(f * Math.PI) * 22;
  orb.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
  for (var j = 0; j < stepEls.length; j++) {
    if (u >= j + 1 - 0.001) { stepEls[j].classList.add('lit'); } else { stepEls[j].classList.remove('lit'); }
  }
  stage.style.setProperty('--lit', (u / 5).toFixed(3));
}
function ease(p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
function runProgress(from, to, ms, tok, done) {
  var t0 = null;
  function step(ts) {
    if (tok !== token) { return; }
    if (t0 === null) { t0 = ts; }
    var p = Math.min(1, (ts - t0) / ms);
    setProgress(from + (to - from) * ease(p));
    if (p < 1) { rafId = requestAnimationFrame(step); } else { done(); }
  }
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(step);
}

function lblOf(btn) { return qs('.lbl', btn); }
function paintLabel(btn) {
  var l = lblOf(btn), p = pkgById(btn.getAttribute('data-branch'));
  var isReset = btn.classList.contains('is-reset');
  l.textContent = isReset ? L('إعادة', 'Reset') : L(p.name[0], p.name[1]);
}
function paintAllLabels() { buttons.forEach(paintLabel); }

function setOthersInert(chosen, inert) {
  buttons.forEach(function (b) {
    if (b === chosen) { return; }
    b.disabled = inert;
    if (inert) { b.setAttribute('aria-hidden', 'true'); b.setAttribute('tabindex', '-1'); }
    else { b.removeAttribute('aria-hidden'); b.removeAttribute('tabindex'); }
  });
}

function goForward(btn) {
  if (locked || scene !== 'base') { return; }
  locked = true;                                    // lock synchronously
  var tok = ++token;
  var branch = btn.getAttribute('data-branch'), pkg = pkgById(branch);
  var hadFocus = document.activeElement === btn;
  buttons.forEach(function (b) { b.disabled = true; });
  ctl.removeAttribute('data-hover');
  stage.classList.add('busy');

  // measure where the chosen label has to travel (capsule target centre)
  var cr = ctl.getBoundingClientRect(), br = btn.getBoundingClientRect();
  var mobile = window.matchMedia('(max-width:700px)').matches;
  var tx = cr.left + cr.width / 2;
  var ty = mobile ? cr.top + window.innerHeight * 0.04 : cr.top + 35;
  btn.style.setProperty('--tx', (tx - (br.left + br.width / 2)).toFixed(1) + 'px');
  btn.style.setProperty('--ty', (ty - (br.top + br.height / 2)).toFixed(1) + 'px');
  btn.classList.add('chosen');
  ctl.classList.add('collapsed');                   // collapse + rear-material fade in the same recalc

  clearTimeout(titleTimer);
  titleTimer = setTimeout(function () { if (tok === token) { stage.classList.add('title-hidden'); } }, Math.min(DURATION * 0.12, 900));
  announce(L('جاري عرض باقة ' + pkg.name[0], 'Showing the ' + pkg.name[1] + ' package'));

  runProgress(0, pkg.target, DURATION, tok, function () {
    if (tok !== token) { return; }
    scene = branch;
    btn.classList.add('is-reset');
    var l = lblOf(btn); l.classList.remove('out'); l.classList.add('reveal');
    paintLabel(btn);
    btn.disabled = false;
    setOthersInert(btn, true);
    stage.classList.remove('busy'); stage.classList.add('selected');
    $('pkName').textContent = L('باقة ' + pkg.name[0], pkg.name[1] + ' package');
    $('pkPrice').textContent = fmt(pkg.price) + L(' جنيه', ' EGP');
    selectPkg(branch, true);
    locked = false;
    announce(L('تم اختيار باقة ' + pkg.name[0] + '. اضغط إعادة للرجوع.', pkg.name[1] + ' package selected. Press Reset to go back.'));
    if (hadFocus) { btn.focus({ preventScroll: true }); }
  });
}

function goReset() {
  if (locked || scene === 'base') { return; }
  locked = true;
  var tok = ++token;
  var branch = scene, pkg = pkgById(branch);
  var btn = qs('.cell.chosen', ctl);
  var hadFocus = document.activeElement === btn;
  btn.disabled = true;
  stage.classList.remove('selected'); stage.classList.add('busy');
  var l = lblOf(btn); l.classList.remove('reveal'); l.classList.add('out');   // Reset fades out
  ctl.classList.remove('collapsed');                // bar expands while the reverse plays
  clearTimeout(labelTimer);
  labelTimer = setTimeout(function () {
    if (tok !== token) { return; }
    btn.classList.remove('is-reset'); paintLabel(btn);
    l.classList.remove('out'); l.classList.add('reveal');
  }, 340);
  announce(L('جاري الرجوع', 'Going back'));

  runProgress(pkg.target, 0, DURATION, tok, function () {
    if (tok !== token) { return; }
    btn.classList.remove('chosen'); btn.style.removeProperty('--tx'); btn.style.removeProperty('--ty');
    l.classList.remove('reveal');
    buttons.forEach(function (b) { b.disabled = false; b.removeAttribute('aria-hidden'); b.removeAttribute('tabindex'); });
    scene = 'base';
    stage.classList.remove('busy', 'title-hidden');
    locked = false;
    announce(L('عدنا إلى البداية. اختر باقة.', 'Back at the start. Choose a package.'));
    if (hadFocus) { btn.focus({ preventScroll: true }); }
  });
}

buttons.forEach(function (b, i) {
  b.addEventListener('click', function () { if (b.classList.contains('is-reset')) { goReset(); } else { goForward(b); } });
  b.addEventListener('mouseenter', function () { hover(i + 1); });
  b.addEventListener('focus', function () { hover(i + 1); });
  b.addEventListener('blur', function () { setTimeout(unhover, 0); });
});
function hover(idx) { if (!locked && scene === 'base') { ctl.setAttribute('data-hover', String(idx)); } }
function unhover() {
  var a = document.activeElement;
  if (a && a.classList && a.classList.contains('cell') && a.closest && a.closest('#ctl') && scene === 'base' && a.matches(':focus-visible')) { return; }
  ctl.removeAttribute('data-hover');
}
ctl.addEventListener('mouseleave', unhover);
ctl.addEventListener('pointermove', function (e) {
  var r = ctl.getBoundingClientRect();
  ctl.style.setProperty('--glass-x', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
  ctl.style.setProperty('--glass-y', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
});

/* hero title: one span per word */
function paintTitle() {
  var h = $('heroTitle'); h.textContent = '';
  HERO_TITLE[lang === 'ar' ? 0 : 1].forEach(function (w) { var s = document.createElement('span'); s.textContent = w; h.appendChild(s); });
}
setProgress(0);

/* ==========================================================================
   4. SECTIONS
   ========================================================================== */
(function renderSteps() {
  var ol = $('stepsGrid');
  STEPS.forEach(function (s, i) {
    var li = document.createElement('li');
    var n = document.createElement('span'); n.className = 'n'; n.textContent = String(i + 1);
    li.appendChild(n); li.appendChild(T('h3', s[0][0], s[0][1])); li.appendChild(T('p', s[1][0], s[1][1]));
    ol.appendChild(li);
  });
})();

(function renderPackages() {
  var grid = $('pkGrid');
  PACKAGES.forEach(function (p) {
    var a = document.createElement('article'); a.className = 'pk pk-' + p.id; a.setAttribute('data-pk', p.id);
    if (p.flag) { a.appendChild(T('span', p.flag[0], p.flag[1], 'flag')); }
    a.appendChild(T('h3', p.name[0], p.name[1]));
    a.appendChild(T('p', p.forWho[0], p.forWho[1], 'for'));
    var pr = document.createElement('div'); pr.className = 'price';
    var b = document.createElement('b'); b.textContent = fmt(p.price); pr.appendChild(b);
    pr.appendChild(T('span', 'جنيه', 'EGP')); a.appendChild(pr);
    if (p.plus) { a.appendChild(T('p', p.plus[0], p.plus[1], 'plus')); }
    var ul = document.createElement('ul');
    p.features.forEach(function (f) { var li = document.createElement('li'); li.appendChild(T('span', f[0], f[1])); ul.appendChild(li); });
    a.appendChild(ul);
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn' + (p.id === 'grow' ? '' : ' ghost');
    btn.appendChild(T('span', 'اطلب باقة ' + p.name[0], 'Order ' + p.name[1]));
    btn.addEventListener('click', function () { selectPkg(p.id, false); $('order').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); });
    a.appendChild(btn);
    grid.appendChild(a);
  });
  var ul2 = $('addonList');
  ADDONS.forEach(function (ad) {
    var li = document.createElement('li');
    li.appendChild(T('span', ad.name[0], ad.name[1]));
    var b = document.createElement('b'); b.appendChild(document.createTextNode(fmt(ad.price) + ' ')); b.appendChild(T('span', 'جنيه', 'EGP')); li.appendChild(b);
    ul2.appendChild(li);
  });
})();

(function renderWork() {
  var g = $('workGrid');
  WORK.forEach(function (w) {
    var d = document.createElement('div'); d.className = 'work';
    var sc = document.createElement('div'); sc.className = 'screen';
    sc.style.setProperty('--c-bg', w.c[0]); sc.style.setProperty('--c-ink', w.c[1]); sc.style.setProperty('--c-acc', w.c[2]);
    var inner = '<div class="bar"><i></i><i></i><i></i></div><div class="body">';
    if (w.k === 'shop') { inner += '<div class="hero-b"></div><div class="row"><i></i><i></i><i></i></div><div class="line"></div><div class="line s"></div>'; }
    if (w.k === 'menu') { inner += '<div class="hero-b"></div><div class="line"></div><div class="line s"></div><div class="line"></div><div class="pill"></div>'; }
    if (w.k === 'book') { inner += '<div class="line s"></div><div class="cal"><i></i><i class="on"></i><i></i><i></i><i></i><i></i><i></i><i class="on"></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="on"></i></div><div class="pill"></div>'; }
    if (w.k === 'course') { inner += '<div class="hero-b"></div><div class="row"><i></i><i></i><i></i></div><div class="line s"></div><div class="pill"></div>'; }
    inner += '</div>';
    sc.innerHTML = inner;
    d.appendChild(sc); d.appendChild(T('h3', w.t[0], w.t[1])); d.appendChild(T('p', w.d[0], w.d[1]));
    g.appendChild(d);
  });
})();



(function renderFaq() {
  var box = $('faqList');
  FAQ.forEach(function (f) {
    var d = document.createElement('details');
    var s = document.createElement('summary'); s.appendChild(T('span', f[0][0], f[0][1]));
    d.appendChild(s); d.appendChild(T('p', f[1][0], f[1][1]));
    box.appendChild(d);
  });
})();

(function renderSocial() {
  var row = $('socialRow');
  var names = { instagram: ['إنستجرام', 'Instagram'], facebook: ['فيسبوك', 'Facebook'], tiktok: ['تيك توك', 'TikTok'], whatsapp: ['واتساب', 'WhatsApp'] };
  Object.keys(names).forEach(function (k) {
    var url = CONFIG.social[k];
    var ok = typeof url === 'string' && /^https:\/\//.test(url);
    var el = document.createElement(ok ? 'a' : 'span');
    el.className = 'chip';
    if (ok) { el.href = url; el.target = '_blank'; el.rel = 'noopener'; }
    el.textContent = names[k][0]; el.setAttribute('data-ar', names[k][0]); el.setAttribute('data-en', names[k][1]);
    row.appendChild(el);
  });
})();

/* ==========================================================================
   5. ORDER FORM
   ========================================================================== */
function selectPkg(id, fromStage) {
  state.pkg = id;
  var r = qs('input[name="pkg_choice"][value="' + id + '"]'); if (r) { r.checked = true; }
  qsa('.pk').forEach(function (c) { c.classList.toggle('picked', c.getAttribute('data-pk') === id); });
  refresh();
}

(function buildForm() {
  var po = $('pkOpts');
  PACKAGES.forEach(function (p) {
    var l = document.createElement('label'); l.className = 'opt';
    var i = document.createElement('input'); i.type = 'radio'; i.name = 'pkg_choice'; i.value = p.id; i.checked = p.id === state.pkg;
    i.addEventListener('change', function () { selectPkg(p.id, false); });
    var bx = document.createElement('span'); bx.className = 'box';
    bx.appendChild(T('b', p.name[0], p.name[1]));
    var pp = document.createElement('span'); pp.className = 'p'; pp.appendChild(document.createTextNode(fmt(p.price) + ' ')); pp.appendChild(T('span', 'جنيه', 'EGP')); bx.appendChild(pp);
    l.appendChild(i); l.appendChild(bx); po.appendChild(l);
  });
  var ac = $('addonChecks');
  ADDONS.forEach(function (ad) {
    var l = document.createElement('label'); l.className = 'chk';
    var i = document.createElement('input'); i.type = 'checkbox'; i.value = ad.id;
    i.addEventListener('change', function () { state.addons[ad.id] = i.checked; refresh(); });
    var t = T('span', ad.name[0], ad.name[1], 't');
    var p = document.createElement('span'); p.className = 'p'; p.appendChild(document.createTextNode('+' + fmt(ad.price) + ' ')); p.appendChild(T('span', 'جنيه', 'EGP'));
    l.appendChild(i); l.appendChild(t); l.appendChild(p); ac.appendChild(l);
  });
  var pal = $('palettes');
  PALETTES.forEach(function (p) {
    var w = document.createElement('label'); w.className = 'pal';
    var i = document.createElement('input'); i.type = 'radio'; i.name = 'palette_choice'; i.value = p.id; i.checked = p.id === state.palette;
    i.addEventListener('change', function () { state.palette = p.id; state.custom = null; });
    var sw = document.createElement('span'); sw.className = 'sw';
    p.c.forEach(function (c) { var x = document.createElement('i'); x.style.background = c; sw.appendChild(x); });
    w.appendChild(i); w.appendChild(sw); w.appendChild(T('span', p.name[0], p.name[1], 'nm')); pal.appendChild(w);
  });
  var cu = document.createElement('label'); cu.className = 'custom';
  cu.appendChild(T('span', 'أو لونك:', 'Or your color:'));
  var ci = document.createElement('input'); ci.type = 'color'; ci.id = 'customColor'; ci.value = '#0F766E'; ci.setAttribute('aria-label', 'Custom color');
  ci.addEventListener('input', function () {
    state.custom = ci.value; state.palette = 'custom';
    qsa('input[name="palette_choice"]').forEach(function (r) { r.checked = false; });
  });
  cu.appendChild(ci); pal.appendChild(cu);
  var pay = $('payOpts');
  [['half', 'دفعتان: 50% الآن و50% عند التسليم', 'Two payments: 50% now, 50% on delivery'], ['full', 'دفعة واحدة: المبلغ كاملاً الآن', 'One payment: the full amount now']].forEach(function (o) {
    var l = document.createElement('label'); l.className = 'opt';
    var i = document.createElement('input'); i.type = 'radio'; i.name = 'pay_choice'; i.value = o[0]; i.checked = o[0] === state.pay;
    i.addEventListener('change', function () { state.pay = o[0]; refresh(); });
    var bx = document.createElement('span'); bx.className = 'box'; bx.appendChild(T('b', o[1], o[2]));
    l.appendChild(i); l.appendChild(bx); pay.appendChild(l);
  });
  $('ipNumber').textContent = CONFIG.instapay;
  $('cEmail').textContent = CONFIG.email;
})();

function addonsChosen() { return ADDONS.filter(function (a) { return state.addons[a.id]; }); }
function totals() {
  var p = pkgById(state.pkg);
  var chosen = addonsChosen();
  var monthly = 0, oneTime = 0;
  chosen.forEach(function (a) {
    if (a.id === 'social' || a.id === 'maintenance') { monthly += a.price; }
    else { oneTime += a.price; }
  });
  var projectTotal = p.price + oneTime;
  var total = projectTotal + monthly;
  var now = state.pay === 'half' ? Math.ceil(projectTotal / 2) + monthly : projectTotal + monthly;
  return { total: total, now: now, later: total - now, add: total - p.price, monthly: monthly };
}
function cur() { return L(' جنيه', ' EGP'); }
function refresh() {
  var p = pkgById(state.pkg), t = totals(), ad = addonsChosen();
  $('sPkg').textContent = L(p.name[0], p.name[1]) + ' · ' + fmt(p.price) + cur();
  $('sAdd').textContent = ad.length ? '+' + fmt(t.add) + cur() : L('بدون', 'None');
  $('sTotal').textContent = fmt(t.total) + cur();
  $('sNow').textContent = fmt(t.now) + cur();
  $('sLater').textContent = fmt(t.later) + cur();
  $('ipDue').textContent = fmt(t.now) + cur();
  if (t.monthly > 0) {
    if (!$('sMonthly')) {
      var li = document.createElement('li'); li.id = 'sMonthly'; li.innerHTML = '<span data-ar="شهري" data-en="Monthly"></span><span></span>';
      $('sLater').parentNode.insertBefore(li, $('sLater').nextSibling);
    }
    qs('span:last-child', $('sMonthly')).textContent = fmt(t.monthly) + cur();
    $('sMonthly').hidden = false;
  } else if ($('sMonthly')) {
    $('sMonthly').hidden = true;
  }
}

/* copy buttons */
function copyText(txt, btn) {
  var original = btn.textContent;
  function ok() { btn.textContent = L('تم النسخ', 'Copied'); setTimeout(function () { btn.textContent = original; }, 1400); }
  function fail() { btn.textContent = L('انسخه يدوياً', 'Copy manually'); setTimeout(function () { btn.textContent = original; }, 1800); }
  try { navigator.clipboard.writeText(txt).then(ok, fail); } catch (e) { fail(); }
}
$('ipCopy').addEventListener('click', function () { copyText(CONFIG.instapay, this); });
$('emailCopy').addEventListener('click', function () { copyText(CONFIG.email, this); });

/* screenshot */
var shot = $('shot');
function resetDrop() {
  $('shotPrev').hidden = true;
  var d = $('dropText'); d.textContent = L(d.getAttribute('data-ar'), d.getAttribute('data-en'));
}
shot.addEventListener('change', function () {
  var f = shot.files && shot.files[0];
  var fld = $('f-shot'); fld.classList.remove('bad'); qs('.err', fld).textContent = '';
  if (!f) { state.file = null; resetDrop(); return; }
  if (!/^image\//.test(f.type)) { setErr('f-shot', 'الملف ليس صورة. اختر PNG أو JPG.', 'That file is not an image. Choose a PNG or JPG.'); shot.value = ''; state.file = null; resetDrop(); return; }
  if (f.size > 5 * 1024 * 1024) { setErr('f-shot', 'الصورة أكبر من 5 ميجابايت.', 'The image is larger than 5 MB.'); shot.value = ''; state.file = null; resetDrop(); return; }
  state.file = f;
  var prev = $('shotPrev'); prev.src = URL.createObjectURL(f); prev.hidden = false;
  $('dropText').textContent = f.name;
});

/* validation */
function setErr(fieldId, ar, en) {
  var f = $(fieldId); f.classList.add('bad');
  var e = qs('.err', f); e.setAttribute('data-ar', ar); e.setAttribute('data-en', en); e.textContent = L(ar, en);
}
function clearErrs() {
  qsa('.field.bad').forEach(function (f) { f.classList.remove('bad'); });
  qsa('.err').forEach(function (e) { e.textContent = ''; e.removeAttribute('data-ar'); e.removeAttribute('data-en'); });
  $('formErr').textContent = '';
}

/* submit: the order is sent to Web3Forms with fetch and Web3Forms emails it to the owner.
   The answer is JSON, so the thank-you screen only appears when the email service accepted the order. */
var form = $('orderForm');
var sending = false, lastOrder = null;

/* screenshot upload is only shown when attachments are enabled (Web3Forms Pro) */
(function setupProof() {
  var on = !!CONFIG.attachScreenshot;
  $('f-shot').hidden = !on;
  if (on) {
    $('ipStep2').setAttribute('data-ar', 'التقط صورة لشاشة تأكيد التحويل.');
    $('ipStep2').setAttribute('data-en', 'Take a screenshot of the confirmation screen.');
    $('ipStep3').setAttribute('data-ar', 'ارفعها بالأسفل ثم اضغط اطلب.');
    $('ipStep3').setAttribute('data-en', 'Upload it below and press Order.');
    $('f-sender').querySelector('label').setAttribute('data-ar', 'رقم أو اسم حساب إنستا باي الذي حوّلت منه (اختياري)');
    $('f-sender').querySelector('label').setAttribute('data-en', 'Instapay number or name you transferred from (optional)');
  }
})();

form.addEventListener('submit', function (ev) {
  ev.preventDefault();
  if (sending) { return; }
  clearErrs();
  var v = { name: $('name').value.trim(), wa: $('wa').value.trim(), email: $('email').value.trim(), brand: $('brand').value.trim(), sender: $('sender').value.trim() };
  var bad = false;
  if (v.name.length < 2) { setErr('f-name', 'اكتب اسمك الكامل.', 'Enter your full name.'); bad = true; }
  if (v.wa.replace(/\D/g, '').length < 10) { setErr('f-wa', 'اكتب رقم واتساب صحيح (10 أرقام على الأقل).', 'Enter a valid WhatsApp number (at least 10 digits).'); bad = true; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) { setErr('f-email', 'اكتب بريداً إلكترونياً صحيحاً.', 'Enter a valid email address.'); bad = true; }
  if (v.brand.length < 2) { setErr('f-brand', 'اكتب اسم البراند.', 'Enter your brand name.'); bad = true; }
  if (CONFIG.attachScreenshot) {
    if (!state.file) { setErr('f-shot', 'ارفع صورة التحويل لإتمام الطلب.', 'Upload the transfer screenshot to complete the order.'); bad = true; }
  } else if (v.sender.length < 3) {
    setErr('f-sender', 'اكتب رقم أو اسم حساب إنستا باي الذي حوّلت منه.', 'Enter the Instapay number or name you transferred from.'); bad = true;
  }
  if (bad) {
    var first = qs('.field.bad'); if (first) { first.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); }
    return;
  }

  var id = 'KH-' + Date.now().toString(36).toUpperCase().slice(-6);
  var t = totals(), p = pkgById(state.pkg);
  var fd = new FormData();
  fd.append('access_key', qs('input[name="access_key"]', form).value);
  fd.append('subject', 'طلب جديد ' + id + ' | ' + p.name[0] + ' | ' + v.brand);
  fd.append('botcheck', '');
  fd.append('order_id', id);
  fd.append('name', v.name);
  fd.append('email', v.email);
  fd.append('whatsapp', v.wa);
  fd.append('brand', v.brand);
  fd.append('project_type', $('ptype').value);
  fd.append('package', p.name[0] + ' / ' + p.name[1] + ' (' + p.price + ' EGP)');
  fd.append('addons', addonsChosen().map(function (a) { return a.name[1]; }).join(', ') || 'None');
  fd.append('colors', state.palette === 'custom' ? 'Custom ' + state.custom : state.palette);
  fd.append('payment', state.pay === 'half' ? '50% now / 50% on delivery' : 'Full payment now');
  fd.append('total_egp', String(t.total));
  fd.append('paid_now_egp', String(t.now));
  fd.append('remaining_egp', String(t.later));
  fd.append('instapay_sender', v.sender || '-');
  fd.append('notes', $('notes').value || '-');
  fd.append('site_language', lang);
  if (CONFIG.attachScreenshot && state.file) { fd.append('attachment', state.file, state.file.name); }

  lastOrder = { id: id, name: v.name, now: t.now };
  sending = true; $('submitBtn').disabled = true;
  var timeout = setTimeout(function () { if (sending) { fail(); } }, 30000);

  function fail(msg) {
    if (!sending) { return; }
    sending = false; clearTimeout(timeout); $('submitBtn').disabled = false;
    $('formErr').textContent = L('تعذر إرسال الطلب' + (msg ? ' (' + msg + ')' : '') + '. تحقق من اتصالك وحاول مرة أخرى، أو راسلنا على ' + CONFIG.email,
      'The order could not be sent' + (msg ? ' (' + msg + ')' : '') + '. Check your connection and try again, or email us at ' + CONFIG.email);
  }
  fetch(CONFIG.endpoint, { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } })
    .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
    .then(function (res) {
      if (res.ok && res.j && res.j.success) {
        sending = false; clearTimeout(timeout); $('submitBtn').disabled = false; showDone(lastOrder);
      } else {
        fail(res.j && (res.j.message || (res.j.body && res.j.body.message)) || '');
      }
    })
    .catch(function () { fail(); });
});

function showDone(o) {
  var box = $('done'); box.textContent = '';
  var first = o.name.split(' ')[0];
  box.appendChild(T('h3', 'شكراً ' + first + '، وصل طلبك', 'Thank you, ' + first + '. Your order is in'));
  var p1 = document.createElement('p');
  p1.appendChild(T('span', 'رقم طلبك: ', 'Your order number: '));
  var s = document.createElement('span'); s.className = 'oid'; s.textContent = o.id; p1.appendChild(s); box.appendChild(p1);
  box.appendChild(T('p', 'المبلغ المحوَّل الآن: ' + fmt(o.now) + ' جنيه. سنراجع صورة التحويل ونتواصل معك على الواتساب والإيميل.', 'Amount transferred now: ' + fmt(o.now) + ' EGP. We will check your screenshot and contact you on WhatsApp and email.'));
  box.appendChild(T('p', 'احتفظ برقم الطلب. وإن لم نتواصل معك خلال يوم عمل، راسلنا على ' + CONFIG.email, 'Keep your order number. If you do not hear from us within one business day, email ' + CONFIG.email, 'done-note'));
  var again = document.createElement('button'); again.type = 'button'; again.className = 'btn ghost';
  again.appendChild(T('span', 'طلب جديد', 'New order'));
  again.addEventListener('click', function () {
    box.hidden = true; $('orderGrid').hidden = false; form.reset();
    state.file = null; resetDrop(); state.addons = {}; state.pay = 'half'; state.palette = 'Teal'; state.custom = null;
    qs('input[name="pay_choice"][value="half"]').checked = true;
    qs('input[name="palette_choice"][value="Teal"]').checked = true;
    selectPkg('start', false);
  });
  box.appendChild(again);
  box.hidden = false; $('orderGrid').hidden = true;
  applyLang();
  box.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

/* ==========================================================================
   LANGUAGE
   ========================================================================== */
function applyLang() {
  var h = document.documentElement;
  h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
  qsa('[data-en]').forEach(function (e) {
    if (e.id === 'dropText' && state.file) { return; }
    e.textContent = lang === 'ar' ? e.getAttribute('data-ar') : e.getAttribute('data-en');
  });
  paintTitle(); paintAllLabels();
  $('langBtn').firstElementChild.textContent = lang === 'ar' ? 'EN' : 'عربي';
  $('langBtn').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  if (scene !== 'base') {
    var p = pkgById(scene);
    $('pkName').textContent = L('باقة ' + p.name[0], p.name[1] + ' package');
    $('pkPrice').textContent = fmt(p.price) + L(' جنيه', ' EGP');
  }
  refresh();
}
$('langBtn').addEventListener('click', function () {
  lang = lang === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('khatwa-lang', lang); } catch (e) {}
  applyLang();
});

applyLang();
selectPkg('start', false);
})();
