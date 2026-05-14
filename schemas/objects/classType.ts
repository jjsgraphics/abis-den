import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'classType',
  title: 'Class type',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Class name',
      type: 'string',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g. "4 weeks", "1 day", "2 hours"',
    }),
    defineField({
      name: 'format',
      title: 'Format',
      type: 'string',
      description: 'e.g. "In-person", "Online", "Online or IRL"',
    }),
    defineField({
      name: 'level',
      title: 'Level / location',
      type: 'string',
      description: 'e.g. "Stockport", "Beginner+", "Intermediate"',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      duration: 'duration',
      format: 'format',
    },
    prepare: ({ title, duration, format }) => ({
      title,
      subtitle: [duration, format].filter(Boolean).join(' · '),
    }),
  },
});
