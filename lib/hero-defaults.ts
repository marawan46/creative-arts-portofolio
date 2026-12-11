export type Locale = 'en' | 'ar'

export const LOCALES: readonly Locale[] = ['en', 'ar'] as const

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'ar'
}

export interface NavLinkItem {
  label: string
  href: string
}

export interface NavigationContent {
  brandName: string
  brandTag: string
  links: NavLinkItem[]
  ctaLabel: string
  ctaHref: string
}

export interface FloatingIconItem {
  src: string
  alt: string
  label: string
}

export interface AboutDisciplineItem {
  title: string
  summary: string
  tools: string
}

export interface AboutStudioCard {
  tag: string
  title: string
  caption: string
  imageUrl: string
  tone: 'light' | 'green' | 'dark'
}

export interface AboutContent {
  eyebrow: string
  headingAccent: string
  manifesto: string
  bio: string
  locationLabel: string
  availabilityLabel: string
  disciplines: AboutDisciplineItem[]
  studioCards: AboutStudioCard[]
}

export type ProjectCategory = 'branding' | 'posters' | 'illustration' | 'motion3d'

export interface ProjectItem {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  year: string
  featured: boolean
  summary: string
  role: string
  client: string
  coverUrl: string
  tags: string[]
}

export interface HeroContent {
  greetingPrefix: string
  name: string
  titleLine1: string
  titleLine2: string
  primaryCtaLabel: string
  primaryCtaHref: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  baseImageUrl: string
  revealImageUrl: string
  icons: FloatingIconItem[]
}

export const DEFAULT_NAVIGATION: Record<Locale, NavigationContent> = {
  en: {
    brandName: 'MARAWAN',
    brandTag: '/ STUDIO',
    links: [
      { label: 'Work', href: '#work' },
      { label: 'Playground', href: '#playground' },
      { label: 'About', href: '#about' },
    ],
    ctaLabel: 'Say hi',
    ctaHref: '#contact',
  },
  ar: {
    brandName: 'مروان',
    brandTag: '/ ستوديو',
    links: [
      { label: 'أعمالي', href: '#work' },
      { label: 'التجارب', href: '#playground' },
      { label: 'عني', href: '#about' },
    ],
    ctaLabel: 'تواصل معي',
    ctaHref: '#contact',
  },
}

export const DEFAULT_ICONS: Record<Locale, FloatingIconItem[]> = {
  en: [
    { src: '/images/icons/Target_perspective_matte.svg', alt: 'Target', label: 'Direction' },
    { src: '/images/icons/Text_perspective_matte.svg', alt: 'Typography', label: 'Typography' },
    { src: '/images/icons/Brush_perspective_matte.svg', alt: 'Paintbrush', label: 'Illustration' },
    { src: '/images/icons/Rocket_perspective_matte.svg', alt: 'Rocket', label: 'Concepts' },
    { src: '/images/icons/Paints_perspective_matte.svg', alt: 'Paint palette', label: 'Color & Art' },
    { src: '/images/icons/Camera_perspective_matte.svg', alt: 'Camera', label: 'Visuals' },
    { src: '/images/icons/Video_camera_perspective_matte.svg', alt: 'Motion & Video', label: 'Motion' },
  ],
  ar: [
    { src: '/images/icons/Target_perspective_matte.svg', alt: 'هدف', label: 'التوجيه الفني' },
    { src: '/images/icons/Text_perspective_matte.svg', alt: 'تايبوغرافي', label: 'الخط والتصميم' },
    { src: '/images/icons/Brush_perspective_matte.svg', alt: 'فرشاة رسم', label: 'الرسم والتوضيح' },
    { src: '/images/icons/Rocket_perspective_matte.svg', alt: 'صاروخ', label: 'الأفكار الإبداعية' },
    { src: '/images/icons/Paints_perspective_matte.svg', alt: 'باليت ألوان', label: 'الألوان والفن' },
    { src: '/images/icons/Camera_perspective_matte.svg', alt: 'كاميرا', label: 'التصوير البصري' },
    { src: '/images/icons/Video_camera_perspective_matte.svg', alt: 'كاميرا فيديو', label: 'الموشن والفيديو' },
  ],
}

