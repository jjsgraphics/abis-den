/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  readonly SANITY_PROJECT_ID: string;
  readonly SANITY_DATASET: string;
  readonly RESEND_API_KEY: string;
  readonly CONTACT_EMAIL: string;
  readonly CONTACT_FROM_EMAIL: string;
  readonly SITE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
