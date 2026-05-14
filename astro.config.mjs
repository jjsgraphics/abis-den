import dotenv from 'dotenv';
dotenv.config();

import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || 'https://abisden.com',
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: false },
  }),
  integrations: [
    sanity({
      projectId:
        process.env.SANITY_PROJECT_ID ||
        process.env.PUBLIC_SANITY_PROJECT_ID ||
        import.meta.env.PUBLIC_SANITY_PROJECT_ID ||
        'placeholder',
      dataset:
        process.env.SANITY_DATASET ||
        process.env.PUBLIC_SANITY_DATASET ||
        import.meta.env.PUBLIC_SANITY_DATASET ||
        'production',
      useCdn: false,
      apiVersion: '2024-10-01',
      // Embed the Sanity Studio at /studio
      studioBasePath: '/studio',
    }),
    react(), // required by Sanity Studio
    tailwind({
      applyBaseStyles: false, // we use our own global.css
    }),
    sitemap(),
  ],
  vite: {
    ssr: {
      // Sanity Studio dependencies need to be SSR-bundled
      noExternal: ['@sanity/*', 'sanity', '@sanity/image-url'],
    },
  },
});
