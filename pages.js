/* ==========================================================================
   Khatwa — pages.js  (plain ES5, no libraries)
   Shared by every page: config, data, language switch, and one renderer per
   page. Each page only renders the blocks whose container exists.
   ========================================================================== */
(function () {
'use strict';

/* ---------- CONFIG ---------- */
var CONFIG = {
  email: '5khatwaaa@gmail.com',
  instapay: '01117736111',
  endpoint: 'https://api.web3forms.com/submit',
  // Attaching the transfer screenshot to the email needs a Web3Forms Pro plan.
  attachScreenshot: false,
  social: { instagram: '', facebook: '', tiktok: '', whatsapp: '' }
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
function cur() { return L(' جنيه', ' EGP'); }
var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- DATA ---------- */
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
  [['ماذا أحتاج أن أجهز قبل الطلب؟', 'What should I prepare before ordering?'], ['اسم البراند، ولوجو إن كان لديك، وأي صور أو نصوص تريدها. وإن لم تكن جاهزة يمكنك إضافة كتابة المحتوى أو التصوير من الإضافات.', 'Your brand name, a logo if you have one, and any photos or text you want. If you do not have them yet, add copywriting or photography from the add-ons.']],
  [['ما هي الباقة المتكاملة؟', 'What is the full bundle?'], ['موقع تفاعلي كامل بتصميم صفحة واحدة يروي قصة المنتج مع التمرير. سعره 8,000 جنيه ثابت.', 'A full interactive single-page site that tells your product story as the page scrolls. It costs a fixed 8,000 EGP.']],
  [['كيف تعمل الصيانة الشهرية؟', 'How does monthly maintenance work?'], ['الصيانة إضافة اختيارية بـ 1,500 جنيه شهرياً. تغطي تحديث المحتوى، إصلاح أي عطل، والنسخ الاحتياطي، ويمكن إلغاؤها في أي شهر.', 'Maintenance is an optional add-on at 1,500 EGP per month. It covers content updates, fixing any breakage and backups, and you can stop it any month.']]
];
var HUB = [
  { href: 'packages.html', ar: ['الباقات', 'ثلاث باقات بأسعار ثابتة، وإضافات اختيارية.'], en: ['Packages', 'Three packages at fixed prices, plus optional add-ons.'],
    ico: '<svg viewBox="0 0 24 24"><path d="M3.5 8.5l8.5-4.5 8.5 4.5-8.5 4.5z"/><path d="M3.5 8.5v7l8.5 4.5 8.5-4.5v-7"/><path d="M12 13v7"/></svg>' },
  { href: 'how.html', ar: ['طريقة العمل', 'أربع خطوات من الفكرة إلى موقع شغال.'], en: ['How it works', 'Four steps from idea to a live site.'],
    ico: '<svg viewBox="0 0 24 24"><path d="M4 18h4v-5h4V9h4V5"/><circle cx="18" cy="5" r="1.8"/></svg>' },
  { href: 'about.html', ar: ['من نحن', 'فريق واحد للتصميم والبرمجة والمحتوى.'], en: ['About us', 'One team for design, code and content.'],
    ico: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6S13.9 16 14.5 19"/><path d="M16 6.4a3 3 0 0 1 0 5.2"/><path d="M17.2 14.6c2 .6 3.2 2.1 3.6 4.4"/></svg>' },
  { href: 'faq.html', ar: ['الأسئلة الشائعة', 'إجابات سريعة عن الدفع والتسليم والتعديلات.'], en: ['FAQ', 'Quick answers about payment, delivery and revisions.'],
    ico: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.2.9-1.2 1.9"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/></svg>' },
  { href: 'order.html', ar: ['الطلب', 'املأ بيانات مشروعك وحوّل عبر إنستا باي.'], en: ['Order', 'Fill in your project details and pay through Instapay.'],
    ico: '<svg viewBox="0 0 24 24"><path d="M5 7h14l-1.3 12.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/></svg>' }
];

/* ==========================================================================
   RENDERERS — each one runs only if its container is on the page
   ========================================================================== */
(function renderHub() {
  var g = $('hubGrid'); if (!g) { return; }
  HUB.forEach(function (h) {
    var a = document.createElement('a'); a.className = 'hub-card'; a.href = h.href;
    var ic = document.createElement('span'); ic.className = 'ico'; ic.innerHTML = h.ico; a.appendChild(ic);
    a.appendChild(T('b', h.ar[0], h.en[0]));
    a.appendChild(T('span', h.ar[1], h.en[1], 'txt'));
    var ar = document.createElement('span'); ar.className = 'arrow'; ar.setAttribute('aria-hidden', 'true'); ar.textContent = '→'; a.appendChild(ar);
    g.appendChild(a);
  });
})();

(function renderMiniPk() {
  var g = $('miniPk'); if (!g) { return; }
  PACKAGES.forEach(function (p) {
    var a = document.createElement('a'); a.className = 'mini-card'; a.href = 'order.html?pkg=' + p.id;
    a.appendChild(T('b', p.name[0], p.name[1]));
    var pr = document.createElement('div'); pr.className = 'price';
    pr.appendChild(document.createTextNode(fmt(p.price)));
    var s = document.createElement('small'); s.appendChild(T('span', ' جنيه', ' EGP')); pr.appendChild(s);
    a.appendChild(pr);
    a.appendChild(T('span', p.forWho[0], p.forWho[1]));
    g.appendChild(a);
  });
})();


(function renderSteps() {
  var ol = $('stepsGrid'); if (!ol) { return; }
  STEPS.forEach(function (s, i) {
    var li = document.createElement('li');
    var n = document.createElement('span'); n.className = 'n'; n.textContent = String(i + 1);
    li.appendChild(n); li.appendChild(T('h3', s[0][0], s[0][1])); li.appendChild(T('p', s[1][0], s[1][1]));
    ol.appendChild(li);
  });
})();

(function renderPackages() {
  var grid = $('pkGrid'); if (!grid) { return; }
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
    var btn = document.createElement('a'); btn.className = 'btn' + (p.id === 'grow' ? '' : ' ghost'); btn.href = 'order.html?pkg=' + p.id;
    btn.appendChild(T('span', 'اطلب باقة ' + p.name[0], 'Order ' + p.name[1]));
    a.appendChild(btn);
    grid.appendChild(a);
  });
})();

(function renderAddons() {
  var ul2 = $('addonList'); if (!ul2) { return; }
  ADDONS.forEach(function (ad) {
    var li = document.createElement('li');
    li.appendChild(T('span', ad.name[0], ad.name[1]));
    var b = document.createElement('b'); b.appendChild(document.createTextNode(fmt(ad.price) + ' ')); b.appendChild(T('span', 'جنيه', 'EGP'));
    if (ad.id === 'social' || ad.id === 'maintenance') { b.appendChild(T('small', ' / شهر', ' / month')); }
    li.appendChild(b);
    ul2.appendChild(li);
  });
})();

(function renderWork() {
  var g = $('workGrid'); if (!g) { return; }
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
  var box = $('faqList'); if (!box) { return; }
  FAQ.forEach(function (f) {
    var d = document.createElement('details');
    var s = document.createElement('summary'); s.appendChild(T('span', f[0][0], f[0][1]));
    d.appendChild(s); d.appendChild(T('p', f[1][0], f[1][1]));
    box.appendChild(d);
  });
})();

(function renderSocial() {
  var row = $('socialRow'); if (!row) { return; }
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
   ORDER FORM
   ========================================================================== */
var state = { pkg: 'start', addons: {}, pay: 'half', palette: 'Teal', custom: null, file: null };
(function readQuery() {
  var m = /[?&]pkg=(start|grow|pro)/.exec(location.search);
  if (m) { state.pkg = m[1]; }
})();

function pkgById(id) { for (var i = 0; i < PACKAGES.length; i++) { if (PACKAGES[i].id === id) { return PACKAGES[i]; } } return PACKAGES[0]; }

function selectPkg(id) {
  state.pkg = id;
  var r = qs('input[name="pkg_choice"][value="' + id + '"]'); if (r) { r.checked = true; }
  qsa('.pk').forEach(function (c) { c.classList.toggle('picked', c.getAttribute('data-pk') === id); });
  refresh();
}
function addonsChosen() { return ADDONS.filter(function (a) { return state.addons[a.id]; }); }
function totals() {
  var p = pkgById(state.pkg);
  var monthly = 0, oneTime = 0;
  addonsChosen().forEach(function (a) {
    if (a.id === 'social' || a.id === 'maintenance') { monthly += a.price; }
    else { oneTime += a.price; }
  });
  var projectTotal = p.price + oneTime;
  var total = projectTotal + monthly;
  var now = state.pay === 'half' ? Math.ceil(projectTotal / 2) + monthly : projectTotal + monthly;
  return { total: total, now: now, later: total - now, add: total - p.price, monthly: monthly };
}
function refresh() {
  if (!$('sPkg')) { return; }
  var p = pkgById(state.pkg), t = totals(), ad = addonsChosen();
  $('sPkg').textContent = L(p.name[0], p.name[1]) + ' · ' + fmt(p.price) + cur();
  $('sAdd').textContent = ad.length ? '+' + fmt(t.add) + cur() : L('بدون', 'None');
  $('sTotal').textContent = fmt(t.total) + cur();
  $('sNow').textContent = fmt(t.now) + cur();
  $('sLater').textContent = fmt(t.later) + cur();
  $('ipDue').textContent = fmt(t.now) + cur();
  if (t.monthly > 0) {
    if (!$('sMonthly')) {
      var li = document.createElement('li'); li.id = 'sMonthly';
      li.appendChild(T('span', 'شهري', 'Monthly'));
      li.appendChild(document.createElement('span'));
      $('sLater').parentNode.insertBefore(li, $('sLater').nextSibling);
    }
    qs('span:last-child', $('sMonthly')).textContent = fmt(t.monthly) + cur();
    $('sMonthly').hidden = false;
  } else if ($('sMonthly')) {
    $('sMonthly').hidden = true;
  }
}

(function buildForm() {
  if (!$('orderForm')) { return; }
  var po = $('pkOpts');
  PACKAGES.forEach(function (p) {
    var l = document.createElement('label'); l.className = 'opt';
    var i = document.createElement('input'); i.type = 'radio'; i.name = 'pkg_choice'; i.value = p.id; i.checked = p.id === state.pkg;
    i.addEventListener('change', function () { selectPkg(p.id); });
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
    if (ad.id === 'social' || ad.id === 'maintenance') { p.appendChild(T('small', ' / شهر', ' / month')); }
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
  setupProof();
})();

/* copy buttons */
function copyText(txt, btn) {
  var original = btn.getAttribute('data-ar');
  function ok() { btn.textContent = L('تم النسخ', 'Copied'); setTimeout(function () { btn.textContent = L(original, btn.getAttribute('data-en')); }, 1400); }
  function fail() { btn.textContent = L('انسخه يدوياً', 'Copy manually'); setTimeout(function () { btn.textContent = L(original, btn.getAttribute('data-en')); }, 1800); }
  try { navigator.clipboard.writeText(txt).then(ok, fail); } catch (e) { fail(); }
}
if ($('ipCopy')) { $('ipCopy').addEventListener('click', function () { copyText(CONFIG.instapay, this); }); }
if ($('emailCopy')) { $('emailCopy').addEventListener('click', function () { copyText(CONFIG.email, this); }); }

/* screenshot */
var shot = $('shot');
function resetDrop() {
  if (!$('shotPrev')) { return; }
  $('shotPrev').hidden = true;
  var d = $('dropText'); d.textContent = L(d.getAttribute('data-ar'), d.getAttribute('data-en'));
}
if (shot) {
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
}

function setErr(fieldId, ar, en) {
  var f = $(fieldId); f.classList.add('bad');
  var e = qs('.err', f); e.setAttribute('data-ar', ar); e.setAttribute('data-en', en); e.textContent = L(ar, en);
}
function clearErrs() {
  qsa('.field.bad').forEach(function (f) { f.classList.remove('bad'); });
  qsa('.err').forEach(function (e) { e.textContent = ''; e.removeAttribute('data-ar'); e.removeAttribute('data-en'); });
  if ($('formErr')) { $('formErr').textContent = ''; }
}

function setupProof() {
  var on = !!CONFIG.attachScreenshot;
  $('f-shot').hidden = !on;
  if (on) {
    $('ipStep2').setAttribute('data-ar', 'التقط صورة لشاشة تأكيد التحويل.');
    $('ipStep2').setAttribute('data-en', 'Take a screenshot of the confirmation screen.');
    $('ipStep3').setAttribute('data-ar', 'ارفعها بالأسفل ثم اضغط اطلب.');
    $('ipStep3').setAttribute('data-en', 'Upload it below and press Order.');
    qs('label', $('f-sender')).setAttribute('data-ar', 'رقم أو اسم حساب إنستا باي الذي حوّلت منه (اختياري)');
    qs('label', $('f-sender')).setAttribute('data-en', 'Instapay number or name you transferred from (optional)');
  }
}

var form = $('orderForm');
var sending = false, lastOrder = null;

if (form) {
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
    fd.append('monthly_egp', String(t.monthly));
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
}

function showDone(o) {
  var box = $('done'); box.textContent = '';
  var first = o.name.split(' ')[0];
  box.appendChild(T('h3', 'شكراً ' + first + '، وصل طلبك', 'Thank you, ' + first + '. Your order is in'));
  var p1 = document.createElement('p');
  p1.appendChild(T('span', 'رقم طلبك: ', 'Your order number: '));
  var s = document.createElement('span'); s.className = 'oid'; s.textContent = o.id; p1.appendChild(s); box.appendChild(p1);
  box.appendChild(T('p', 'المبلغ المحوَّل الآن: ' + fmt(o.now) + ' جنيه. سنراجع بيانات التحويل ونتواصل معك على الواتساب والإيميل.', 'Amount transferred now: ' + fmt(o.now) + ' EGP. We will check the transfer details and contact you on WhatsApp and email.'));
  box.appendChild(T('p', 'احتفظ برقم الطلب. وإن لم نتواصل معك خلال يوم عمل، راسلنا على ' + CONFIG.email, 'Keep your order number. If you do not hear from us within one business day, email ' + CONFIG.email, 'done-note'));
  var again = document.createElement('button'); again.type = 'button'; again.className = 'btn ghost';
  again.appendChild(T('span', 'طلب جديد', 'New order'));
  again.addEventListener('click', function () {
    box.hidden = true; $('orderGrid').hidden = false; form.reset();
    state.file = null; resetDrop(); state.addons = {}; state.pay = 'half'; state.palette = 'Teal'; state.custom = null;
    qs('input[name="pay_choice"][value="half"]').checked = true;
    qs('input[name="palette_choice"][value="Teal"]').checked = true;
    qsa('.chk input').forEach(function (c) { c.checked = false; });
    selectPkg('start');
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
  if ($('langBtn')) {
    $('langBtn').firstElementChild.textContent = lang === 'ar' ? 'EN' : 'عربي';
    $('langBtn').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  }
  refresh();
}
if ($('langBtn')) {
  $('langBtn').addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('khatwa-lang', lang); } catch (e) {}
    applyLang();
  });
}

applyLang();
selectPkg(state.pkg);
})();
