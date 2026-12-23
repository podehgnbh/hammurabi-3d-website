// ============================================================================
// نظام حمورابي | التفاعل الرئيسي والبيانات المستخرجة من الموقع الرسمي
// ============================================================================

import { initHero3D } from './scene3d.js';

// 1. جميع الخدمات والمميزات المستخرجة من الموقع والهوية البصرية
const SERVICES = [
  {
    id: 'clients',
    kicker: 'ملفاتي',
    title: 'نظام فولدرات الموكلين الشامل',
    short: 'كل موكل يمتلك ملفاً إلكترونياً مستقلاً يضم صورته الشخصية وبياناته وقضاياه المتعددة ومذكرات الدعاوى والقرارات وعقود الأتعاب.',
    details: 'صُمم قسم ملفاتي ليمنح مكتب المحاماة أرشفة إلكترونية منظمة تحاكي الأسلوب المهني الحقيقي مع وصول فوري من الهاتف أو الكمبيوتر.',
    bullets: [
      'ملف مستقل لكل موكل مع صورته الشخصية وبياناته الكاملة',
      'ربط القضايا المتعددة لنفس الموكل في مساحة واحدة مرتبة',
      'أقسام مخصصة لرفع مذكرات الدعاوى والقرارات القضائية',
      'حفظ عقود الأتعاب والمرفقات الرسمية لكل دعوى على حدة',
    ],
  },
  {
    id: 'media',
    kicker: 'الأرشيف الرقمي',
    title: 'أرشيف مرفقات متعدد الوسائط',
    short: 'حرية كاملة في رفع ملفات PDF والمستندات الرسمية والصور والتسجيلات الصوتية للجلسات وأقوال الموكلين بأمان تام.',
    details: 'لا حاجة بعد اليوم لتكدس الملفات الورقية أو ضياع التسجيلات؛ كل وثيقة وتسجيل صوتي محفوظ داخل فولدر الموكل المناسب.',
    bullets: [
      'دعم ملفات PDF والمستندات الرسمية وصور الهويات والأدلة',
      'حفظ التسجيلات الصوتية للجلسات وملاحظات الموكلين',
      'تنظيم سريع وسهولة في استرجاع أي مرفق أثناء المرافعة',
      'وصول آمن ومخصص حسب صلاحيات حساب المحامي',
    ],
  },
  {
    id: 'cases',
    kicker: 'قضاياي',
    title: 'متابعة ملفات القضايا والجلسات',
    short: 'متابعة دقيقة لكل دعوى وحالتها ومراحلها القضائية مع تنظيم المواعيد والتنبيهات والإشعارات أولاً بأول.',
    details: 'تتيح لك واجهة قضاياي رؤية شاملة لحركة القضايا في مكتبك حتى لا يفوتك أي موعد مرافعة أو طعن أو إجراء قانوني.',
    bullets: [
      'تحديث لحظي لمراحل الدعوى ونتائج الجلسات السابقة',
      'نظام إشعارات وتنبيهات للمواعيد واللوائح القادمة',
      'ربط مباشر بين القضية وموكلها وكافة مرفقاتها',
      'تصنيف واضح للدعاوى المدنية والشرعية والجزائية',
    ],
  },
  {
    id: 'ai',
    kicker: 'مساعدي الذكي',
    title: 'التحليل القضائي بالذكاء الاصطناعي',
    short: 'قراءة تلقائية لوقائع الدعوى لتقديم التكييف القانوني وتوقع الحكم البدائي ونقاط القوة والضعف بنقرة واحدة.',
    details: 'داخل فولدر كل موكل زر مخصص لتحليل الذكاء الاصطناعي يقرأ تفاصيل الدعوى والمستندات ويقدم مساندة قانونية ذكية.',
    bullets: [
      'توقع الحكم البدائي والتكييف القانوني الصحيح للدعوى',
      'تحديد نقاط القوة والضعف في موقف الموكل القانوني',
      'اقتراح النصوص القانونية والأدلة المطلوبة لتعزيز الدفاع',
      'نصائح عملية مثل طلبات الحجز الاحتياطي وإجراءات الضمان',
    ],
  },
  {
    id: 'contracts',
    kicker: 'نماذج العقود',
    title: 'مكتبة العقود القانونية العراقية',
    short: 'نماذج عقود احترافية جاهزة للطباعة والتعديل تشمل الأتعاب والبيع والإيجار والزواج والأحوال الشخصية.',
    details: 'وفر ساعات من الصياغة اليدوية عبر مكتبة عقود مصاغة بعناية لتتوافق مع أحكام القانون العراقي.',
    bullets: [
      'عقود الأتعاب القانونية المعتمدة لمكاتب المحاماة',
      'عقود البيع والشراء والإيجار وفق التشريعات العراقية',
      'عقود الزواج وصيغ الأحوال الشخصية الرسمية',
      'جاهزية كاملة للتعديل السريع والطباعة الفورية',
    ],
  },
  {
    id: 'laws',
    kicker: 'التشريعات العراقية',
    title: 'متن القانون العراقي الرقمي',
    short: 'مرجع سريع وشامل لأهم نصوص القوانين والتشريعات العراقية النافذة والمحدثة للاستناد إليها أثناء إعداد اللوائح.',
    details: 'مكتبة رقمية موثوقة تضع المتن التشريعي العراقي بين يديك لتدعيم دفوعك ومذكراتك القانونية بسرعة ودقة.',
    bullets: [
      'نصوص القوانين والتشريعات العراقية الأساسية والنافذة',
      'تحديثات مستمرة تضمن دقة الاستناد القانوني',
      'استعراض منظم يسهل الرجوع للمواد أثناء الصياغة',
      'تكامل مباشر مع قسم البحث الذكي ومساعد القضايا',
    ],
  },
  {
    id: 'search',
    kicker: 'البحث الذكي والإحصائيات',
    title: 'بحث متقدم ومؤشرات أداء المكتب',
    short: 'ابحث فوراً عن أي قضية أو موكل أو مادة قانونية مع متابعة إحصائيات واضحة لنشاط مكتبك القانوني.',
    details: 'تم تصميم تجربة البحث في الواجهة الرئيسية لتوصلك للمعلومة في ثوانٍ، مع قسم إحصائيات يلخص صورة العمل.',
    bullets: [
      'بحث فوري في أسماء الموكلين وأرقام القضايا والنصوص',
      'عرض إحصائي منظم يوضح حجم العمل وتوزيع القضايا',
      'وصول سريع إلى الإعدادات والتنبيهات من شريط التنقل',
      'واجهة مصممة لسرعة الأداء على الهواتف والحاسوب',
    ],
  },
  {
    id: 'admin',
    kicker: 'لوحة Admin',
    title: 'إدارة حسابات المحامين والروابط',
    short: 'نظام مركزي لتوليد حسابات وروابط مخصصة لكل محامٍ مع اسم مستخدم وكلمة مرور وتفعيل أو تعطيل بضغطة زر.',
    details: 'تحكم كامل بإدارة المستخدمين يضمن الخصوصية والاحترافية للمكاتب القانونية والفرق التي تضم عدة محامين.',
    bullets: [
      'توليد اسم مستخدم وكلمة مرور مستقلة لكل محامٍ',
      'رابط دخول مخصص لكل حساب داخل المنصة',
      'تفعيل أو تعطيل أي حساب فورياً بضغطة زر واحدة',
      'فصل واضح بين بيانات وملفات كل محامٍ وموكليه',
    ],
  },
];

