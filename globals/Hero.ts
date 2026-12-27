import type { GlobalConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

export const Hero: GlobalConfig = {
  slug: 'hero',
  label: {
    en: 'Hero Section',
    ar: 'القسم الرئيسي',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidateTag('hero', { expire: 0 })
          revalidatePath('/en')
          revalidatePath('/ar')
        } catch {
          // Ignore when invoked outside a Next.js request context (e.g. CLI seed)
        }
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'greetingPrefix',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: "Hey, I'm",
          label: {
            en: 'Greeting Prefix',
            ar: 'التحية',
          },
        },
        {
          name: 'name',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Marawan Elbehery',
          label: {
            en: 'Full Name',
            ar: 'الاسم الكامل',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'titleLine1',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'graphic',
          label: {
            en: 'Job Title — Line 1 (Display Sans)',
            ar: 'المسمى الوظيفي — السطر الأول',
          },
        },
        {
          name: 'titleLine2',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'designer & artist',
          label: {
            en: 'Job Title — Line 2 (Artistic Script)',
            ar: 'المسمى الوظيفي — السطر الثاني (خط فني)',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'primaryCtaLabel',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Explore my work',
          label: {
            en: 'Primary CTA Label',
            ar: 'نص الزر الرئيسي',
          },
        },
        {
          name: 'primaryCtaHref',
          type: 'text',
          required: true,
          defaultValue: '#work',
          label: {
            en: 'Primary CTA Link',
            ar: 'رابط الزر الرئيسي',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'secondaryCtaLabel',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: "Let's collaborate",
          label: {
            en: 'Secondary CTA Label',
            ar: 'نص الزر الثانوي',
          },
        },
        {
          name: 'secondaryCtaHref',
          type: 'text',
          required: true,
          defaultValue: '#contact',
          label: {
            en: 'Secondary CTA Link',
            ar: 'رابط الزر الثانوي',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'baseImage',
          type: 'upload',
          relationTo: 'media',
          label: {
            en: 'Base Portrait PNG (Layer 1 — Monochrome)',
            ar: 'صورة الطبقة الأولى (أبيض وأسود PNG)',
          },
          admin: {
            description: {
              en: 'Transparent PNG shown by default. Falls back to /images/hero-layer-1.png if empty.',
              ar: 'صورة PNG شفافة تظهر افتراضياً (البديل /images/hero-layer-1.png).',
            },
          },
        },
        {
          name: 'revealImage',
          type: 'upload',
          relationTo: 'media',
          label: {
            en: 'Reveal Portrait PNG (Layer 2 — Color)',
            ar: 'صورة الطبقة الثانية (ملونة PNG)',
          },
          admin: {
            description: {
              en: 'Transparent PNG revealed by brush cursor. Falls back to /images/hero-layer-2.png if empty.',
              ar: 'صورة PNG شفافة تظهر بالفرشاة (البديل /images/hero-layer-2.png).',
            },
          },
        },
      ],
    },
    {
      name: 'floatingIcons',
      type: 'array',
      maxRows: 7,
      label: {
        en: 'Floating Creative Icons (up to 7)',
        ar: 'الأيقونات الإبداعية المتحركة (حتى 7)',
      },
      admin: {
        description: {
          en: 'Customize icon labels or upload replacements. Leave empty to use the 7 built-in studio icons.',
          ar: 'خصّص أسماء الأيقونات أو ارفع بدائل. اتركه فارغاً لاستخدام الأيقونات السبع الافتراضية.',
        },
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          localized: true,
          required: true,
          label: {
            en: 'Tooltip Label',
            ar: 'اسم الأيقونة',
          },
        },
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          label: {
            en: 'Custom Icon Upload (optional)',
            ar: 'رفع أيقونة مخصصة (اختياري)',
          },
        },
        {
          name: 'fallbackPath',
          type: 'text',
          label: {
            en: 'Static Icon Path (e.g. /images/icons/Brush_perspective_matte.svg)',
            ar: 'مسار الأيقونة الثابت',
          },
        },
      ],
    },
  ],
}
