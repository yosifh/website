/**
 * ملف البيانات المركزي — كل محتوى الموقع من هنا.
 * Central content file — edit everything from this one place.
 */

// ─── أنواع البيانات | Types ──────────────────────────────────────────────────

export interface Profile {
  name: string;
  nameEn: string;
  title: string;
  role: string;
  slogan: string;
  sloganEn: string;
  headline: [string, string];
  lede: string;
  about: string[];
  location: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  instagram: string;
  github: string;
  availability: string;
}

export interface Stat {
  value: string;
  suffix?: string;
  label: string;
}

export interface Service {
  title: string;
  description: string;
  points: string[];
}

export interface SkillGroup {
  group: string;
  caption: string;
  items: string[];
}

/** نمط عرض صورة المشروع:
 *  wide = لقطة أفقية تملأ البطاقة | tall = لقطة هاتف | mark = شعار داخل إطار */
export type CoverFit = "wide" | "tall" | "mark";
export type StatusTone = "live" | "progress" | "demo";

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  fit: CoverFit;
  status: string;
  tone: StatusTone;
  tags: string[];
  href?: string;
  linkLabel?: string;
  featured?: boolean;
}

export interface Client {
  name: string;
  /** اتركه فارغاً وسيُعرض الاسم كشعار نصّي */
  logo?: string;
  sector: string;
  href?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

// ─── الصور | Images ──────────────────────────────────────────────────────────

export const images = {
  wordmark: "/assets/wordmark-black.svg",
  wordmarkGreen: "/assets/wordmark-green.svg",
  mark: "/assets/mark-green.svg",
  markBlack: "/assets/mark-black.svg",
  profile: "/assets/profile.jpg",
  profileAlt: "/assets/profile-alt.jpg",
};

// ─── الملف الشخصي | Profile ──────────────────────────────────────────────────

export const profile: Profile = {
  name: "يوسف محمد",
  nameEn: "Yousif Mohammed",
  title: "مطوّر Full Stack ومهندس منتجات رقمية",
  role: "FULL STACK DEVELOPER / IT SOLUTIONS",
  slogan: "خلّي الفكرة تشتغل",
  sloganEn: "MAKE THE IDEA WORK",
  headline: ["أحوّل فكرة عملك", "إلى منتج يشتغل."],
  lede:
    "موقع، نظام، أو تطبيق على المتاجر — من التحليل والتصميم حتى النشر والتشغيل. أسلّم منتجاً يعمل بين يدي عميلك، لا ملف كود.",
  about: [
    "أنا يوسف محمد، مطوّر Full Stack من كربلاء. أشتغل مع أصحاب أعمال يريدون رقمنة شيء حقيقي: عيادة تحجز مواعيدها، مدرسة تتابع طلابها، محل يضبط حساباته، أو شركة تحتاج واجهة تليق بها.",
    "الفرق في طريقة عملي أنني لا أتوقف عند تسليم الملفات. أحلّل الحالة، أصمّم التجربة، أبني الواجهة والخلفية، أنشر على سيرفر أديره، وأتابع التطبيق حتى تتم الموافقة عليه في App Store و Google Play. مسؤولية واحدة من أول سطر حتى أول مستخدم.",
    "أبني عربيّاً أولاً — كل ما أسلّمه يعمل بالعربية RTL بشكل صحيح، وثنائي أو ثلاثي اللغة عند الحاجة. عملت مع عملاء في العراق وبريطانيا، وأتحدث مع كل واحد منهم بلغته.",
  ],
  location: "كربلاء، العراق",
  phone: "+964 773 560 0797",
  whatsapp: "9647735600797",
  email: "contact@yousifdev.net",
  website: "www.yousifdev.net",
  instagram: "yousif.developer",
  github: "yosifh",
  availability: "متاح لمشاريع جديدة",
};

// ─── الأرقام | Stats ─────────────────────────────────────────────────────────

export const stats: Stat[] = [
  { value: "15", suffix: "+", label: "مشروعاً منفَّذاً" },
  { value: "2", label: "تطبيقاً منشوراً على المتاجر" },
  { value: "100", label: "نتيجة Lighthouse لموقع صروح بابل" },
  { value: "4", suffix: "+", label: "سنوات في التطوير" },
];

// ─── الخدمات | Services ──────────────────────────────────────────────────────

export const services: Service[] = [
  {
    title: "مواقع وواجهات رقمية",
    description:
      "موقع يعرض عملك كما هو فعلاً: سريع، عربي أولاً، ومكتوب ليقنع الزائر أن يتصل بك.",
    points: ["تصميم وهوية", "عربي/إنجليزي RTL", "سرعة وSEO"],
  },
  {
    title: "أنظمة إدارة وتطبيقات ويب",
    description:
      "نظام يدير عملك اليومي — حجوزات، حسابات، موظفين، مخزون — بدل الورق وجداول Excel.",
    points: ["صلاحيات وأدوار", "تقارير ولوحات", "أرشفة ونسخ احتياطي"],
  },
  {
    title: "تطبيقات موبايل حتى المتجر",
    description:
      "تطبيق iOS وأندرويد، وأنا من يتولّى الرفع والمراجعة حتى يصبح متاحاً للتحميل فعلاً.",
    points: ["iOS و Android", "إشعارات فورية", "متابعة مراجعة المتاجر"],
  },
  {
    title: "تشغيل وصيانة",
    description:
      "سيرفرات، نشر، نسخ احتياطي، ومتابعة بعد الإطلاق — لأن عمل المنتج يبدأ يوم إطلاقه لا ينتهي.",
    points: ["سيرفر وشهادات SSL", "نسخ احتياطي يومي", "تحديثات ودعم"],
  },
];

// ─── المهارات | Skills ───────────────────────────────────────────────────────

export const skillGroups: SkillGroup[] = [
  {
    group: "الواجهات",
    caption: "FRONTEND",
    items: ["React", "SvelteKit", "Flutter", "TypeScript", "Tailwind CSS"],
  },
  {
    group: "الخلفية والبيانات",
    caption: "BACKEND",
    items: ["Go", "Python", "Node.js", "PostgreSQL", "Supabase"],
  },
  {
    group: "التشغيل والبنية",
    caption: "INFRASTRUCTURE",
    items: ["Docker", "Linux / VPS", "Nginx", "CI/CD", "Stripe"],
  },
  {
    group: "النشر على المتاجر",
    caption: "RELEASE",
    items: ["App Store", "Google Play", "TestFlight", "الإشعارات", "مراجعات المتاجر"],
  },
];

// ─── الأعمال | Projects ─────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: "masari-sky",
    title: "مساري سكاي",
    client: "سكاي كروب",
    category: "تطبيق موبايل · ذكاء اصطناعي",
    description:
      "تطبيق يساعد خرّيج الثانوية العراقي على اختيار جامعته وتخصصه: فحص ميول من ٤٨ سؤالاً باللهجة العراقية، ومحرّك توصيات يرتّب الكليات حسب ميوله ومعدّله. رافقتُه من أول شاشة حتى الموافقة على App Store.",
    image: "/assets/work/masari-sky.jpg",
    imageAlt: "لقطة من تطبيق مساري سكاي على App Store",
    fit: "tall",
    status: "منشور على App Store",
    tone: "live",
    tags: ["Flutter", "Supabase", "AI"],
    href: "https://apps.apple.com/iq/app/id6790124693",
    linkLabel: "افتحه على App Store",
    featured: true,
  },
  {
    slug: "al-qusoor",
    title: "القصور الذكية",
    client: "حسن طرف — مؤسسة تعليمية",
    category: "تطبيق موبايل · تعليم",
    description:
      "بوابة أولياء الأمور لنظام إدارة تعليمية: حضور الطالب ودرجاته وجدوله الأسبوعي، وإشعار يصل الأب لحظة تسجيل الغياب. يعمل اليوم ببيانات مدرسية حقيقية على المتجرين.",
    image: "/assets/work/al-qusoor.jpg",
    imageAlt: "لقطة من تطبيق القصور الذكية",
    fit: "tall",
    status: "App Store و Google Play",
    tone: "live",
    tags: ["Flutter", "Supabase", "إشعارات"],
    href: "https://apps.apple.com/us/app/id6790401659",
    linkLabel: "افتحه على App Store",
  },
  {
    slug: "mdc",
    title: "منصة MDC للحجز وإدارة المرضى",
    client: "Marylebone Diagnostic Centre — لندن",
    category: "منصة ويب · رعاية صحية",
    description:
      "منصة كاملة تُغني عيادة تشخيصية في شارع بيكر عن نظام حجز خارجي مدفوع: حجز ودفع، ملفات مرضى، مسار عمل سريري من الفحص حتى تقرير الطبيب، ومتابعات آلية. ومعها إعادة بناء موقع العيادة كاملاً — ١٬١٩١ صفحة بمطابقة بصرية ١٠٠٪.",
    image: "/assets/work/mdc-platform.jpg",
    imageAlt: "استقبال عيادة Marylebone Diagnostic Centre في لندن",
    fit: "wide",
    status: "قيد التسليم النهائي",
    tone: "progress",
    tags: ["Go", "PostgreSQL", "SvelteKit", "Stripe"],
    href: "https://www.marylebonediagnosticcentre.com/",
    linkLabel: "موقع العميل",
    featured: true,
  },
  {
    slug: "sorooh-babil",
    title: "صروح بابل",
    client: "صروح بابل للمقاولات والتجارة العامة",
    category: "موقع شركة",
    description:
      "إعادة بناء كاملة لموقع شركة مقاولات بغدادية: عربي وإنجليزي، صور معالَجة بدقة، ونتيجة ١٠٠/١٠٠ في Lighthouse على كل المحاور. الموقع اليوم واجهة الشركة في كسب العقود.",
    image: "/assets/work/sorooh-babil.jpg",
    imageAlt: "موقع صروح بابل للمقاولات",
    fit: "wide",
    status: "مباشر · Lighthouse 100",
    tone: "live",
    tags: ["React", "أداء", "SEO"],
    href: "https://www.sorooh-babil.com/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "al-naser",
    title: "الناصر للتجارة العامة",
    client: "شركة الناصر",
    category: "موقع شركة · تجارة دولية",
    description:
      "موقع بثلاث لغات — عربي وإنجليزي وصيني — لشركة تستورد أنظمة الطاقة الشمسية والمعدات الزراعية، مع تحقّق من هوية المُرسِل قبل أن تصل أي رسالة إلى صاحب الشركة.",
    image: "/assets/work/al-naser.jpg",
    imageAlt: "موقع شركة الناصر للتجارة العامة",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["ثلاث لغات", "FastAPI", "تحقّق OTP"],
    href: "https://alnaser-company.com/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "vita",
    title: "فيتا العراق",
    client: "منتج خاص · Vita Iraq",
    category: "منصة صحية",
    description:
      "منصة صحية عراقية تربط المريض بالطبيب والصيدلية والمختبر في نظام واحد: حجز، استشارات، إحالات، ومتجر مستلزمات طبية — ببنية تحتية أملكها وأشغّلها بنفسي.",
    image: "/assets/work/vita-site.jpg",
    imageAlt: "منصة فيتا العراق الصحية",
    fit: "wide",
    status: "المنصة تعمل · التطبيق قيد المراجعة",
    tone: "progress",
    tags: ["React Native", "FastAPI", "MongoDB"],
    href: "https://www.iraq-vita.com/",
    linkLabel: "زُر المنصة",
  },
  {
    slug: "zimam",
    title: "زِمام",
    client: "منتج خاص",
    category: "SaaS · إدارة وكالات",
    description:
      "نظام يدير وكالة التسويق بدل مجموعات واتساب: سبعة أدوار، خط إنتاج محتوى من الفكرة حتى النشر، حصص محدّدة لكل عميل، ومالية وإحصاءات — مع تطبيق موبايل لفريق الميدان.",
    image: "/assets/work/zimam.svg",
    imageAlt: "شعار نظام زِمام",
    fit: "mark",
    status: "قيد الإطلاق",
    tone: "progress",
    tags: ["Go", "SvelteKit", "Flutter"],
  },
  {
    slug: "maras-karbala",
    title: "مراس كربلاء",
    client: "مراس كربلاء للاستثمار العقاري",
    category: "موقع عقاري",
    description:
      "موقع لبرج سكني فاخر على بُعد ٥٠٠ م من الحرم الحسيني: هوية بصرية كاملة استُخرجت من حضور العميل الرقمي، ورسوم مبنية بالكود بلا صور — حتى لا يُعرض البرج قبل اكتماله بصورة غير حقيقية.",
    image: "/assets/work/maras-karbala.jpg",
    imageAlt: "موقع مراس كربلاء العقاري",
    fit: "wide",
    status: "نموذج مباشر",
    tone: "demo",
    tags: ["SvelteKit", "هوية بصرية", "رسوم SVG"],
    href: "https://maraskarbala.vercel.app/",
    linkLabel: "شاهد النموذج",
  },
  {
    slug: "tenaris",
    title: "تيناريس للإطارات",
    client: "Qingdao Tenaris Rubber Technology — الصين",
    category: "موقع شركة · تصدير",
    description:
      "موقع مصنع إطارات صيني يصدّر لأسواق عربية وعالمية: كتالوج من أكثر من ١٠٠ منتج مقسّم حسب الفئة — دراجات، سكوترات، عربات، معدات زراعية — بهوية الكتالوج الأصلي نفسها، بالعربية والإنجليزية والصينية.",
    image: "/assets/work/tenaris.jpg",
    imageAlt: "موقع شركة تيناريس للإطارات",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["كتالوج منتجات", "ثلاث لغات", "Vercel"],
    href: "https://qingdao-tenaris-website.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "shuya-textile",
    title: "شويا للنسيج",
    client: "Jiangsu Shuya Textile — الصين",
    category: "موقع شركة · مصنع",
    description:
      "واجهة تصديرية لمصنع بطانيات صيني: مجموعات منتجات مرمّزة، صور حقيقية من المصنع منتقاة بعناية، وطلب عرض سعر يصل مباشرة إلى بريد المبيعات.",
    image: "/assets/work/shuya.jpg",
    imageAlt: "موقع مصنع شويا للنسيج",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["HTML/CSS/JS", "كتالوج", "Vercel"],
    href: "https://shuya-textile.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "liman-trading",
    title: "ليمان للتجارة",
    client: "Yiwu Liman Trading — الصين",
    category: "موقع شركة · مواد بناء وطاقة",
    description:
      "كتالوج بثلاث لغات — إنجليزي وصيني وعربي — لمورّد هياكل حديدية وألواح ساندويتش وكرفانات وطاقة شمسية، موجّه للمشترين العرب، مع تواصل مباشر عبر واتساب وهوية شعار أُعيد رسمها كملف متّجه.",
    image: "/assets/work/liman.jpg",
    imageAlt: "موقع شركة ليمان للتجارة",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["ثلاث لغات", "مولّد Python", "Vercel"],
    href: "https://liman-trading.vercel.app/ar/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "raqeeb",
    title: "رقيب",
    client: "أداة داخلية",
    category: "منصة ويب · إعلانات ميتا",
    description:
      "غرفة عمليات لإعلانات فيسبوك وإنستغرام مربوطة بحسابات حقيقية: أداء الحملات وتكلفة النتيجة وتعب الإعلان، قواعد قرار للإيقاف والتوسيع، وإشراف تلقائي على التعليقات يفهم اللهجة العربية.",
    image: "/assets/work/raqeeb.svg",
    imageAlt: "شعار لوحة رقيب",
    fit: "mark",
    status: "يعمل على حسابات حقيقية",
    tone: "live",
    tags: ["Go", "React", "Meta Graph API"],
  },
  {
    slug: "sada",
    title: "صدى",
    client: "نموذج منصة",
    category: "منصة ويب · مؤثّرون",
    description:
      "منصة عراقية تجمع المؤثّرين وأصحاب المشاريع: ملفات مؤثّرين موثّقة، باقات اشتراك، لوحة للمؤثّر، ولوحة إدارة منفصلة تتحقّق من المتابعين يدوياً — بالعربية وبالدينار العراقي.",
    image: "/assets/work/sada.jpg",
    imageAlt: "منصة صدى للمؤثرين",
    fit: "wide",
    status: "نموذج مباشر",
    tone: "demo",
    tags: ["Go", "Next.js", "PostgreSQL"],
    href: "https://web-production-24f23.up.railway.app/",
    linkLabel: "شاهد النموذج",
  },
  {
    slug: "doctor-cars",
    title: "دكتور كارز",
    client: "نموذج تطبيق",
    category: "تطبيق · صيانة سيارات ومولّدات",
    description:
      "تطبيق يربط صاحب السيارة أو المولّدة بفنّي أو ورشة موثوقة: طلب صيانة يُتابَع خطوة بخطوة، أسعار واضحة، أدوار منفصلة للزبون والفنّي وصاحب الورشة، ولوحة إدارة لمالك المنصة.",
    image: "/assets/work/doctor-cars.jpg",
    imageAlt: "ديمو تطبيق دكتور كارز",
    fit: "wide",
    status: "نموذج تفاعلي",
    tone: "demo",
    tags: ["Go", "React", "أدوار متعدّدة"],
  },
  {
    slug: "medical-demo",
    title: "مسار المجمع الطبي",
    client: "نموذج نظام",
    category: "منصة ويب · رعاية صحية",
    description:
      "مسار عمل واحد متصل لمجمع طبي كامل: من الطبيب إلى المختبر والأشعة والسونار والصيدلية ثم العودة للطبيب، مع لوحة إدارة — بالعربية والإنجليزية.",
    image: "/assets/work/medical-demo.jpg",
    imageAlt: "نموذج نظام المجمع الطبي",
    fit: "wide",
    status: "نموذج مباشر",
    tone: "demo",
    tags: ["React", "TypeScript", "ثنائي اللغة"],
    href: "https://web-production-e8ff46.up.railway.app/",
    linkLabel: "شاهد النموذج",
  },
  {
    slug: "mrz-scanner",
    title: "ماسح البطاقة الوطنية",
    client: "أداة تقنية",
    category: "أداة ويب · قراءة مستندات",
    description:
      "قارئ منطقة MRZ في البطاقة الوطنية العراقية من كاميرا المتصفح مباشرة: يكتشف البطاقة بأي زاوية، يقرأ الأسطر الثلاثة بدقّة تامّة في أقل من ٢٠٠ ملّي ثانية، ويحوّل الأسماء إلى العربية — دون خادم.",
    image: "/assets/work/mrz-scanner.svg",
    imageAlt: "أيقونة ماسح البطاقة الوطنية",
    fit: "mark",
    status: "مختبر على بطاقة حقيقية",
    tone: "progress",
    tags: ["SvelteKit", "Tesseract.js", "OCR"],
  },
  {
    slug: "stay-in-iraq",
    title: "ستاي إن عراق",
    client: "منصة سياحة وحجز",
    category: "منصة ويب · سياحة",
    description:
      "منصة سياحية للعراق تجمع الفنادق وبيوت الإيجار والتاكسي VIP في مكان واحد. لكل خدمة لوحة تحكم خاصة، ومعها لوحة إدارة وخادم ومهام خلفية.",
    image: "/assets/work/stay-in-iraq.jpg",
    imageAlt: "منصة ستاي إن عراق السياحية",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["Go", "Next.js", "PostgreSQL", "Redis"],
    href: "https://stay-in-iraq-frontend.vercel.app/",
    linkLabel: "زُر المنصة",
  },
  {
    slug: "cyber-store",
    title: "سايبر",
    client: "متجر إلكتروني",
    category: "منصة ويب · تجارة إلكترونية",
    description:
      "متجر قطع كمبيوتر وشاشات ولابتوبات في العراق: الأسعار بالدينار والدفع عند الاستلام، ومعه لوحة إدارة لإدارة المنتجات والطلبات.",
    image: "/assets/work/cyber-store.jpg",
    imageAlt: "متجر سايبر لقطع الكمبيوتر",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["Go", "TypeScript", "PostgreSQL"],
    href: "https://storefront-production-4e41.up.railway.app/",
    linkLabel: "زُر المتجر",
  },
  {
    slug: "golden-pharmacy",
    title: "الصيدلية الذهبية",
    client: "منصة صيدلية",
    category: "منصة ويب · تطبيق موبايل",
    description:
      "متجر صيدلية بالعربية والإنجليزية، مع لوحة تحكم للطلبات والمخزون، وخادم Go، وتطبيق Flutter للأندرويد والآيفون.",
    image: "/assets/work/golden-pharmacy.jpg",
    imageAlt: "موقع الصيدلية الذهبية",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["Next.js", "Go", "Flutter", "PostgreSQL"],
    href: "https://golden-pharmacy-website.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "al-zaytoun",
    title: "الزيتون ريزيدنسز",
    client: "مشروع سكني — بغداد",
    category: "موقع عقاري",
    description:
      "موقع مجمّع سكني فاخر في بغداد، مع لوحة إدارة وخادم يستقبل طلبات الحجز والاستفسار.",
    image: "/assets/work/al-zaytoun.jpg",
    imageAlt: "موقع الزيتون ريزيدنسز",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["React", "Go", "PostgreSQL"],
    href: "https://al-zaytoun-residences.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "masaah",
    title: "MASAAH",
    client: "متجر هدايا — بريطانيا",
    category: "منصة ويب · تجارة إلكترونية",
    description:
      "متجر بريطاني للهدايا والتذكارات المخصّصة: كبسولات ذكريات، وأعمال فنية تراثية، وجوائز للشركات، مع لوحة إدارة للطلبات.",
    image: "/assets/work/masaah.jpg",
    imageAlt: "متجر MASAAH للهدايا المخصصة",
    fit: "wide",
    status: "قيد الإطلاق",
    tone: "progress",
    tags: ["SvelteKit", "Go"],
    href: "https://ecommerce-customer-eta.vercel.app/",
    linkLabel: "شاهد المتجر",
  },
  {
    slug: "school-system",
    title: "رمز المدرسة",
    client: "نظام مدارس متعدد",
    category: "SaaS · تعليم",
    description:
      "نظام يدير عدة مدارس من منصة واحدة: لوحة مشرف عام، ولوحة لكل إدارة مدرسة، وبوابة للأستاذ والطالب، مع نسخ احتياطية تلقائية.",
    image: "/assets/work/school-system.jpg",
    imageAlt: "بوابة الأستاذ والطالب في نظام رمز المدرسة",
    fit: "wide",
    status: "قيد الإطلاق",
    tone: "progress",
    tags: ["Go", "SvelteKit", "PostgreSQL"],
  },
  {
    slug: "gold-system",
    title: "نظام الذهب",
    client: "محل رهن ذهب",
    category: "نظام ويب · إدارة",
    description:
      "نظام لإدارة محل رهن ذهب: الرهون والأقساط والعملاء والمخزون في لوحة واحدة، يستخدمه العميل في عمله اليومي.",
    image: "/assets/work/gold-system.svg",
    imageAlt: "أيقونة نظام الذهب",
    fit: "mark",
    status: "مستخدم فعلياً",
    tone: "live",
    tags: ["SvelteKit", "PostgreSQL"],
  },
  {
    slug: "zuwwar",
    title: "زوّار",
    client: "منصة سفر",
    category: "منصة ويب · سفر وعلاج",
    description:
      "منصة لحجز الطيران والفنادق والمترجمين والسياحة العلاجية والنقل بين العراق وإيران، في مسار واحد.",
    image: "/assets/work/zuwwar.jpg",
    imageAlt: "منصة زوار للسفر بين العراق وإيران",
    fit: "wide",
    status: "نسخة تجريبية",
    tone: "demo",
    tags: ["HTML", "JavaScript"],
    href: "https://alimusa.vercel.app/",
    linkLabel: "شاهد النموذج",
  },
  {
    slug: "nahrain",
    title: "نهرين",
    client: "منصة تواصل اجتماعي",
    category: "منصة ويب · تطبيق موبايل",
    description:
      "منصة تواصل عراقية للصور والمنشورات، مع مراجعة للمحتوى قبل نشره، ولوحة إدارة، وتطبيق Flutter.",
    image: "/assets/work/nahrain.jpg",
    imageAlt: "منصة نهرين للتواصل الاجتماعي",
    fit: "wide",
    status: "نموذج مباشر",
    tone: "demo",
    tags: ["Go", "SvelteKit", "Redis", "Flutter"],
    href: "https://web-production-a7928.up.railway.app/",
    linkLabel: "شاهد النموذج",
  },
  {
    slug: "oryx",
    title: "أوريكس القابضة",
    client: "مجموعة أوريكس",
    category: "موقع شركة · هوية بصرية",
    description:
      "موقع شركة قابضة تضم أوريكس للتقنية وأوريكس للرعاية الصحية، مبني على الهوية البصرية التي صمّمتها للمجموعة.",
    image: "/assets/work/oryx.jpg",
    imageAlt: "موقع أوريكس القابضة",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["React", "Vite", "هوية بصرية"],
    href: "https://oryx-website-d4n8.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "brand-team",
    title: "براند تيم",
    client: "وكالة تسويق رقمي",
    category: "موقع شركة · لوحة تحكم",
    description:
      "موقع وكالة تسويق رقمي، معه لوحة تحكم وخادم API لإدارة محتوى الموقع من دون مبرمج.",
    image: "/assets/work/brand-team.jpg",
    imageAlt: "موقع وكالة براند تيم",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["React", "Node.js", "PostgreSQL"],
    href: "https://brand-team-website.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "dent-cent",
    title: "عيادة دينت سينت",
    client: "عيادة أسنان — كركوك",
    category: "موقع عيادة · لوحة تحكم",
    description:
      "موقع عيادة أسنان في كركوك يعرض خدماتها وفريقها، مع لوحة تحكم لإدارة المواعيد.",
    image: "/assets/work/dent-cent.jpg",
    imageAlt: "موقع عيادة دينت سينت",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["SvelteKit", "TypeScript"],
    href: "https://dent-cent-clinics.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "china-exporters",
    title: "مواقع المصدّرين الصينيين",
    client: "6 شركات في الصين",
    category: "مواقع شركات · تصدير",
    description:
      "مواقع تصديرية لمصانع وتجار في الصين: سجاد تيانجين باويو، وهونغ كونغ ريفاين، وكول ستار للملابس، ودونغماو للأحذية، وشاوشينغ ماوبياو للأقمشة، وفوشان HYH للهياكل الحديدية.",
    image: "/assets/work/china-exporters.jpg",
    imageAlt: "موقع شركة تيانجين باويو للسجاد",
    fit: "wide",
    status: "مباشر · 6 مواقع",
    tone: "live",
    tags: ["HTML/CSS", "Vite", "Vercel"],
    href: "https://tianjin-baoyu-carpet.vercel.app/",
    linkLabel: "شاهد أحدها",
  },
  {
    slug: "al-issam",
    title: "العصام الذهبي",
    client: "زيوت وقطع غيار — بغداد",
    category: "موقع شركة",
    description:
      "موقع شركة زيوت محركات وفلاتر وقطع غيار وإطارات وبطاريات في بغداد، مع أقسام منتجات وطلب عرض سعر.",
    image: "/assets/work/al-issam.jpg",
    imageAlt: "موقع شركة العصام الذهبي",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["Astro", "TypeScript"],
    href: "https://alisaam.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "daraj",
    title: "درج",
    client: "استشارات أعمال — بغداد",
    category: "موقع شركة",
    description:
      "موقع شركة استشارات أعمال في المنصور ببغداد تعمل في التسويق وبناء العلامة والتوظيف، بالعربية والإنجليزية.",
    image: "/assets/work/daraj.jpg",
    imageAlt: "موقع شركة درج للاستشارات",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["HTML", "JavaScript", "لغتان"],
    href: "https://daraj-website.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "raffiq-al-ebdaa",
    title: "رفيق الإبداع",
    client: "خدمات هندسية — نفط وطاقة",
    category: "موقع شركة",
    description:
      "موقع شركة استشارات هندسية تعمل في قطاع النفط والطاقة في العراق منذ 2019، يعرض خدماتها ومشاريعها.",
    image: "/assets/work/raffiq-al-ebdaa.jpg",
    imageAlt: "موقع شركة رفيق الإبداع",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["HTML", "CSS", "JavaScript"],
    href: "https://raffiq-al-ebdaa.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "seluxe",
    title: "سيلوكس",
    client: "سيراميك وبورسلين — كربلاء",
    category: "موقع شركة",
    description:
      "موقع لمعرض سيراميك وبورسلين ورخام فاخر في كربلاء، يعرض المجموعات ويستقبل الاستفسارات.",
    image: "/assets/work/seluxe.jpg",
    imageAlt: "موقع سيلوكس للسيراميك",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["SvelteKit"],
    href: "https://construction-companies-wheat.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "banar",
    title: "بنار للتجارة العامة",
    client: "شركة بنار — بغداد",
    category: "موقع شركة",
    description:
      "موقع شركة تستورد الدراجات الكهربائية والأجهزة المنزلية والإلكترونيات، مع كتالوج منتجات بصور خالية من العلامات التجارية.",
    image: "/assets/work/banar.jpg",
    imageAlt: "موقع شركة بنار للتجارة العامة",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["HTML/CSS/JS", "كتالوج"],
    href: "https://banar-website-chi.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "urtech",
    title: "أور تك",
    client: "حلول تقنية تعليمية",
    category: "موقع شركة",
    description:
      "موقع شركة تقنية تقدّم حلولاً تعليمية وتطبيقات وذكاء اصطناعي وبنية سحابية، بهوية مستوحاة من حضارة أور.",
    image: "/assets/work/urtech.jpg",
    imageAlt: "موقع شركة أور تك",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["HTML", "CSS", "JavaScript"],
    href: "https://ur-tech.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "hasan-mohsen",
    title: "حسن محسن علي",
    client: "خبير تسويق رقمي",
    category: "موقع شخصي",
    description:
      "موقع شخصي لخبير تسويق رقمي ومشتري إعلانات، يعرض خبرته وأعماله ونتائج حملاته.",
    image: "/assets/work/hasan-mohsen.jpg",
    imageAlt: "الموقع الشخصي لحسن محسن علي",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["HTML", "CSS"],
    href: "https://hasan-marketar.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "sky-academy",
    title: "Sky Academy",
    client: "أكاديمية تدريب — بلجيكا",
    category: "موقع أكاديمية",
    description:
      "موقع بالفرنسية لأكاديمية تدريب في الاستثمار العقاري في بلجيكا: البرامج والمدرّبون والتسجيل في الدورات.",
    image: "/assets/work/sky-academy.jpg",
    imageAlt: "موقع Sky Academy",
    fit: "wide",
    status: "مباشر",
    tone: "live",
    tags: ["React", "TypeScript", "Vite"],
    href: "https://sky-academy.vercel.app/",
    linkLabel: "زُر الموقع",
  },
  {
    slug: "aien",
    title: "عين",
    client: "منصة عدسات النظارات",
    category: "منصة ويب · توزيع",
    description:
      "منصة تربط محلات النظارات بموزّعي العدسات في العراق: وصفة إلكترونية للفحص، ثم البحث عن موزّع تتوفر عنده الدرجة، ثم الطلب والفاتورة وحساب المحل.",
    image: "/assets/work/aien.jpg",
    imageAlt: "منصة عين لعدسات النظارات",
    fit: "wide",
    status: "نموذج تفاعلي",
    tone: "demo",
    tags: ["HTML", "JavaScript"],
    href: "https://aien-psi.vercel.app/",
    linkLabel: "شاهد النموذج",
  },
  {
    slug: "odoo-manager",
    title: "Hotel & Real Estate Manager",
    client: "واجهات على Odoo",
    category: "نظام ويب · إدارة",
    description:
      "واجهات حديثة لإدارة الفنادق والعقارات والرقابة، مبنية فوق نظام Odoo ERP ومربوطة ببياناته.",
    image: "/assets/work/odoo-manager.jpg",
    imageAlt: "شاشة دخول نظام إدارة الفنادق",
    fit: "wide",
    status: "نموذج مباشر",
    tone: "demo",
    tags: ["Odoo", "ERP"],
    href: "https://hotel-frontend-production-5611.up.railway.app/",
    linkLabel: "شاهد النموذج",
  },
];