// 2. سيناريوهات المحاكاة التفاعلية للذكاء الاصطناعي (أول قضية من الموقع الأصلي)
const AI_CASES = [
  {
    id: 'case-402',
    label: 'مطالبة مالية (402/ب/2026)',
    number: 'القضية رقم: 402/ب/2026',
    badge: 'نموذج من الموقع الرسمي',
    summary: 'وقائع الدعوى: مطالبة مالية موثقة بسند عرفي وإقرار غير مطعون بصحته مع امتناع المدعى عليه عن التسديد في الموعد المحدد.',
    legalClass: 'دعوى مطالبة مالية استناداً لنص المادة (327) من القانون المدني العراقي مع إثبات السند العرفي.',
    judgment: 'إلزام المدعى عليه بالمبلغ المطالب به استناداً لثبوتية الدين وعدم طعن المدعى عليه بصحة الإقرار.',
    advice: 'طلب حجز احتياطي على أموال المدعى عليه المنقولة وغير المنقولة لضمان التنفيذ.',
    strength: 88,
  },
  {
    id: 'case-188',
    label: 'إخلاء مأجور (معاينة)',
    number: 'القضية رقم: 188/مدني/2026',
    badge: 'معاينة تجريبية',
    summary: 'وقائع الدعوى: عقد إيجار نافذ لعقار تجاري مع تخلف المستأجر عن دفع البدلات لعدة أشهر متتالية رغم الإنذار الرسمي.',
    legalClass: 'دعوى تخلية مأجور ومطالبة بأجر المثل/البدلات المتأخرة وفق قانون إيجار العقار العراقي.',
    judgment: 'ترجيح الحكم بالتخلية وإلزام المستأجر بالبدلات المستحقة متى ما ثبت تبلغه الصحيح بالإنذار الرسمي.',
    advice: 'إرفاق نسخة الإنذار العدلي مع علم الوصول وصورة عقد الإيجار الموثق لتقوية موقف المدعي.',
    strength: 81,
  },
  {
    id: 'case-915',
    label: 'أحوال شخصية (معاينة)',
    number: 'القضية رقم: 915/ش/2026',
    badge: 'معاينة تجريبية',
    summary: 'وقائع الدعوى: مطالبة بنفقة ومستحقات شرعية موثقة بعقد زواج رسمي مع وجود تقارير إثبات دخل المدعى عليه.',
    legalClass: 'دعوى أحوال شخصية — تقدير نفقة ومستحقات استناداً لأحكام قانون الأحوال الشخصية العراقي النافذ.',
    judgment: 'ترجيح فرض نفقة تتناسب مع يسار الزوج وحالة المستحق مع الاستناد لتقرير الخبير المختص.',
    advice: 'تقديم ما يثبت الدخل الفعلي وطلب نفقة مؤقتة لحين اكتساب الحكم الدرجة القطعية.',
    strength: 76,
  },
];

