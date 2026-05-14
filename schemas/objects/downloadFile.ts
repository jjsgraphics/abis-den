import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'downloadFile',
  title: 'Downloadable file',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'What visitors will see, e.g. "Pattern PDF", "Practice worksheet".',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short description (optional)',
      type: 'string',
    }),
    defineField({
      name: 'file',
      title: 'File',
      type: 'file',
      validation: (R) => R.required(),
    }),
  ],
  preview: {
    select: {
      title: 'label',
      description: 'description',
    },
    prepare: ({ title, description }) => ({
      title,
      subtitle: description,
    }),
  },
});
