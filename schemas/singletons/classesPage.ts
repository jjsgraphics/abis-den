import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'classesPage',
  title: 'Classes page',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: 'Learn together',
    }),
    defineField({
      name: 'title',
      title: 'Page title',
      type: 'string',
      initialValue: 'Classes & workshops',
    }),
    defineField({
      name: 'intro',
      title: 'Intro paragraph',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'classes',
      title: 'Classes',
      type: 'array',
      of: [{ type: 'classType' }],
      description: 'Add as many class types as you offer. Each appears as a card on the classes page.',
    }),
    defineField({
      name: 'formHeading',
      title: 'Contact form heading',
      type: 'string',
      initialValue: 'Interested in a class?',
    }),
    defineField({
      name: 'formIntro',
      title: 'Contact form intro',
      type: 'text',
      rows: 3,
      initialValue: "Drop me a line and I'll get back to you with dates, costs and what to bring.",
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title',
      type: 'string',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Classes page' }),
  },
});