// 3. عناصر مكتبة العقود والمتن القانوني (مقتبسة من الموقع الأصلي)
const LIBRARY_ITEMS = [
  {
    id: 'c-fees',
    category: 'contracts',
    type: 'نموذج عقد',
    title: 'عقد أتعاب محاماة رسمي',
    summary: 'صيغة قانونية احترافية تنظم علاقة المحامي والموكل، مقدار الأتعاب، دفعات الإنجاز، والتزامات الطرفين.',
    points: ['تحديد نطاق التوكيل والدعاوى المشمولة', 'جدولة الدفعات والأتعاب وفق المراحل القضائية', 'جاهز للتعديل السريع والطباعة الفورية'],
  },
  {
    id: 'c-sale',
    category: 'contracts',
    type: 'نموذج عقد',
    title: 'عقود البيع والشراء المعتمدة',
    summary: 'نماذج عقود بيع عقارية ومنقولة مصاغة وفق متطلبات القانون المدني العراقي وضمان حقوق الطرفين.',
    points: ['بنود الثمن والتسليم والضمان ضد العيوب', 'شروط الجزاء الاتفاقي وآلية فض النزاع', 'تنظيم إقرارات الاستلام والتسجيل الرسمي'],
  },
  {
    id: 'c-rent',
    category: 'contracts',
    type: 'نموذج عقد',
    title: 'عقد إيجار سكني وتجاري',
    summary: 'صيغة شاملة لتنظيم مدة الإيجار وبدله وشروط الصيانة والتخلية وفق أحكام قانون إيجار العقار العراقي.',
    points: ['تحديد المدة وبدل الإيجار ومواعيد التسديد', 'بيان التزامات المؤجر والمستأجر بدقة', 'بنود حماية المأجور وشروط التسليم'],
  },
  {
    id: 'c-marriage',
    category: 'contracts',
    type: 'نموذج عقد',
    title: 'عقود الزواج والأحوال الشخصية',
    summary: 'نماذج الاتفاقيات وعقود الأحوال الشخصية المصاغة بعناية قانونية لتتوافق مع الإجراءات المعتمدة في العراق.',
    points: ['توثيق المهر المعجل والمؤجل والشروط الخاصة', 'صيغ واضحة قابلة للاستخدام في المعاملات الرسمية', 'مراجعة لغوية وقانونية دقيقة'],
  },
  {
    id: 'l-civil',
    category: 'laws',
    type: 'التشريعات العراقية',
    title: 'القانون المدني العراقي',
    summary: 'مرجع رقمي منظم لأهم نصوص الالتزامات والعقود والمطالبات المالية ومنها المادة (327) المذكورة في تحليل القضايا.',
    points: ['وصول سريع لمواد العقود والمسؤولية المدنية', 'تنظيم يسهل الاستشهاد بها أثناء إعداد اللوائح', 'متكامل مع البحث الذكي داخل المنصة'],
  },
  {
    id: 'l-personal',
    category: 'laws',
    type: 'التشريعات العراقية',
    title: 'قانون الأحوال الشخصية النافذ',
    summary: 'نصوص منظمة للأحكام الخاصة بالزواج والنفقة والحضانة والميراث لسهولة المراجعة اليومية أمام المحاكم.',
    points: ['تبويب واضح حسب موضوعات الدعاوى الشرعية', 'دعم سريع لصياغة العرائض واللوائح القانونية', 'تحديثات دورية للنصوص المعتمدة'],
  },
  {
    id: 'l-evidence',
    category: 'laws',
    type: 'التشريعات العراقية',
    title: 'قانون الإثبات والمرافعات المدنية',
    summary: 'مرجع عملي للسندات الرسمية والعرفية والإقرار وطرق الطعن والمدد القانونية في الدعاوى المدنية.',
    points: ['الاطلاع السريع على شروط قبول السندات والأدلة', 'مراجعة مدد الاعتراض والاستئناف والتمييز', 'مرجع موثوق داخل مكتب المحاماة'],
  },
  {
    id: 'l-penal',
    category: 'laws',
    type: 'التشريعات العراقية',
    title: 'التشريعات والأنظمة المحدثة',
    summary: 'مكتبة مرجعية متنامية تضم القوانين العراقية الأساسية والأنظمة ذات الصلة بممارسة مهنة المحاماة يومياً.',
    points: ['واجهة قراءة مريحة للعين لفترات العمل الطويلة', 'بحث فوري للوصول إلى النص المطلوب بثوانٍ', 'متاح من الهاتف والحاسوب في أي وقت'],
  },
];

