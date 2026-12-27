import type { GlobalConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

export const Contact: GlobalConfig = {
  slug: 'contact',
  label: {
    en: 'Contact & Social Links',
    ar: 'التواصل والروابط الاجتماعية',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidateTag('contact', { expire: 0 })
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
          name: 'headingLine1',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: "let's design",
          label: { en: 'Headline Main', ar: 'العنوان الرئيسي' },
        },
        {
          name: 'headingAccent',
          type: 'text',
          localized: true,
          required: true,
          defaultValue: 'your space',
          label: { en: 'Headline Script Accent', ar: 'العنوان الفني الملون' },
        },
      ],
    },
    {
      name: 'intro',
      type: 'textarea',
      localized: true,
      required: true,
      label: { en: 'Short Intro Text', ar: 'نص تعريفي قصير' },
    },
    {
      name: 'email',
      type: 'text',
      required: true,
      defaultValue: 'hello@marawanelbehery.studio',
      label: { en: 'Contact Email Address', ar: 'البريد الإلكتروني للتواصل' },
    },
    {
      name: 'socials',
      type: 'array',
      maxRows: 6,
      label: { en: 'Social & Direct Links', ar: 'روابط التواصل الاجتماعي' },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'platformId',
              type: 'select',
              required: true,
              defaultValue: 'instagram',
              label: { en: 'Icon / Platform', ar: 'الأيقونة / المنصة' },
              options: [
                { label: 'Instagram', value: 'instagram' },
                { label: 'Behance', value: 'behance' },
                { label: 'WhatsApp', value: 'whatsapp' },
                { label: 'LinkedIn', value: 'linkedin' },
              ],
            },
            {
              name: 'platform',
              type: 'text',
              localized: true,
              required: true,
              label: { en: 'Display Label', ar: 'الاسم الظاهر' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'handle',
              type: 'text',
              localized: true,
              required: true,
              label: { en: 'Handle / Subtitle', ar: 'المعرّف أو الرقم' },
            },
            {
              name: 'href',
              type: 'text',
              required: true,
              label: { en: 'URL (https://...)', ar: 'الرابط (https://...)' },
            },
          ],
        },
      ],
    },
  ],
}