export const DEFAULT_HERO: Record<Locale, HeroContent> = {
  en: {
    greetingPrefix: "Hey, I'm",
    name: 'Marawan Elbehery',
    titleLine1: 'graphic',
    titleLine2: 'designer & artist',
    primaryCtaLabel: 'Explore my work',
    primaryCtaHref: '#work',
    secondaryCtaLabel: "Let's collaborate",
    secondaryCtaHref: '#contact',
    baseImageUrl: '/images/hero-layer-1.png',
    revealImageUrl: '/images/hero-layer-2.png',
    icons: DEFAULT_ICONS.en,
  },
  ar: {
    greetingPrefix: 'أهلاً، أنا',
    name: 'مروان البحيري',
    titleLine1: 'مصمم جرافيك',
    titleLine2: 'وفنان بصري',
    primaryCtaLabel: 'استكشف أعمالي',
    primaryCtaHref: '#work',
    secondaryCtaLabel: 'لنعمل معاً',
    secondaryCtaHref: '#contact',
    baseImageUrl: '/images/hero-layer-1.png',
    revealImageUrl: '/images/hero-layer-2.png',
    icons: DEFAULT_ICONS.ar,
  },
}

export const DEFAULT_ABOUT: Record<Locale, AboutContent> = {
  en: {
    eyebrow: 'About me',
    headingAccent: 'the studio behind the visuals',
    manifesto:
      'I am a creative art student turning raw sketches, sharp typography, and tactile visual experiments into graphic work people actually feel.',
    bio: 'Between art school studio critiques and late-night Illustrator artboards, I love mixing hand-crafted imperfections with clean modern graphic systems. Every poster, brand mark, and 3D experiment starts with curiosity — and a sketchbook that never stays blank for long.',
    locationLabel: 'Based in Egypt',
    availabilityLabel: 'Open for creative projects',
    disciplines: [
      {
        title: 'Brand & Visual Identity',
        summary: 'Distinctive visual worlds, bold marks, and cohesive design systems.',
        tools: 'Illustrator · Figma · Print',
      },
      {
        title: 'Poster & Editorial Design',
        summary: 'Expressive typography, rhythmic grids, and tactile print layouts.',
        tools: 'InDesign · Typography · Layout',
      },
      {
        title: 'Illustration & Mixed Media',
        summary: 'Blending analog ink, brush textures, and crisp digital craft.',
        tools: 'Photoshop · Procreate · Ink',
      },
      {
        title: 'Motion & 3D Play',
        summary: 'Bringing static graphic concepts to life with depth and movement.',
        tools: 'Blender · After Effects · Web',
      },
    ],
    studioCards: [
      {
        tag: '01 · Portrait',
        title: 'Off-screen mindset',
        caption: 'Always sketching ideas before touching a screen.',
        imageUrl: '/images/hero-layer-2.png',
        tone: 'green',
      },
      {
        tag: '02 · Medium',
        title: 'Brush meets pixel',
        caption: 'Combining raw paint texture with sharp vector precision.',
        imageUrl: '/images/icons/Brush_perspective_matte.svg',
        tone: 'light',
      },
      {
        tag: '03 · Typography',
        title: 'Type has a voice',
        caption: 'Letters are never filler — they set the mood of the room.',
        imageUrl: '/images/icons/Text_perspective_matte.svg',
        tone: 'dark',
      },
      {
        tag: '04 · Vision',
        title: 'Made to stand out',
        caption: 'Experimental posters, playful 3D, and zero boring templates.',
        imageUrl: '/images/icons/Paints_perspective_matte.svg',
        tone: 'light',
      },
    ],
  },
  ar: {
    eyebrow: 'من أنا',
    headingAccent: 'الستوديو خلف كل فكرة',
    manifesto:
      'أنا طالب فنون ومصمم جرافيك أحوّل الاسكتشات العفوية والخطوط الجريئة والتجارب البصرية إلى تصاميم تترك أثراً حقيقياً في الذاكرة.',
    bio: 'بين جلسات الرسم في كلية الفنون وساعات التصميم المتأخرة، أعشق الدمج بين اللمسة اليدوية العفوية والأنظمة البصرية الحديثة. كل بوستر وهوية بصرية وتجربة ثلاثية الأبعاد تبدأ بفضول فني ودفتر اسكتش لا يهدأ.',
    locationLabel: 'مقيم في مصر',
    availabilityLabel: 'متاح للمشاريع الإبداعية',
    disciplines: [
      {
        title: 'الهوية البصرية والعلامات',
        summary: 'بناء عوالم بصرية متفردة وشعارات جريئة وأنظمة تصميم متماسكة.',
        tools: 'Illustrator · Figma · طباعة',
      },
      {
        title: 'تصميم البوسترات والمطبوعات',
        summary: 'تايبوغرافي معبّر وشبكات بصرية إيقاعية وتكوينات فنية لافتة.',
        tools: 'InDesign · تايبوغرافي · تخطيط',
      },
      {
        title: 'الرسم والوسائط المختلطة',
        summary: 'مزج خامات الحبر والفرشاة اليدوية مع الدقة الرقمية الحديثة.',
        tools: 'Photoshop · Procreate · حبر',
      },
      {
        title: 'الموشن والتجارب ثلاثية الأبعاد',
        summary: 'إحياء التصاميم الجرافيكية بالعمق والحركة والتفاعل البصري.',
        tools: 'Blender · After Effects · ويب',
      },
    ],
    studioCards: [
      {
        tag: '01 · البورتريه',
        title: 'البداية على الورق',
        caption: 'كل فكرة قوية تبدأ بخطوط سريعة قبل فتح أي برنامج.',
        imageUrl: '/images/hero-layer-2.png',
        tone: 'green',
      },
      {
        tag: '02 · الخامة',
        title: 'الفرشاة تلتقي بالبكسل',
        caption: 'أمزج ملمس الألوان اليدوية مع دقة التصميم الرقمي.',
        imageUrl: '/images/icons/Brush_perspective_matte.svg',
        tone: 'light',
      },
      {
        tag: '03 · الخطوط',
        title: 'للحروف صوت وشخصية',
        caption: 'التايبوغرافي ليس مجرد نص، بل هو روح التصميم.',
        imageUrl: '/images/icons/Text_perspective_matte.svg',
        tone: 'dark',
      },
      {
        tag: '04 · الرؤية',
        title: 'تصميم لا يشبه القوالب',
        caption: 'بوسترات تجريبية وأفكار جريئة بعيداً عن التكرار.',
        imageUrl: '/images/icons/Paints_perspective_matte.svg',
        tone: 'light',
      },
    ],
  },
}

