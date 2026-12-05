# Clear Maths Tutoring website

A one-page website for a fictional GCSE and A-level maths tutor in Newcastle upon Tyne, England. Includes an enquiry form, a quote calculator, LocalBusiness structured data and a privacy policy.

- Decisions and trade-offs: [docs/decisions.md](docs/decisions.md)
- Handover for the client: [docs/handover.md](docs/handover.md)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Fill in `.env.local` before testing the form. Without `RESEND_API_KEY` and `LEAD_INBOX_EMAIL`, submitted enquiries show an error instead of being sent.

## Checks

```bash
npm test
npm run typecheck
npx eslint .
npm run build
```

## Stack

Next.js (App Router) with TypeScript, Tailwind CSS, Resend for email, Vercel for hosting and analytics.
