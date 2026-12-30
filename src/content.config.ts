import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    author: z.string().default('Wilfried Musanzi'),
    tags: z.array(z.string()).default([]),
    cover: z
      .object({ motif: z.enum(['await', 'year', 'difference', 'pipeline']).optional(), photo: image().optional(), socialCrop: z.enum(['center', 'top', 'attention']).default('center') })
      .optional()
  })
})

export const collections = { articles }
