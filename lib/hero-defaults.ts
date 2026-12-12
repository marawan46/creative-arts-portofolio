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

export interface AboutSoftwareIcon {
  name: string
  iconUrl: string
}

export interface AboutStudioCard {
  tag: string
  title: string
  caption: string
  imageUrl: string
  tone: 'light' | 'green' | 'dark'
  isUploaded?: boolean
}

export interface AboutContent {
  eyebrow: string
  headingAccent: string
  manifesto: string
  bio: string
  locationLabel: string
  availabilityLabel: string
  softwareIcons: AboutSoftwareIcon[]
  studioCards: AboutStudioCard[]
}

export type ProjectCategory = 'branding' | 'posters' | 'illustration' | 'motion3d'

export type ProjectMediaKind = 'image' | 'video'

export interface ProjectProcessStep {
  title: string
  description: string
  mediaUrl: string
  mediaKind: ProjectMediaKind
}

export interface ProjectGalleryItem {
  title?: string
  caption?: string
  mediaUrl: string
  mediaKind: ProjectMediaKind
}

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
  tools: string[]
  processSteps: ProjectProcessStep[]
  gallery: ProjectGalleryItem[]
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

export interface SocialLinkItem {
  id: 'instagram' | 'behance' | 'linkedin' | 'whatsapp'
  platform: string
  handle: string
  href: string
}

