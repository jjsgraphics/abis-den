import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';

// Document types that should appear as singletons in the Studio sidebar
// (one document, not a list).
const SINGLETONS = [
  'siteSettings',
  'homePage',
  'aboutPage',
  'classesPage',
  'supportPage',
  'contactPage',
];

const SINGLETON_TITLES: Record<string, string> = {
  siteSettings: 'Site settings',
  homePage: 'Home page',
  aboutPage: 'About page',
  classesPage: 'Classes page',
  supportPage: '1-to-1 support page',
  contactPage: 'Contact page',
};

const sanityProjectId =
  (typeof process !== 'undefined' && process.env.SANITY_PROJECT_ID) ||
  (typeof process !== 'undefined' && process.env.PUBLIC_SANITY_PROJECT_ID) ||
  import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const sanityDataset =
  (typeof process !== 'undefined' && process.env.SANITY_DATASET) ||
  (typeof process !== 'undefined' && process.env.PUBLIC_SANITY_DATASET) ||
  import.meta.env.PUBLIC_SANITY_DATASET;

export default defineConfig({
  name: 'abis-den',
  title: "Abi's Den",
  projectId: sanityProjectId || 'placeholder',
  dataset: sanityDataset || 'production',
  basePath: '/studio',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // Singletons
            ...SINGLETONS.map((id) =>
              S.listItem()
                .title(SINGLETON_TITLES[id])
                .id(id)
                .child(S.document().schemaType(id).documentId(id))
            ),
            S.divider(),
            // Document types
            S.listItem()
              .title('Projects')
              .schemaType('project')
              .child(S.documentTypeList('project').title('Projects')),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Hide singletons from "Create new" lists — they're managed via the structure
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },

  document: {
    actions: (input, context) =>
      SINGLETONS.includes(context.schemaType)
        ? input.filter(
            ({ action }) =>
              action && !['unpublish', 'delete', 'duplicate'].includes(action)
          )
        : input,
  },
});
