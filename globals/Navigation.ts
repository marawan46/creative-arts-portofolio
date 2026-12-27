import type { GlobalConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: {
    en: 'Navigation',
    ar: 'شريط التنقل',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidateTag('navigation', { expire: 0 })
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
      name: 'brandName',
      type: 'text',
      localized: true,
      required: true,
      defaultValue: 'MARAWAN',
      label: {
        en: 'Brand Name',
        ar: 'اسم العلامة',
      },
    },
    {
      name: 'brandTag',
      type: 'text',
      localized: true,
      defaultValue: '/ STUDIO',
      label: {
        en: 'Brand Tag',
        ar: 'وسم الاستوديو',
      },
    },
    {
      name: 'links',
      type: 'array',
      label: {
        en: 'Navigation Links',
        ar: 'روابط القائمة',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          localized: true,
          required: true,
          label: {
            en: 'Label',
            ar: 'العنوان',
          },
        },
        {
          name: 'href',
          type: 'text',
          required: true,
          label: {
            en: 'Link URL / Anchor',
            ar: 'الرابط',
          },
        },
      ],
    },
    {
      name: 'ctaLabel',
      type: 'text',
      localized: true,
      required: true,
      defaultValue: 'Say hi',
      label: {
        en: 'Header CTA Label',
        ar: 'نص زر التواصل',
      },
    },
    {
      name: 'ctaHref',
      type: 'text',
      required: true,
      defaultValue: '#contact',
      label: {
        en: 'Header CTA Link',
        ar: 'رابط زر التواصل',
      },
    },
  ],
}
