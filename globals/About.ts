import type { GlobalConfig } from 'payload'
import { revalidateTag } from 'next/cache'

export const About: GlobalConfig = {
  slug: 'about',
  label: {
    en: 'About Section',
    ar: 'قسم من أنا',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidateTag('about', 'max')
        } catch {
          // Ignore outside Next.js request context
        }
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'About me',
          label: {
            en: 'Section Label',
            ar: 'عنوان القسم الفرعي',
          },
        },
        {
          name: 'headingAccent',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'the studio behind the pixels',
          label: {
            en: 'Script Accent Phrase',
            ar: 'عبارة الخط الفني',
          },
        },
      ],
    },
    {
      name: 'manifesto',
      type: 'textarea',
      localized: true,
      required: true,
      label: {
        en: 'Scroll-Reveal Manifesto Statement',
        ar: 'العبارة الإبداعية المتحركة بالتمرير',
      },
    },
    {
      name: 'bio',
      type: 'textarea',
      localized: true,
      required: true,
      label: {
        en: 'Short Bio Paragraph',
        ar: 'نبذة شخصية مختصرة',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'locationLabel',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Based in Egypt',
          label: {
            en: 'Location',
            ar: 'الموقع',
          },
        },
        {
          name: 'availabilityLabel',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'Open for creative projects',
          label: {
            en: 'Availability Status',
            ar: 'حالة التوفر',
          },
        },
      ],
    },
    {
      name: 'disciplines',
      type: 'array',
      maxRows: 5,
      label: {
        en: 'Creative Disciplines',
        ar: 'التخصصات الإبداعية',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
          label: { en: 'Discipline Title', ar: 'التخصص' },
        },
        {
          name: 'summary',
          type: 'text',
          localized: true,
          required: true,
          label: { en: 'Short Description', ar: 'وصف قصير' },
        },
        {
          name: 'tools',
          type: 'text',
          localized: true,
          label: { en: 'Tools / Medium', ar: 'الأدوات' },
        },
      ],
    },
    {
      name: 'studioCards',
      type: 'array',
      maxRows: 6,
      label: {
        en: 'Draggable Studio Polaroid Cards',
        ar: 'بطاقات الاستوديو القابلة للسحب',
      },
      fields: [
        {
          name: 'tag',
          type: 'text',
          localized: true,
          required: true,
          label: { en: 'Card Tag', ar: 'الوسم' },
        },
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
          label: { en: 'Card Title', ar: 'عنوان البطاقة' },
        },
        {
          name: 'caption',
          type: 'text',
          localized: true,
          required: true,
          label: { en: 'Card Note', ar: 'ملاحظة قصيرة' },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Custom Photo Upload (optional)', ar: 'صورة مخصصة (اختياري)' },
        },
        {
          name: 'fallbackImage',
          type: 'text',
          label: { en: 'Fallback Image Path', ar: 'مسار الصورة الافتراضي' },
        },
        {
          name: 'tone',
          type: 'select',
          defaultValue: 'light',
          options: [
            { label: 'Studio Light', value: 'light' },
            { label: 'Studio Green', value: 'green' },
            { label: 'Charcoal Ink', value: 'dark' },
          ],
        },
      ],
    },
  ],
}