// 4. حسابات تجريبية للوحة Admin
const DEMO_LAWYERS = [
  { name: 'الأستاذ أحمد الكاظمي', username: 'ahmed.law', link: 'law-hamorape.app/u/ahmed', active: true },
  { name: 'الأستاذة زينب العبيدي', username: 'zainab.legal', link: 'law-hamorape.app/u/zainab', active: true },
  { name: 'الأستاذ مصطفى الجبوري', username: 'mustafa.adv', link: 'law-hamorape.app/u/mustafa', active: false },
];

// Toast helper
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

// ============================================================================
// Native <dialog> Top-Layer Fallback Helpers (Modern Web Guidance)
// ============================================================================
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

async function closeTopLayer(dialog) {
  if (!dialog?.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function bindDialogBehaviors(dialog) {
  if (!dialog) return;

  // Intercept close request (Esc) so exit animation plays where needed
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });

  // Fallback for browsers without <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) closeTopLayer(dialog);
    });
  }

  dialog.querySelectorAll('[data-dialog-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeTopLayer(dialog));
  });
}

// ============================================================================
// Detail Modal Renderer
// ============================================================================
function openDetailModal({ kicker, title, description, bullets = [], ctaHref = '#contact', ctaText = 'اطلب نسختك الآن' }) {
  const dialog = document.getElementById('detailDialog');
  if (!dialog) return;

  document.getElementById('dialogKicker').textContent = kicker;
  document.getElementById('dialogTitle').textContent = title;
  document.getElementById('dialogText').textContent = description;

  const list = document.getElementById('dialogList');
  list.replaceChildren();
  bullets.forEach((b) => {
    const li = document.createElement('li');
    li.textContent = b;
    list.appendChild(li);
  });

  const cta = document.getElementById('dialogCta');
  if (cta) {
    cta.href = ctaHref;
    cta.textContent = ctaText;
  }

  dialog.showModal();
}

// ============================================================================
// Interactive 3D Tilt Cards + Dynamic Specular Sheen
// ============================================================================
function setup3DTilt() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (prefersReduced || !finePointer) return;

  document.querySelectorAll('[data-tilt-card]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 9;
      const rotateX = (0.5 - py) * 9;
      card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  // 3D phone showcase gentle tracking
  const phone = document.getElementById('phone3d');
  if (phone) {
    const stage = phone.parentElement;
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * 18;
      const rx = (0.5 - py) * 12;
      phone.style.transform = `rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
      phone.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      phone.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    });
    stage.addEventListener('pointerleave', () => {
      phone.style.transform = 'rotateY(7deg) rotateX(4deg)';
    });
  }

  // 3D Stele frame tilt
  const stele = document.getElementById('steleFrame');
  if (stele) {
    stele.addEventListener('pointermove', (e) => {
      const rect = stele.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * 12;
      const rx = (0.5 - py) * 10;
      stele.style.transform = `rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
    });
    stele.addEventListener('pointerleave', () => {
      stele.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }
}