export interface ContactContent {
  eyebrow: string
  headingLine1: string
  headingAccent: string
  intro: string
  email: string
  location: string
  availability: string
  projectTypes: string[]
  socials: SocialLinkItem[]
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
    softwareIcons: [],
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
    softwareIcons: [],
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
      tools: ['Illustrator', 'InDesign', 'After Effects', 'Figma'],
      processSteps: [
        {
          title: 'Sketching the Grid',
          description:
            'Explored modular letter proportions on paper, testing how bold geometric ink strokes lock together like exhibition architecture.',
          mediaUrl: '/images/projects/project-02.svg',
          mediaKind: 'image',
        },
        {
          title: 'Type & Contrast System',
          description:
            'Paired razor-sharp monochrome grotesques with a single vivid studio green accent to give posters instant wall presence.',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
        {
          title: 'Print & Exhibition Rollout',
          description:
            'Extended the identity into street posters, catalog covers, signage, and kinetic motion titles for the opening night.',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'Poster Application',
          caption: 'Large-format exhibition announcement print',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'Identity Grid',
          caption: 'Modular composition system across print & digital',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['Illustrator', 'Photoshop', 'Silkscreen Print'],
      processSteps: [
        {
          title: 'Rhythm & Sound Studies',
          description:
            'Translated live percussive beats into repeating line weights and tight Swiss typographic columns.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'Halftone & Ink Layers',
          description:
            'Separated artwork into two high-contrast ink plates—matte carbon black and overprinted studio green.',
          mediaUrl: '/images/projects/project-03.svg',
          mediaKind: 'image',
        },
        {
          title: 'Final Silkscreen Edition',
          description:
            'Pulled a numbered edition of 50 heavyweight cotton prints capturing natural grain and crisp overprint edges.',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'Main Poster Plate',
          caption: 'Two-color screenprint composition',
          mediaUrl: '/images/projects/project-02.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['India Ink', 'Procreate', 'Photoshop'],
      processSteps: [
        {
          title: 'Analog Brush Experiments',
          description:
            'Started off-screen with wide flat brushes and raw India ink on cold-pressed paper to capture uncontrolled organic energy.',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
        {
          title: 'Digital Cutout Composition',
          description:
            'Scanned high-resolution strokes and sliced them against clean geometric planes to create visual tension.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'Exhibition Plates',
          description:
            'Compiled the final twelve illustrations into a limited-edition visual zine and framed gallery sequence.',
          mediaUrl: '/images/projects/project-04.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'Mixed-Media Plate 01',
          caption: 'Brushed ink meets vector geometry',
          mediaUrl: '/images/projects/project-03.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['Blender', 'After Effects', 'Photoshop'],
      processSteps: [
        {
          title: 'Clay Sculpt & Blocking',
          description:
            'Built simple balanced primitives in Blender, focusing purely on silhouette, negative space, and orbital tension.',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
        {
          title: 'Material & Studio Lighting',
          description:
            'Dialed in soft matte ceramic shaders paired with translucent emerald glass and crisp studio rim lights.',
          mediaUrl: '/images/projects/project-02.svg',
          mediaKind: 'image',
        },
        {
          title: 'Kinetic Loops & Stills',
          description:
            'Animated seamless 6-second loops and rendered print-ready hero stills for exhibition projection.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'Hero Sculptural Render',
          caption: 'Studio lighting and orbital composition',
          mediaUrl: '/images/projects/project-04.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['InDesign', 'Photoshop', 'Risograph Print'],
      processSteps: [
        {
          title: 'Editorial Pacing & Flatplan',
          description:
            'Mapped all 48 pages by hand to balance quiet negative-space spreads against dense, energetic visual collages.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'Risograph Color Separation',
          description:
            'Prepared custom duotone channels using soy-based green and black drums on uncoated recycled stock.',
          mediaUrl: '/images/projects/project-03.svg',
          mediaKind: 'image',
        },
        {
          title: 'Binding & Final Issue',
          description:
            'Hand-stitched the launch run with exposed thread spines and fold-out centerfold posters.',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'Cover & Spread Preview',
          caption: 'Uncoated tactile print edition',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['Illustrator', 'Figma', 'Photoshop', 'Blender'],
      processSteps: [
        {
          title: 'Wordmark & Monogram',
          description:
            'Crafted a clean geometric wordmark designed to stamp effortlessly onto paper bags, bookmarks, and coffee cups.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'Packaging & Print Tactility',
          description:
            'Built a monochrome packaging kit where every touchpoint relies on sharp typography and a single emerald seal.',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
        {
          title: 'Wayfinding & Launch',
          description:
            'Applied the visual language to storefront signage, reading room posters, and launch collateral.',
          mediaUrl: '/images/projects/project-02.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'Identity Showcase',
          caption: 'Monochrome packaging & spatial system',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['Illustrator', 'InDesign', 'After Effects', 'Figma'],
      processSteps: [
        {
          title: 'اسكتشات الشبكة البصرية',
          description:
            'بدأت التجربة على الورق باستكشاف نسب الحروف الهندسية وكيف تترابط معاً كعمارة بصرية للمعارض.',
          mediaUrl: '/images/projects/project-02.svg',
          mediaKind: 'image',
        },
        {
          title: 'نظام الخطوط والتباين',
          description:
            'مزجت خطوطاً أحادية اللون حادة مع لمسة أخضر ستوديو واحدة لمنح البوسترات حضوراً فورياً.',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
        {
          title: 'تطبيقات الطباعة والمعرض',
          description:
            'تم توسيع الهوية لتشمل بوسترات الشارع وأغلفة الكتالوج واللافتات ومقدمات الموشن لليلة الافتتاح.',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'بوستر المعرض الرئيسي',
          caption: 'تصميم طباعة كبير الحجم للإعلان عن المعرض',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'شبكة الهوية',
          caption: 'نظام تكوين مرن للطباعة والوسائط الرقمية',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['Illustrator', 'Photoshop', 'طباعة سلك سكرين'],
      processSteps: [
        {
          title: 'دراسة الإيقاع البصري',
          description:
            'ترجمت إيقاعات الموسيقى الحية إلى سماكات خطوط متكررة وأعمدة تايبوغرافي محكمة.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'فصل طبقات الحبر',
          description:
            'تم فصل التصميم إلى طبقتين عاليتي التباين: أسود فحمي مطفي وأخضر ستوديو متداخل.',
          mediaUrl: '/images/projects/project-03.svg',
          mediaKind: 'image',
        },
        {
          title: 'الإصدار المطبوع النهائي',
          description:
            'طباعة إصدار محدود ومرقم من 50 نسخة على ورق قطني فاخر لإبراز ملمس الحبر الطبيعي.',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'البوستر الرئيسي',
          caption: 'تكوين طباعة سلك سكرين بلونين',
          mediaUrl: '/images/projects/project-02.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['حبر يدوي', 'Procreate', 'Photoshop'],
      processSteps: [
        {
          title: 'تجارب الفرشاة والحبر',
          description:
            'بدأت العمل خارج الشاشة بفرشاة عريضة وحبر أسود على ورق خشن لالتقاط طاقة تلقائية حقيقية.',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
        {
          title: 'التكوين والقص الرقمي',
          description:
            'قمت بمسح الضربات اليدوية بدقة عالية ودمجها مع مساحات هندسية حادة لصناعة تباين بصري قوي.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'لوحات العرض النهائية',
          description:
            'تجميع اللوحات الاثنتي عشرة النهائية في كتيب فني محدود وسلسلة لوحات جاهزة للمعرض.',
          mediaUrl: '/images/projects/project-04.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'لوحة الوسائط المختلطة 01',
          caption: 'تلاقي ضربات الحبر مع الهندسة الرقمية',
          mediaUrl: '/images/projects/project-03.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['Blender', 'After Effects', 'Photoshop'],
      processSteps: [
        {
          title: 'النحت وبناء الكتل',
          description:
            'بناء أشكال متوازنة في Blender مع التركيز الكامل على الكتلة والفراغ السلبي والتكوين.',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
        {
          title: 'الخامات وإضاءة الاستوديو',
          description:
            'تطوير خامات سيراميك مطفيّة مع زجاج زمردي شفاف وإضاءة حواف دقيقة تبرز التفاصيل.',
          mediaUrl: '/images/projects/project-02.svg',
          mediaKind: 'image',
        },
        {
          title: 'الحركة واللقطات النهائية',
          description:
            'تحريك حلقات مدارية سلسة وإخراج لقطات عالية الدقة جاهزة للعرض والطباعة.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'اللقطة النحتية الرئيسية',
          caption: 'إضاءة استوديو وتكوين مداري ثلاثي الأبعاد',
          mediaUrl: '/images/projects/project-04.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['InDesign', 'Photoshop', 'طباعة ريسوغراف'],
      processSteps: [
        {
          title: 'تخطيط الصفحات والإيقاع',
          description:
            'رسم خريطة الصفحات الـ48 يدوياً للموازنة بين المساحات الهادئة وصفحات الكولاج المليئة بالحركة.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'فصل ألوان الريسوغراف',
          description:
            'تجهيز قنوات لونية ثنائية بالأسود والأخضر على ورق معاد تدويره غير مصقول.',
          mediaUrl: '/images/projects/project-03.svg',
          mediaKind: 'image',
        },
        {
          title: 'التجليد والإصدار النهائي',
          description:
            'تجليد يدوي بخيوط ظاهرة مع بوستر مطوي في منتصف العدد لإطلاق الإصدار.',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'الغلاف وصفحات العدد',
          caption: 'إصدار مطبوع بخامة ورقية طبيعية',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
      ],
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
      tools: ['Illustrator', 'Figma', 'Photoshop', 'Blender'],
      processSteps: [
        {
          title: 'تصميم الشعار والرمز',
          description:
            'ابتكار شعار نصي هندسي نظيف يسهل طباعته وختمه على الأكياس الورقية وفواصل الكتب والأكواب.',
          mediaUrl: '/images/projects/project-01.svg',
          mediaKind: 'image',
        },
        {
          title: 'التغليف والخامات المطبوعة',
          description:
            'تطوير حزمة تغليف أحادية اللون تعتمد على التايبوغرافي الدقيق وختم أخضر مميز.',
          mediaUrl: '/images/projects/project-05.svg',
          mediaKind: 'image',
        },
        {
          title: 'اللافتات وتجربة المكان',
          description:
            'تطبيق النظام البصري على واجهة المكتبة وبوسترات قاعة القراءة ومطبوعات الافتتاح.',
          mediaUrl: '/images/projects/project-02.svg',
          mediaKind: 'image',
        },
      ],
      gallery: [
        {
          title: 'عرض نظام الهوية',
          caption: 'تغليف أحادي اللون وتوجيه مكاني',
          mediaUrl: '/images/projects/project-06.svg',
          mediaKind: 'image',
        },
      ],
    },
  ],
}

export const DEFAULT_CONTACT: Record<Locale, ContactContent> = {
  en: {
    eyebrow: 'SEC. 04 // STUDIO BRIEF',
    headingLine1: "let's design",
    headingAccent: 'your space',
    intro:
      'Have an interior space, 3D visualization, or creative art commission in mind? Share the essentials of your brief below and let us shape something memorable.',
    email: 'hello@marawanelbehery.studio',
    location: 'Cairo, Egypt · Available Worldwide',
    availability: 'Open for interior & design commissions',
    projectTypes: [
      'Interior Design',
      '3D Visualization',
      'Spatial Art',
      'Brand & Visuals',
    ],
    socials: [
      {
        id: 'instagram',
        platform: 'Instagram',
        handle: '@',
        href: 'https://instagram.com',
      },
      {
        id: 'behance',
        platform: 'Behance',
        handle: 'behance.net/',
        href: 'https://behance.net',
      },
      {
        id: 'linkedin',
        platform: 'LinkedIn',
        handle: 'in/',
        href: 'https://linkedin.com',
      },
      {
        id: 'whatsapp',
        platform: 'WhatsApp',
        handle: 'Direct studio inquiry',
        href: 'https://wa.me/',
      },
    ],
  },
  ar: {
    eyebrow: 'القسم 04 // موجز مشروع جديد',
    headingLine1: 'لنصمم معاً',
    headingAccent: 'مساحتك القادمة',
    intro:
      'لديك مساحة داخلية أو تصور ثلاثي الأبعاد أو مشروع فني تود تنفيذه؟ شاركني تفاصيل فكرتك باختصار ولنحوّلها إلى واقع متقن.',
    email: 'hello@marawanelbehery.studio',
    location: 'القاهرة، مصر · متاح للمشاريع عالمياً',
    availability: 'متاح لمشاريع التصميم الداخلي والفنون',
    projectTypes: [
      'تصميم داخلي',
      'إظهار ثلاثي الأبعاد',
      'توجيه مكاني وفني',
      'هوية وبصريات',
    ],
    socials: [
      {
        id: 'instagram',
        platform: 'إنستغرام',
        handle: '@#',
        href: 'https://instagram.com',
      },
      {
        id: 'behance',
        platform: 'بيهانس',
        handle: 'behance.net/#',
        href: 'https://behance.net',
      },
      {
        id: 'linkedin',
        platform: 'لينكدإن',
        handle: 'in/#',
        href: 'https://linkedin.com',
      },
      {
        id: 'whatsapp',
        platform: 'واتساب',
        handle: 'تواصل مباشر مع الاستوديو',
        href: 'https://wa.me/',
      },
    ],
  },
}
