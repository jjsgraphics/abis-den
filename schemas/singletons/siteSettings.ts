import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({
      name: 'siteName',
      title: 'Site name',
      type: 'string',
      initialValue: "Abi's Den",
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Default tagline (used in meta tags)',
      type: 'string',
      initialValue: 'Sewing made simple, not dumbed down.',
    }),
    defineField({
      name: 'defaultDescription',
      title: 'Default meta description',
      type: 'text',
      rows: 2,
      description: 'Used on pages without their own description, and as a fallback in search results.',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'object',
      fields: [
        { name: 'youtube', title: 'YouTube URL', type: 'url' },
        { name: 'instagram', title: 'Instagram URL', type: 'url' },
        { name: 'tiktok', title: 'TikTok URL', type: 'url' },
        { name: 'wordpress', title: 'WordPress / blog URL', type: 'url' },
      ],
    }),
    defineField({
      name: 'marqueeItems',
      title: 'Marquee strip items',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Short phrases that scroll across the strip near the footer.',
      initialValue: [
        'Sergers',
        'Hand sewing',
        'Free patterns',
        '1-to-1 help',
        'Beginner-friendly',
        'New tutorials Tuesdays',
      ],
    }),
    defineField({
      name: 'footerBlurb',
      title: 'Footer blurb',
      type: 'text',
      rows: 2,
      initialValue:
        'Sewing made simple, not dumbed down. Tutorials, classes and 1-to-1 help for sewists of every level.',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Site settings' }),
  },
});
