import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'supportPage',
  title: '1-to-1 support page',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: '1-to-1 support',
    }),
    defineField({
      name: 'title',
      title: 'Page title',
      type: 'string',
      initialValue: "Stuck on a project? Let's chat.",
    }),
    defineField({
      name: 'intro',
      title: 'Intro paragraph',
      type: 'text',
      rows: 4,
      initialValue:
        "Book a one-off video call and we'll work through whatever's stopping you — a fitting issue, a stubborn machine, a fabric you've never used. No subscription, no fluff.",
    }),
    defineField({
      name: 'pricingNote',
      title: 'Pricing note',
      type: 'string',
      initialValue: 'Contact for pricing',
      description: 'Shown next to the booking CTA. Use "Contact for pricing" or specific pricing if you prefer.',
    }),
    defineField({
      name: 'features',
      title: 'What\'s included',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: [
        'One-off, pay-as-you-go — no subscription',
        'Bring any machine, any fabric, any question',
        'Recordings included so you can rewatch later',
        'Beginner to advanced — judgement-free zone',
      ],
    }),
    defineField({
      name: 'body',
      title: 'Longer description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Optional longer explanation. Shown below the form.',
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
    prepare: () => ({ title: '1-to-1 support page' }),
  },
});
