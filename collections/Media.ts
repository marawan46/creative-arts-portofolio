import type { CollectionConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

const revalidateMediaConsumers = () => {
  try {
    revalidateTag('hero', { expire: 0 })
    revalidateTag('about', { expire: 0 })
    revalidateTag('projects', { expire: 0 })
    revalidatePath('/en')
    revalidatePath('/ar')
  } catch {
    // Ignore outside Next.js request context
  }
}

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateMediaConsumers],
    afterDelete: [revalidateMediaConsumers],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: {
    mimeTypes: ['image/*', 'video/*'],
    formatOptions: {
      format: 'webp',
      options: {
        quality: 82,
      },
    },
    resizeOptions: {
      width: 2400,
      withoutEnlargement: true,
    },
  },
}
