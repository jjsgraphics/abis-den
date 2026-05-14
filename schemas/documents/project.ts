import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  groups: [
    { name: 'card', title: 'Card', default: true },
    { name: 'page', title: 'Project page' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // Card / listing fields
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'card',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL slug',
      type: 'slug',
      group: 'card',
      options: { source: 'title', maxLength: 96 },
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'card',
      description: 'Short label, e.g. "Serger · 30 mins"',
    }),
    defineField({
      name: 'difficulty',
      title: 'Difficulty',
      type: 'string',
      group: 'card',
      options: {
        list: [
          { title: 'Beginner', value: 'Beginner' },
          { title: 'Intermediate', value: 'Intermediate' },
          { title: 'Advanced', value: 'Advanced' },
          { title: 'Reference', value: 'Reference' },
          { title: 'Kids friendly', value: 'Kids friendly' },
          { title: 'Practice', value: 'Practice' },
        ],
      },
    }),
    defineField({
      name: 'cardImage',
      title: 'Card / hero image',
      type: 'image',
      group: 'card',
      options: { hotspot: true },
      fields: [
        { name: 'alt', title: 'Alt text', type: 'string', validation: (R) => R.required() },
      ],
      description: 'Used both on the project card and as the hero image on the project page.',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Card excerpt',
      type: 'text',
      rows: 3,
      group: 'card',
      description: 'Short description shown on the project card. Aim for 1–2 sentences.',
      validation: (R) => R.max(200),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published date',
      type: 'datetime',
      group: 'card',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'featured',
      title: 'Featured?',
      type: 'boolean',
      group: 'card',
      description: 'Featured projects can be picked for the homepage.',
      initialValue: false,
    }),

    // Project page fields
    defineField({
      name: 'body',
      title: 'Project body',
      type: 'array',
      group: 'page',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
              { title: 'Code', value: 'code' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [{ name: 'href', type: 'url', title: 'URL' }],
              },
            ],
          },
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
        },
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Photo gallery',
      type: 'array',
      group: 'page',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
        },
      ],
      description: 'Optional set of additional photos shown in a grid below the body.',
    }),
    defineField({
      name: 'downloads',
      title: 'Downloadable files',
      type: 'array',
      group: 'page',
      of: [{ type: 'downloadFile' }],
      description: 'Patterns, worksheets, PDFs — files visitors can download.',
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'Related YouTube video URL',
      type: 'url',
      group: 'page',
      description: 'If this project has an accompanying video, paste the YouTube URL here.',
    }),

    // SEO
    defineField({
      name: 'seoTitle',
      title: 'SEO title',
      type: 'string',
      group: 'seo',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 3,
      group: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'cardImage',
    },
    prepare: ({ title, category, media }) => ({
      title,
      subtitle: category,
      media,
    }),
  },
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
});