// ============================================================================
// Interactive 3D Phone Mockup (Replica of Attached Visual Identity)
// ============================================================================
function setupPhoneShowcase() {
  const searchInput = document.getElementById('phoneSearchInput');
  const tiles = [...document.querySelectorAll('.phone-tile')];
  const dockBtns = [...document.querySelectorAll('.phone-dock-btn')];
  const bellBtn = document.getElementById('phoneBellBtn');

  tiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const svc = SERVICES.find((s) => s.id === tile.dataset.serviceId);
      if (!svc) return;
      tiles.forEach((t) => t.classList.remove('is-highlighted'));
      tile.classList.add('is-highlighted');
      openDetailModal({
        kicker: svc.kicker,
        title: svc.title,
        description: svc.details,
        bullets: svc.bullets,
      });
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      tiles.forEach((tile) => {
        const text = (tile.textContent || '').toLowerCase();
        if (!q || text.includes(q)) {
          tile.classList.remove('is-dimmed');
          if (q) tile.classList.add('is-highlighted');
          else tile.classList.remove('is-highlighted');
        } else {
          tile.classList.add('is-dimmed');
          tile.classList.remove('is-highlighted');
        }
      });
    });
  }

  dockBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      dockBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const target = btn.dataset.phoneTab;
      if (target === 'stats') showToast('معاينة الإحصائيات: متابعة مؤشرات القضايا والجلسات');
      else if (target === 'settings') showToast('معاينة الإعدادات: إدارة حساب المحامي والتنبيهات');
      else if (target === 'more') {
        const el = document.getElementById('services');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  if (bellBtn) {
    bellBtn.addEventListener('click', () => {
      showToast('تنبيه تجريبي: موعد مرافعة قضية 402/ب/2026 غداً');
    });
  }
}

// ============================================================================
// Service Cards Detail Triggers
// ============================================================================
function setupServiceCards() {
  document.querySelectorAll('[data-open-service]').forEach((card) => {
    card.addEventListener('click', () => {
      const svc = SERVICES.find((s) => s.id === card.dataset.openService);
      if (!svc) return;
      openDetailModal({
        kicker: svc.kicker,
        title: svc.title,
        description: svc.details,
        bullets: svc.bullets,
      });
    });
  });
}