export const PROJECT_CATEGORY_LABELS: Record<Locale, Record<'all' | ProjectCategory, string>> = {
  en: {
    all: 'All work',
    branding: 'Branding',
    posters: 'Posters',
    illustration: 'Illustration',
    motion3d: '3D & Motion',
  },
  ar: {
    all: 'كل الأعمال',
    branding: 'هوية بصرية',
    posters: 'بوسترات',
    illustration: 'رسم وتوضيح',
    motion3d: 'ثلاثي الأبعاد',
  },
}

export const DEFAULT_PROJECTS: Record<Locale, ProjectItem[]> = {
  en: [
    {
      id: 'kinetic-type-identity',
      slug: 'kinetic-type-identity',
      title: 'Kinetic Type Studio',
      category: 'branding',
      year: '2026',
      featured: true,
      summary:
        'Modular visual identity and expressive typographic system built for an independent contemporary art collective.',
      role: 'Visual Identity & Type System',
      client: 'Nawa Art Space',
      coverUrl: '/images/projects/project-01.svg',
      tags: ['Identity', 'Typography', 'Print'],
    },
    {
      id: 'cairo-noise-posters',
      slug: 'cairo-noise-posters',
      title: 'Cairo Noise Series',
      category: 'posters',
      year: '2026',
      featured: false,
      summary:
        'A rhythm-driven series of 8 silkscreen posters capturing underground music energy through Swiss grids and green ink.',
      role: 'Poster Art Direction',
      client: 'Independent Exhibition',
      coverUrl: '/images/projects/project-02.svg',
      tags: ['Silkscreen', 'Editorial', 'Grid'],
    },
    {
      id: 'ink-and-form',
      slug: 'ink-and-form',
      title: 'Ink & Form Studies',
      category: 'illustration',
      year: '2025',
      featured: false,
      summary:
        'Experimental mixed-media illustration series fusing hand-brushed India ink gestures with sharp geometric cutouts.',
      role: 'Mixed-Media Illustration',
      client: 'Fine Arts Thesis',
      coverUrl: '/images/projects/project-03.svg',
      tags: ['Illustration', 'Brushwork', 'Zine'],
    },
    {
      id: 'orbital-play-3d',
      slug: 'orbital-play-3d',
      title: 'Orbital Play 3D',
      category: 'motion3d',
      year: '2026',
      featured: true,
      summary:
        'Playful sculptural 3D studies exploring matte botanical pigments, glass refraction, and kinetic orbital loops.',
      role: '3D Direction & Motion',
      client: 'Personal Playground',
      coverUrl: '/images/projects/project-04.svg',
      tags: ['Blender', '3D Art', 'Motion'],
    },
    {
      id: 'zine-issue-04',
      slug: 'zine-issue-04',
      title: 'Raw Paper Zine 04',
      category: 'posters',
      year: '2025',
      featured: false,
      summary:
        '48-page tactile editorial publication documenting young visual artists, risograph spreads, and raw sketchbook pages.',
      role: 'Editorial & Print Design',
      client: 'Student Press',
      coverUrl: '/images/projects/project-05.svg',
      tags: ['Editorial', 'Risograph', 'Book'],
    },
    {
      id: 'verve-mono-brand',
      slug: 'verve-mono-brand',
      title: 'Verve Mono System',
      category: 'branding',
      year: '2025',
      featured: true,
      summary:
        'Crisp monochrome-and-emerald packaging, signage, and digital identity for a specialty design bookstore & cafe.',
      role: 'Brand & Packaging Design',
      client: 'Verve Books',
      coverUrl: '/images/projects/project-06.svg',
      tags: ['Branding', 'Packaging', 'Signage'],
    },
  ],
  ar: [
    {
      id: 'kinetic-type-identity',
      slug: 'kinetic-type-identity',
      title: 'هوية ستوديو كينتيك',
      category: 'branding',
      year: '2026',
      featured: true,
      summary:
        'هوية بصرية مرنة ونظام تايبوغرافي معبّر صُمم لمساحة فنون معاصرة ومعارض تصميم مستقلة.',
      role: 'هوية بصرية وتايبوغرافي',
      client: 'مساحة نوى الفنية',
      coverUrl: '/images/projects/project-01.svg',
      tags: ['هوية بصرية', 'تايبوغرافي', 'مطبوعات'],
    },
    {
      id: 'cairo-noise-posters',
      slug: 'cairo-noise-posters',
      title: 'سلسلة بوسترات إيقاع القاهرة',
      category: 'posters',
      year: '2026',
      featured: false,
      summary:
        'مجموعة من 8 بوسترات طباعة سلك سكرين تجسد طاقة الموسيقى المستقلة عبر شبكات جرافيكية وحبر أخضر جريء.',
      role: 'إخراج فني وبوسترات',
      client: 'معرض فني مستقل',
      coverUrl: '/images/projects/project-02.svg',
      tags: ['بوسترات', 'طباعة', 'شبكات'],
    },
    {
      id: 'ink-and-form',
      slug: 'ink-and-form',
      title: 'دراسات الحبر والشكل',
      category: 'illustration',
      year: '2025',
      featured: false,
      summary:
        'سلسلة رسوم تجريبية بوسائط مختلطة تمزج ضربات الحبر اليدوية العفوية مع التكوينات الهندسية الحادة.',
      role: 'رسم ووسائط مختلطة',
      client: 'مشروع كلية الفنون',
      coverUrl: '/images/projects/project-03.svg',
      tags: ['رسم', 'فرشاة وحبر', 'فنون'],
    },
    {
      id: 'orbital-play-3d',
      slug: 'orbital-play-3d',
      title: 'تجارب مدارات ثلاثية الأبعاد',
      category: 'motion3d',
      year: '2026',
      featured: true,
      summary:
        'منحوتات رقمية وتجارب حركة ثلاثية الأبعاد تستكشف خامات الزجاج والألوان المطفيّة والحركة المدارية.',
      role: 'إخراج ثلاثي الأبعاد وموشن',
      client: 'معمل التجارب الشخصية',
      coverUrl: '/images/projects/project-04.svg',
      tags: ['Blender', 'ثلاثي الأبعاد', 'موشن'],
    },
    {
      id: 'zine-issue-04',
      slug: 'zine-issue-04',
      title: 'مجلة ورق خام — العدد 04',
      category: 'posters',
      year: '2025',
      featured: false,
      summary:
        'إصدار مطبوع من 48 صفحة يوثّق أعمال الفنانين الشباب بتخطيطات تحريرية جريئة وصفحات اسكتش أصلية.',
      role: 'تصميم تحريري ومطبوعات',
      client: 'إصدار طلابي مستقل',
      coverUrl: '/images/projects/project-05.svg',
      tags: ['تحريري', 'طباعة فنية', 'مجلة'],
    },
    {
      id: 'verve-mono-brand',
      slug: 'verve-mono-brand',
      title: 'نظام هوية فيرف',
      category: 'branding',
      year: '2025',
      featured: true,
      summary:
        'تصميم هوية وتغليف ولافتات بصرية بأسلوب أحادي اللون مع لمسة أخضر زمردي لمكتبة تصميم ومقهى ثقافي.',
      role: 'هوية وتغليف',
      client: 'مكتبة فيرف',
      coverUrl: '/images/projects/project-06.svg',
      tags: ['علامة تجارية', 'تغليف', 'هوية'],
    },
  ],
}
