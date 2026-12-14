import { defineContentConfig, defineCollection } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: {
        include: '**/*.md',
        prefix: 'blog',
      },
      schema: z.object({
        date: z.string(),
        publish: z.boolean(),
      })
    })
  }
})