// ============================================================================
// Interactive AI Case Analyzer Simulation
// ============================================================================
function setupAIAnalyzer() {
  const tabsWrap = document.getElementById('aiCaseTabs');
  const resultsWrap = document.getElementById('aiResults');
  const runBtn = document.getElementById('runAiBtn');
  if (!tabsWrap || !resultsWrap) return;

  let activeCase = AI_CASES[0];

  const renderCase = (c, animate = false) => {
    document.getElementById('aiCaseNumber').textContent = c.number;
    document.getElementById('aiCaseBadge').textContent = c.badge;
    document.getElementById('aiCaseSummary').textContent = c.summary;

    const fill = () => {
      document.getElementById('aiLegalClass').textContent = c.legalClass;
      document.getElementById('aiJudgment').textContent = c.judgment;
      document.getElementById('aiAdvice').textContent = c.advice;
      document.getElementById('aiStrengthFill').style.inlineSize = `${c.strength}%`;
      document.getElementById('aiStrengthText').textContent = `${c.strength}%`;
      resultsWrap.classList.remove('is-loading');
    };

    if (animate) {
      resultsWrap.classList.add('is-loading');
      document.getElementById('aiStrengthFill').style.inlineSize = '0%';
      setTimeout(fill, 420);
    } else {
      fill();
    }
  };

  tabsWrap.replaceChildren();
  AI_CASES.forEach((c, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tab-pill${idx === 0 ? ' is-active' : ''}`;
    btn.textContent = c.label;
    btn.addEventListener('click', () => {
      activeCase = c;
      tabsWrap.querySelectorAll('.tab-pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCase(c, true);
    });
    tabsWrap.appendChild(btn);
  });

  renderCase(activeCase, false);

  if (runBtn) {
    runBtn.addEventListener('click', () => {
      renderCase(activeCase, true);
      showToast('تم تحديث التحليل القضائي بالذكاء الاصطناعي');
    });
  }
}

// ============================================================================
// Filterable & Searchable Iraqi Library & Contracts Explorer
// ============================================================================
function setupLibrary() {
  const grid = document.getElementById('libraryGrid');
  const filterBtns = [...document.querySelectorAll('[data-library-filter]')];
  const searchInput = document.getElementById('librarySearch');
  if (!grid) return;

  let currentFilter = 'all';

  const render = () => {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const filtered = LIBRARY_ITEMS.filter((item) => {
      const matchCat = currentFilter === 'all' || item.category === currentFilter;
      const matchText =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return matchCat && matchText;
    });

    grid.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'library-empty';
      empty.textContent = 'لم يتم العثور على نتائج مطابقة. جرّب كلمة بحث أخرى.';
      grid.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'library-card';
      btn.innerHTML = `
        <span class="library-card-type">${item.type}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <span class="library-card-link">
          عرض التفاصيل
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </span>
      `;
      btn.addEventListener('click', () => {
        openDetailModal({
          kicker: item.type,
          title: item.title,
          description: item.summary,
          bullets: item.points,
          ctaHref: '#contact',
          ctaText: 'اطلب النسخة الكاملة',
        });
      });
      grid.appendChild(btn);
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.libraryFilter;
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', render);
  }

  render();
}

// ============================================================================
// Admin Accounts Demo Interactive Panel
// ============================================================================
function setupAdminDemo() {
  const rowsWrap = document.getElementById('adminRows');
  const addBtn = document.getElementById('addDemoLawyerBtn');
  if (!rowsWrap) return;

  const state = [...DEMO_LAWYERS];

  const renderRows = () => {
    rowsWrap.replaceChildren();
    state.forEach((lawyer, idx) => {
      const row = document.createElement('div');
      row.className = 'admin-row';
      row.innerHTML = `
        <div class="admin-user-info">
          <strong>${lawyer.name}</strong>
          <span>${lawyer.username} • ${lawyer.link}</span>
        </div>
        <button type="button" class="status-switch" aria-pressed="${lawyer.active}">
          <span class="switch-dot" aria-hidden="true"></span>
          <span>${lawyer.active ? 'مفعّل' : 'معطّل'}</span>
        </button>
      `;
      const toggle = row.querySelector('.status-switch');
      toggle.addEventListener('click', () => {
        state[idx].active = !state[idx].active;
        renderRows();
        showToast(state[idx].active ? `تم تفعيل حساب ${lawyer.name}` : `تم تعطيل حساب ${lawyer.name}`);
      });
      rowsWrap.appendChild(row);
    });
  };

  renderRows();

  if (addBtn) {
    let counter = 1;
    addBtn.addEventListener('click', () => {
      state.unshift({
        name: `حساب محامٍ جديد #${counter}`,
        username: `lawyer.demo${counter}`,
        link: `law-hamorape.app/u/demo${counter}`,
        active: true,
      });
      counter += 1;
      if (state.length > 4) state.pop();
      renderRows();
      showToast('تم توليد رابط وحساب محامٍ تجريبي جديد');
    });
  }
}

// ============================================================================
// Copy Contact Info + Header Scroll State + Scroll Progress Fallback
// ============================================================================
function setupUtilities() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`تم نسخ الرقم: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  // Header elevation & scroll active navigation tracking
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress');
  const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
  const sectionIds = ['home', 'services', 'ai-analyzer', 'library', 'admin', 'contact'];
  const navLinks = [...document.querySelectorAll('.desktop-nav a, .mobile-bottom-dock a')];

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 24);

    if (progressBar && !supportsScrollTimeline) {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      progressBar.style.setProperty('--scroll-progress', String(Math.min(Math.max(y / max, 0), 1)));
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            const matches =
              href === `#${id}` ||
              (id === 'admin' && href === '#services') ||
              (id === 'library' && href === '#services' && link.closest('.mobile-bottom-dock'));
            link.classList.toggle('is-active', matches);
          });
        });
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  }

  // Fallback scroll-reveal for browsers without view() timeline
  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!supportsViewTimeline && !reduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal-ready');
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    reveals.forEach((el) => el.classList.add('reveal-fallback'));
    const revObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revObserver.observe(el));
  }

  // Dialog CTA smooth jump closes modal cleanly
  const dialog = document.getElementById('detailDialog');
  const dialogCta = document.getElementById('dialogCta');
  if (dialog && dialogCta) {
    dialogCta.addEventListener('click', () => {
      closeTopLayer(dialog);
    });
  }
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  bindDialogBehaviors(document.getElementById('detailDialog'));
  setupServiceCards();
  setupPhoneShowcase();
  setupAIAnalyzer();
  setupLibrary();
  setupAdminDemo();
  setup3DTilt();
  setupUtilities();
  initHero3D();
});
