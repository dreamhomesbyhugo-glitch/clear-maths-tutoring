# Handover: Clear Maths Tutoring website

## What this is

A one-page website for a fictional GCSE and A-level maths tutor in Newcastle upon Tyne, plus a privacy page. Built with Next.js, deployed on Vercel. Every enquiry goes to the client inbox and to the test capture endpoint.

## How the client edits it

| To change | Edit this file | Notes |
| --- | --- | --- |
| Headlines, sections, copy, reviews | `app/page.tsx` | Reviews are in the `REVIEWS` list near the top. |
| Prices and hourly rates | `lib/pricing.ts` | Change `HOURLY_RATE_GBP`. The calculator and prices table update from it. |
| Opening hours, areas served, address | `app/page.tsx` (structured data), `components/SiteFooter.tsx` | Keep the structured data in step with the footer. |
| Phone number | Search the project for `07700 900 123` and `+447700900123` | Used in the header, call bar, hero, footer, form and privacy text. |
| Privacy policy | `app/privacy/page.tsx` | Replace the fictional company details before real use. |
| Images | `public/images/` | Replace a file with the same name, or change the `src` in `app/page.tsx`. |
| Logo | `public/logo.svg` | |
| Form fields | `lib/enquiry.ts` (rules), `components/EnquireSection.tsx` (inputs) | Change both together. |

Changes are made in the code and published by pushing to GitHub. Vercel rebuilds the site automatically. There is no content management system.

## Where leads go

1. **Client inbox:** the address in `LEAD_INBOX_EMAIL`, sent through Resend.
2. **Test capture:** the URL in `LEAD_CAPTURE_URL` (default in `lib/leads.ts`). It receives the same lead as JSON.

A lead counts as delivered only if both succeed. If either fails, the visitor sees an error with the phone number and keeps their entries. The inbox email is sent even when capture fails, so a retry can create a duplicate in the client inbox (see Support and known limits).

## Environment variables

Set these in Vercel: project, then Settings, then Environment Variables. Use `.env.local` on your own computer for local testing. Never commit real values.

| Name | Value | Required |
| --- | --- | --- |
| `RESEND_API_KEY` | Created in the Resend dashboard | Yes |
| `LEAD_INBOX_EMAIL` | The client inbox | Yes |
| `LEAD_FROM_EMAIL` | Default is Resend's test sender | No |
| `LEAD_CAPTURE_URL` | Default is the capture URL from the brief | No |
| `NEXT_PUBLIC_SITE_URL` | The live site address, for example `https://your-project.vercel.app` | Recommended |

## Hosting and domain

- **Host:** Vercel, Hobby plan. Connect the GitHub repository in Vercel and deploy the `main` branch.
- **Domain:** the free `*.vercel.app` address for the submission. A custom domain (roughly £10 to £15 a year) can be added in Vercel under Domains.
- **Email sending:** the Resend test sender only delivers to the Resend account's own address. To send to other addresses, verify a domain in Resend and set `LEAD_FROM_EMAIL` to an address on that domain.

## Monthly costs

- Vercel Hobby: £0. Upgrade to Pro (about $20 a month) if the business goes live commercially.
- Resend: £0 within the free tier. Check current limits in the Resend dashboard.
- Vercel Analytics: included in the free tier, within limits.
- Higgsfield: image credits, only if more images are generated.
- Domain (optional): roughly £10 to £15 a year.

## Logins

The following accounts are needed. Passwords are not stored in this repository.

- GitHub (repository)
- Vercel (hosting and environment variables)
- Resend (email API key)
- Higgsfield (image generation)
- The client inbox (receives leads)

## Support and known limits

- **Owner:** the builder of this project, who maintains the repository and the Vercel project.
- **Not implemented:** rate limiting on the enquiry form, a database of leads (leads are only emailed and posted to the capture endpoint), and a CMS.
- **Illustrative content:** the results figures, reviews and business details are fictional. Label or replace them before real use.
- **Comparison data:** the competitor prices and value figures are illustrative, not real listings. The page labels them as illustrative. Replace them with checked figures before real use.
- **Duplicate lead risk:** the inbox email is sent before the capture request. If capture fails, the visitor sees an error and may resubmit, so the client inbox can receive a second copy of the same lead. Fix by sending capture first and the inbox email only on success.