// ─── العملاء | Clients ──────────────────────────────────────────────────────

export const clients: Client[] = [
  {
    name: "Marylebone Diagnostic Centre",
    logo: "/assets/clients/mdc.png",
    sector: "عيادة تشخيصية — لندن",
    href: "https://www.marylebonediagnosticcentre.com/",
  },
  {
    name: "سكاي كروب",
    logo: "/assets/clients/sky-group.png",
    sector: "مجموعة تعليمية — العراق",
    href: "https://apps.apple.com/iq/app/id6790124693",
  },
  {
    name: "حسن طرف",
    logo: "/assets/clients/hasan-taraf.jpg",
    sector: "مؤسسة تعليمية — العراق",
    href: "https://apps.apple.com/us/app/id6790401659",
  },
  {
    name: "صروح بابل",
    logo: "/assets/clients/sorooh-babil.svg",
    sector: "مقاولات وتجارة عامة — بغداد",
    href: "https://www.sorooh-babil.com/",
  },
  {
    name: "الناصر للتجارة العامة",
    logo: "/assets/clients/al-naser.png",
    sector: "طاقة شمسية ومعدات — العراق",
    href: "https://alnaser-company.com/",
  },
  {
    name: "مراس كربلاء",
    logo: "/assets/clients/maras-karbala.svg",
    sector: "استثمار عقاري — كربلاء",
    href: "https://maraskarbala.vercel.app/",
  },
  {
    name: "MASAAH",
    sector: "هدايا فاخرة — بريطانيا",
  },
  {
    name: "DentCent",
    logo: "/assets/clients/dentcent.png",
    sector: "عيادة أسنان — كركوك",
    href: "https://dent-cent-clinics.vercel.app/",
  },
  {
    name: "أوريكس القابضة",
    logo: "/assets/clients/oryx.svg",
    sector: "شركة قابضة — العراق",
    href: "https://oryx-website-d4n8.vercel.app/",
  },
  {
    name: "الصيدلية الذهبية",
    logo: "/assets/clients/golden-pharmacy.svg",
    sector: "صيدلية ومتجر — العراق",
    href: "https://golden-pharmacy-website.vercel.app/",
  },
  {
    name: "الزيتون ريزيدنسز",
    logo: "/assets/clients/al-zaytoun.svg",
    sector: "مشروع سكني — بغداد",
    href: "https://al-zaytoun-residences.vercel.app/",
  },
  {
    name: "براند تيم",
    logo: "/assets/clients/brand-team.svg",
    sector: "وكالة تسويق — العراق",
    href: "https://brand-team-website.vercel.app/",
  },
  {
    name: "العصام الذهبي",
    logo: "/assets/clients/al-issam.png",
    sector: "زيوت وقطع غيار — بغداد",
    href: "https://alisaam.vercel.app/",
  },
  {
    name: "درج",
    logo: "/assets/clients/daraj.svg",
    sector: "استشارات أعمال — بغداد",
    href: "https://daraj-website.vercel.app/",
  },
  {
    name: "بنار للتجارة العامة",
    logo: "/assets/clients/banar.png",
    sector: "دراجات وأجهزة — بغداد",
    href: "https://banar-website-chi.vercel.app/",
  },
  {
    name: "سيلوكس",
    logo: "/assets/clients/seluxe.jpg",
    sector: "سيراميك وبورسلين — كربلاء",
    href: "https://construction-companies-wheat.vercel.app/",
  },
  {
    name: "Raffiq Al-Ebdaa",
    sector: "خدمات هندسية — نفط وطاقة",
    href: "https://raffiq-al-ebdaa.vercel.app/",
  },
  {
    name: "URTECH",
    sector: "حلول تقنية تعليمية — العراق",
    href: "https://ur-tech.vercel.app/",
  },
  {
    name: "Tenaris",
    logo: "/assets/clients/tenaris.png",
    sector: "مصنع إطارات — تشينغداو، الصين",
    href: "https://qingdao-tenaris-website.vercel.app/",
  },
  {
    name: "Shuya Textile",
    logo: "/assets/clients/shuya.png",
    sector: "مصنع بطانيات — جيانغسو، الصين",
    href: "https://shuya-textile.vercel.app/",
  },
  {
    name: "Liman Trading",
    logo: "/assets/clients/liman.svg",
    sector: "مواد بناء وطاقة — ييوو، الصين",
    href: "https://liman-trading.vercel.app/",
  },
  {
    name: "Tianjin Baoyu Carpet",
    logo: "/assets/clients/tianjin-baoyu.png",
    sector: "سجاد — تيانجين، الصين",
    href: "https://tianjin-baoyu-carpet.vercel.app/",
  },
  {
    name: "Hong Kong Refine",
    logo: "/assets/clients/hk-refine.png",
    sector: "أحذية وحقائب وملابس — هونغ كونغ",
    href: "https://hkrefine.vercel.app/",
  },
  {
    name: "Kool Star",
    logo: "/assets/clients/kool-star.png",
    sector: "ملابس وأحذية — هونغ كونغ",
    href: "https://kool-star.vercel.app/",
  },
  {
    name: "Dongmao Logistics",
    logo: "/assets/clients/dongmao.svg",
    sector: "أحذية وحقائب وشحن — هونغ كونغ",
    href: "https://dongmaologistics.vercel.app/",
  },
  {
    name: "Shaoxing Maobiao",
    logo: "/assets/clients/shaoxing.svg",
    sector: "أقمشة — شاوشينغ، الصين",
    href: "https://shaoxing-maobiao-trading.vercel.app/",
  },
  {
    name: "Foshan HYH",
    sector: "هياكل حديدية وطاقة — فوشان، الصين",
    href: "https://foshan-hyh.vercel.app/",
  },
  {
    name: "Sky Academy",
    logo: "/assets/clients/sky-academy.png",
    sector: "أكاديمية تدريب — بلجيكا",
    href: "https://sky-academy.vercel.app/",
  },
  {
    name: "حسن محسن علي",
    sector: "خبير تسويق رقمي — العراق",
    href: "https://hasan-marketar.vercel.app/",
  },
];

// ─── التنقل | Navigation ────────────────────────────────────────────────────

export const navItems: NavItem[] = [
  { label: "الأعمال", href: "#work" },
  { label: "الخدمات", href: "#services" },
  { label: "عنّي", href: "#about" },
  { label: "العملاء", href: "#clients" },
];
