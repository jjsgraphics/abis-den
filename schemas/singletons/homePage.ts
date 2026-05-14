import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'cta', title: 'CTAs' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // ─────────── Hero ───────────
    defineField({
      name: 'heroEyebrow',
      title: 'Eyebrow text',
      type: 'string',
      group: 'hero',
      description: 'Tiny line of text above the hero title.',
      initialValue: 'Sewing · Sergers · Free tutorials',
    }),
    defineField({
      name: 'heroTitlePrefix',
      title: 'Hero title — first part (regular)',
      type: 'string',
      group: 'hero',
      initialValue: "Sewing's",
      description: 'The part of the headline before the handwritten emphasis.',
    }),
    defineField({
      name: 'heroTitleScript',
      title: 'Hero title — middle part (handwritten emphasis)',
      type: 'string',
      group: 'hero',
      initialValue: 'not scary.',
      description: 'This part renders in the handwritten Caveat font, in teal.',
    }),
    defineField({
      name: 'heroTitleSuffix',
      title: 'Hero title — last part (regular)',
      type: 'string',
      group: 'hero',
      initialValue: 'Promise.',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero subtitle',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue:
        "A small corner of the internet for sewists who want to actually understand their machine. Beginner-friendly tutorials, free patterns, and one-to-one help when YouTube comments aren't quite enough.",
    }),
    defineField({
      name: 'heroImages',
      title: 'Hero photos (carousel)',
      type: 'array',
      group: 'hero',
      description:
        'Add multiple photos and the hero will automatically rotate through them. 1 photo = static, 2+ = carousel with auto-advance.',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              description: 'Describe the photo for screen readers and SEO.',
              validation: (R) => R.required(),
            },
            {
              name: 'caption',
              title: 'Caption (optional)',
              type: 'string',
              description: 'Short caption shown over the photo, e.g. "In the studio".',
            },
          ],
        },
      ],
      validation: (R) => R.min(1).error('Add at least one hero photo.'),
    }),

    // ─────────── CTAs ───────────
    defineField({
      name: 'primaryCtaLabel',
      title: 'Primary button label',
      type: 'string',
      group: 'cta',
      initialValue: 'Browse free projects',
    }),
    defineField({
      name: 'primaryCtaUrl',
      title: 'Primary button link',
      type: 'string',
      group: 'cta',
      initialValue: '/projects',
    }),
    defineField({
      name: 'secondaryCtaLabel',
      title: 'Secondary button label',
      type: 'string',
      group: 'cta',
      initialValue: 'See classes',
    }),
    defineField({
      name: 'secondaryCtaUrl',
      title: 'Secondary button link',
      type: 'string',
      group: 'cta',
      initialValue: '/classes',
    }),

    // ─────────── Featured projects ───────────
    defineField({
      name: 'featuredProjectsHeading',
      title: 'Featured projects heading',
      type: 'string',
      initialValue: 'Projects & tutorials',
    }),
    defineField({
      name: 'featuredProjects',
      title: 'Featured projects (shown on homepage)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'project' }] }],
      validation: (R) => R.max(6),
      description: 'Pick up to 6 projects to feature on the homepage.',
    }),

    // ─────────── About teaser ───────────
    defineField({
      name: 'aboutQuote',
      title: 'About teaser — pull quote',
      type: 'text',
      rows: 3,
      initialValue:
        "It's not always about the tension. Sometimes it's the needle, sometimes it's the fabric, sometimes you just need someone to walk through it with you.",
    }),
    defineField({
      name: 'aboutTeaser',
      title: 'About teaser — short bio paragraph',
      type: 'text',
      rows: 5,
    }),

    // ─────────── SEO ───────────
    defineField({
      name: 'seoTitle',
      title: 'SEO title (shown in browser tab and search results)',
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
    prepare: () => ({ title: 'Home page' }),
  },
});
