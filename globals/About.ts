import type { GlobalConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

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
          revalidateTag('about', { expire: 0 })
          revalidatePath('/en')
          revalidatePath('/ar')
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
      required: false,
      label: {
        en: 'Short Bio Paragraph (optional)',
        ar: 'نبذة شخصية مختصرة (اختياري)',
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
      name: 'softwareIcons',
      type: 'array',
      maxRows: 16,
      label: {
        en: 'Programs & Software Icons',
        ar: 'أيقونات البرامج التي أعمل بها',
      },
      admin: {
        description: {
          en: 'Add icons for programs you use (e.g. 3ds Max, AutoCAD, Photoshop, Blender). Leave empty to hide this slot.',
          ar: 'أضف أيقونات البرامج التي تستخدمها (مثل 3ds Max، AutoCAD، Photoshop). اتركه فارغاً لإخفاء القسم مؤقتاً.',
        },
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          label: { en: 'Program Name', ar: 'اسم البرنامج' },
        },
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: { en: 'Program Icon (PNG / SVG)', ar: 'أيقونة البرنامج (PNG / SVG)' },
        },
      ],
    },
    {
      name: 'studioCards',
      type: 'array',
      maxRows: 10,
      label: {
        en: 'About Background Marquee Images',
        ar: 'صور الخلفية المتحركة لقسم من أنا',
      },
      admin: {
        description: {
          en: 'Upload images here to display in the About diagonal marquee wall. If empty, project covers are used automatically.',
          ar: 'ارفع الصور هنا لتظهر في الخلفية المتحركة لقسم من أنا. إذا تُركت فارغة يتم استخدام أغلفة المشاريع تلقائياً.',
        },
      },
      fields: [
        {
          name: 'tag',
          type: 'text',
          localized: true,
          required: false,
          label: { en: 'Label / Tag (optional)', ar: 'الوسم (اختياري)' },
        },
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
          label: { en: 'Image Title / Alt', ar: 'عنوان الصورة' },
        },
        {
          name: 'caption',
          type: 'text',
          localized: true,
          required: false,
          label: { en: 'Note (optional)', ar: 'ملاحظة قصيرة (اختياري)' },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Marquee Image Upload', ar: 'رفع صورة للخلفية' },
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
