import type { Block } from 'payload'

export const NewsHero: Block = {
  slug: 'newsHero',
  interfaceName: 'NewsHeroBlock',
  fields: [
    {
      name: 'featuredPost',
      type: 'relationship',
      relationTo: 'posts',
      label: 'Main Featured Post (Big)',
      required: true,
    },
    {
      name: 'sidePosts',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      label: 'Side Posts (Small, max 4)',
      maxRows: 4,
    },
  ],
  labels: {
    plural: 'News Heros',
    singular: 'News Hero',
  },
}
