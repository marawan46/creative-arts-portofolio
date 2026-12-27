import type { CollectionConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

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
          revalidateTag('projects', { expire: 0 })
          revalidatePath('/en')
          revalidatePath('/ar')
          revalidatePath('/[locale]/projects/[slug]', 'page')
        } catch {
          // Ignore outside Next.js request context
        }
      },
    ],
    afterDelete: [
      () => {
        try {
          revalidateTag('projects', { expire: 0 })
          revalidatePath('/en')
          revalidatePath('/ar')
          revalidatePath('/[locale]/projects/[slug]', 'page')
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
    {
      name: 'tools',
      type: 'array',
      maxRows: 8,
      label: { en: 'Tools Used', ar: 'الأدوات المستخدمة' },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          label: { en: 'Tool Name', ar: 'اسم الأداة' },
        },
      ],
    },
    {
      name: 'processSteps',
      type: 'array',
      label: { en: 'Process Steps', ar: 'خطوات العمل' },
      admin: {
        description: {
          en: 'Step-by-step case study slides — each step has a title, description, and an image or video.',
          ar: 'خطوات تنفيذ المشروع — كل خطوة تحتوي على عنوان ووصف وصورة أو فيديو.',
        },
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
          label: { en: 'Step Title', ar: 'عنوان الخطوة' },
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
          label: { en: 'Step Description', ar: 'وصف الخطوة' },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'media',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Step Image or Video Upload', ar: 'رفع صورة أو فيديو للخطوة' },
            },
            {
              name: 'mediaUrl',
              type: 'text',
              label: { en: 'Fallback / External Media URL', ar: 'رابط بديل للصورة أو الفيديو' },
            },
            {
              name: 'mediaType',
              type: 'select',
              defaultValue: 'auto',
              label: { en: 'Media Type', ar: 'نوع الوسائط' },
              options: [
                { label: { en: 'Auto Detect', ar: 'تلقائي' }, value: 'auto' },
                { label: { en: 'Image', ar: 'صورة' }, value: 'image' },
                { label: { en: 'Video', ar: 'فيديو' }, value: 'video' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'gallery',
      type: 'array',
      label: { en: 'Additional Images & Videos', ar: 'صور وفيديوهات إضافية' },
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
          label: { en: 'Title (optional)', ar: 'العنوان (اختياري)' },
        },
        {
          name: 'caption',
          type: 'text',
          localized: true,
          label: { en: 'Caption (optional)', ar: 'تعليق قصير (اختياري)' },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'media',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Image or Video Upload', ar: 'رفع صورة أو فيديو' },
            },
            {
              name: 'mediaUrl',
              type: 'text',
              label: { en: 'Fallback / External Media URL', ar: 'رابط بديل للصورة أو الفيديو' },
            },
            {
              name: 'mediaType',
              type: 'select',
              defaultValue: 'auto',
              label: { en: 'Media Type', ar: 'نوع الوسائط' },
              options: [
                { label: { en: 'Auto Detect', ar: 'تلقائي' }, value: 'auto' },
                { label: { en: 'Image', ar: 'صورة' }, value: 'image' },
                { label: { en: 'Video', ar: 'فيديو' }, value: 'video' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
