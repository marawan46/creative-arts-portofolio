import type { CollectionConfig } from 'payload'
import { revalidateTag } from 'next/cache'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: {
    singular: { en: 'Project', ar: 'مشروع' },
    plural: { en: 'Projects', ar: 'المشاريع' },
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'year', 'featured', 'order'],
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidateTag('projects', 'max')
        } catch {
          // Ignore outside Next.js request context
        }
      },
    ],
    afterDelete: [
      () => {
        try {
          revalidateTag('projects', 'max')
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
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
          label: { en: 'Project Title', ar: 'عنوان المشروع' },
        },
        {
          name: 'slug',
          type: 'text',
          required: true,
          unique: true,
          index: true,
          label: { en: 'URL Slug', ar: 'الرابط المختصر' },
          admin: {
            description: {
              en: 'Used for /projects/[slug] and ViewTransition matching.',
              ar: 'يُستخدم في رابط تفاصيل المشروع وانتقالات العرض.',
            },
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'category',
          type: 'select',
          required: true,
          defaultValue: 'branding',
          label: { en: 'Category', ar: 'التصنيف' },
          options: [
            { label: { en: 'Branding', ar: 'هوية بصرية' }, value: 'branding' },
            { label: { en: 'Posters', ar: 'بوسترات' }, value: 'posters' },
            { label: { en: 'Illustration', ar: 'رسم وتوضيح' }, value: 'illustration' },
            { label: { en: '3D & Motion', ar: 'ثلاثي الأبعاد وموشن' }, value: 'motion3d' },
          ],
        },
        {
          name: 'year',
          type: 'text',
          required: true,
          defaultValue: '2026',
          label: { en: 'Year', ar: 'السنة' },
        },
        {
          name: 'order',
          type: 'number',
          defaultValue: 1,
          label: { en: 'Display Order', ar: 'الترتيب' },
        },
        {
          name: 'featured',
          type: 'checkbox',
          defaultValue: false,
          label: { en: 'Featured Wide Card', ar: 'بطاقة مميزة عريضة' },
        },
      ],
    },
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
      required: true,
      label: { en: 'Short Summary', ar: 'ملخص قصير' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'role',
          type: 'text',
          localized: true,
          label: { en: 'Role / Medium', ar: 'الدور / الوسيط' },
        },
        {
          name: 'client',
          type: 'text',
          localized: true,
          label: { en: 'Client / Exhibition', ar: 'العميل / المعرض' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'coverImage',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Cover Artwork Upload', ar: 'صورة غلاف المشروع' },
        },
        {
          name: 'fallbackCover',
          type: 'text',
          label: { en: 'Fallback Cover Path', ar: 'مسار الغلاف الافتراضي' },
        },
      ],
    },
    {
      name: 'tags',
      type: 'array',
      maxRows: 4,
      label: { en: 'Tags', ar: 'الوسوم' },
      fields: [
        {
          name: 'label',
          type: 'text',
          localized: true,
          required: true,
        },
      ],
    },
  ],
}
