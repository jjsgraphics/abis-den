import type { PortableTextBlock } from '@portabletext/types';

export interface SanityImage {
  asset: { _ref: string; _type: 'reference' };
  alt?: string;
  caption?: string;
  lqip?: string;
}

export interface SanityFile {
  asset: { _ref: string; _type: 'reference'; url?: string };
}

export interface SocialLinks {
  youtube?: string;
  instagram?: string;
  tiktok?: string;
  wordpress?: string;
}

export interface SiteSettings {
  siteName: string;
  tagline?: string;
  defaultDescription?: string;
  socialLinks?: SocialLinks;
  marqueeItems?: string[];
  footerBlurb?: string;
}

export interface HomePage {
  heroEyebrow?: string;
  heroTitlePrefix?: string;
  heroTitleScript?: string;
  heroTitleSuffix?: string;
  heroSubtitle?: string;
  heroImages?: SanityImage[];
  primaryCtaLabel?: string;
  primaryCtaUrl?: string;
  secondaryCtaLabel?: string;
  secondaryCtaUrl?: string;
  featuredProjectsHeading?: string;
  featuredProjects?: Project[];
  aboutQuote?: string;
  aboutTeaser?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface AboutPage {
  eyebrow?: string;
  title?: string;
  photo?: SanityImage;
  body?: PortableTextBlock[];
  seoTitle?: string;
  seoDescription?: string;
}

export interface ClassType {
  _key?: string;
  title: string;
  description: string;
  duration?: string;
  format?: string;
  level?: string;
}

export interface ClassesPage {
  eyebrow?: string;
  title?: string;
  intro?: string;
  classes?: ClassType[];
  formHeading?: string;
  formIntro?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface SupportPage {
  eyebrow?: string;
  title?: string;
  intro?: string;
  pricingNote?: string;
  features?: string[];
  body?: PortableTextBlock[];
  seoTitle?: string;
  seoDescription?: string;
}

export interface ContactPage {
  eyebrow?: string;
  title?: string;
  intro?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface DownloadFile {
  _key?: string;
  label: string;
  description?: string;
  file: SanityFile;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  category?: string;
  difficulty?: string;
  excerpt?: string;
  publishedAt?: string;
  cardImage?: SanityImage;
  body?: PortableTextBlock[];
  gallery?: SanityImage[];
  downloads?: DownloadFile[];
  youtubeUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
}
