# Abi's Den

A one-page site: a welcome header with photos, a one-to-one call enquiry form and a machine repair enquiry form. Both forms email abi@abisden.co.uk through [Resend](https://resend.com).

Built with Astro and hosted on Vercel. The page is static. Only `/api/enquiry` runs on the server.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build
```

## Environment variables

Set these in Vercel (Project → Settings → Environment Variables) and in a local `.env`:

| Name | What it is |
| --- | --- |
| `RESEND_API_KEY` | API key from resend.com → API Keys |
| `CONTACT_FROM_EMAIL` | The address emails are sent from, e.g. `forms@abisden.co.uk`. Its domain must be verified in Resend → Domains. |

The recipient (`abi@abisden.co.uk`) is set in [src/pages/api/enquiry.ts](src/pages/api/enquiry.ts).

## Where things are

- [src/pages/index.astro](src/pages/index.astro): all the page text and layout
- [src/components/EnquiryForm.astro](src/components/EnquiryForm.astro): the form fields for both forms
- [src/site.ts](src/site.ts): email address and YouTube link
- [src/styles.css](src/styles.css): colours, fonts and layout
- `public/photos/`: the photos. To swap one, replace the file with the same name, or change the path in `index.astro`.

## Old site

The previous Astro + Sanity site is kept in `_backup-old-site/` for reference. Nothing in it is built or deployed.
