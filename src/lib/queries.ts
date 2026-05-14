import { sanityClient, isSanityConfigured } from './sanity';
import type {
  HomePage,
  AboutPage,
  ClassesPage,
  SupportPage,
  ContactPage,
  Project,
  SiteSettings,
} from './types';

/**
 * Wrapper around sanityClient.fetch that returns null if Sanity isn't configured
 * (e.g. during local dev before adding env vars). Pages should fall back to
 * placeholder content when this returns null.
 */
async function safeFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!isSanityConfigured) return null;
  try {
    return await sanityClient.fetch<T>(query, params);
  } catch (err) {
    console.error('[Sanity] Query failed:', err);
    return null;
  }
}

// ─────────── Site settings ───────────
export const getSiteSettings = () =>
  safeFetch<SiteSettings>(`*[_type == "siteSettings"][0]{
    siteName,
    tagline,
    defaultDescription,
    socialLinks,
    marqueeItems,
    footerBlurb
  }`);

// ─────────── Home page ───────────
export const getHomePage = () =>
  safeFetch<HomePage>(`*[_type == "homePage"][0]{
    heroEyebrow,
    heroTitlePrefix,
    heroTitleScript,
    heroTitleSuffix,
    heroSubtitle,
    heroImages[]{
      asset,
      alt,
      caption,
      "lqip": asset->metadata.lqip
    },
    primaryCtaLabel,
    primaryCtaUrl,
    secondaryCtaLabel,
    secondaryCtaUrl,
    featuredProjectsHeading,
    featuredProjects[]->{
      _id,
      title,
      "slug": slug.current,
      category,
      difficulty,
      excerpt,
      cardImage{ asset, alt, "lqip": asset->metadata.lqip }
    },
    aboutQuote,
    aboutTeaser,
    seoTitle,
    seoDescription
  }`);

// ─────────── Other pages ───────────
export const getAboutPage = () =>
  safeFetch<AboutPage>(`*[_type == "aboutPage"][0]{
    eyebrow,
    title,
    photo{ asset, alt, "lqip": asset->metadata.lqip },
    body,
    seoTitle,
    seoDescription
  }`);

export const getClassesPage = () =>
  safeFetch<ClassesPage>(`*[_type == "classesPage"][0]{
    eyebrow,
    title,
    intro,
    classes,
    formHeading,
    formIntro,
    seoTitle,
    seoDescription
  }`);

export const getSupportPage = () =>
  safeFetch<SupportPage>(`*[_type == "supportPage"][0]{
    eyebrow,
    title,
    intro,
    pricingNote,
    features,
    body,
    seoTitle,
    seoDescription
  }`);

export const getContactPage = () =>
  safeFetch<ContactPage>(`*[_type == "contactPage"][0]{
    eyebrow,
    title,
    intro,
    seoTitle,
    seoDescription
  }`);

// ─────────── Projects ───────────
export const getAllProjects = () =>
  safeFetch<Project[]>(`*[_type == "project"] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    category,
    difficulty,
    excerpt,
    publishedAt,
    cardImage{ asset, alt, "lqip": asset->metadata.lqip }
  }`);

export const getProjectBySlug = (slug: string) =>
  safeFetch<Project>(
    `*[_type == "project" && slug.current == $slug][0]{
      _id,
      title,
      "slug": slug.current,
      category,
      difficulty,
      excerpt,
      publishedAt,
      cardImage{ asset, alt, "lqip": asset->metadata.lqip },
      body,
      gallery[]{ asset, alt, "lqip": asset->metadata.lqip },
      downloads,
      youtubeUrl,
      seoTitle,
      seoDescription
    }`,
    { slug }
  );

export const getAllProjectSlugs = () =>
  safeFetch<{ slug: string }[]>(
    `*[_type == "project" && defined(slug.current)]{ "slug": slug.current }`
  );
