import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// The page is prerendered; only /api/enquiry runs as a serverless function.
export default defineConfig({
  site: 'https://abisden.co.uk',
  output: 'static',
  adapter: vercel(),
});
