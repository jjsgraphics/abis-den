import { createClient, type SanityClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url/lib/browser/image-url.esm.mjs';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

const projectId =
  process.env.SANITY_PROJECT_ID ||
  process.env.PUBLIC_SANITY_PROJECT_ID ||
  import.meta.env.PUBLIC_SANITY_PROJECT_ID ||
  import.meta.env.SANITY_PROJECT_ID ||
  'placeholder';
const dataset =
  process.env.SANITY_DATASET ||
  process.env.PUBLIC_SANITY_DATASET ||
  import.meta.env.PUBLIC_SANITY_DATASET ||
  import.meta.env.SANITY_DATASET ||
  'production';
const apiVersion = '2024-10-01';

export const sanityClient: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // set to false for SSR
  perspective: 'published',
});

const builder = imageUrlBuilder(sanityClient);

/** Build a Sanity image URL with chainable transformations. */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

/** Whether Sanity is properly configured (project ID is set). */
export const isSanityConfigured = projectId !== 'placeholder';
