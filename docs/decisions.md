# Decisions: Clear Maths Tutoring website

Each decision lists what I chose, what I considered, and the trade-offs. Scope comes from the product requirements document, which is kept outside this repository.

## Framework: Next.js 16 (App Router) with TypeScript

- **Why:** server rendering gives crawlers the full page (SEO and AEO). A route handler (`app/api/enquiry`) handles the form on the same origin. It deploys to Vercel with no configuration.
- **Considered:** Astro (lighter for one static page, but the form needs a server route anyway); plain HTML with Vite (least code, but no server route without extra hosting).
- **Pros:** one framework for page, form and privacy page; typed; well documented.
- **Cons:** heavier than Astro for a single page. Next 16 has changed APIs, so the bundled docs were checked before writing code (see `AGENTS.md`).

## Styling: Tailwind CSS v4 plus a small set of component classes

- **Why:** fast layout utilities; brand colours defined once as theme tokens (`app/globals.css`).
- **Considered:** CSS Modules (more files for one page); plain CSS (no utilities).
- **Pros:** consistent spacing and focus states; the colour tokens are checked in one place.
- **Cons:** long class names in the markup. Buttons, cards and form controls use shared classes in `globals.css` to keep the markup readable.

## Animation: no animation library. CSS transitions plus IntersectionObserver

- **Change from the PRD:** the PRD proposed Motion (Framer Motion). I did not use it.
- **Why:** the only motion needed is a fade-in on scroll, hover lifts and underlines. `components/Reveal.tsx` (about 40 lines) plus CSS covers that with no added bundle weight.
- **Reduced motion:** handled in CSS. When the visitor asks for reduced motion, sections only fade, and hover lifts and smooth scrolling are removed.
- **Visible without JavaScript:** the hidden state is only applied after the observer is ready, so crawlers and slow connections see everything.
- **Considered:** Motion (more control, about a larger bundle); GSAP ScrollTrigger (powerful, licence and bundle cost for one effect).
- **Cons:** no spring physics or complex timelines. Not needed for this page.

## 3D: not used

- **Why:** the brief marks 3D as optional at this level, and the signature moment is the quote calculator. A 3D model would add weight without supporting the offer.

## Signature moment: quote calculator

- **What:** a custom React component (`components/EnquireSection.tsx`) with a single source of prices (`lib/pricing.ts`). It estimates a term's cost, deducts the free first lesson, and hands the choices to the enquiry form.
- **Considered:** a third-party quote widget (faster to build, but off-brand and adds a third-party script).
- **Pros:** fully on-brand, keyboard accessible, unit tested.
- **Cons:** the estimate is simple: no block discounts, no travel fee. Both are open decisions in the PRD.

## Images: AI-generated (OpenAI GPT Image 2.6 through Higgsfield), nine images, five showing people

- **Tool:** Higgsfield via the connector on the account. Default model `gpt_image_2_6`, 1K resolution, medium quality.
- **Cost:** each image was quoted at 1 credit before generating. Nine images at about 1 credit each, plus 3 credits for the revision below, about 12 credits in total. The account had 3,000 credits.
- **Closing call-to-action picture:** the original whiteboard picture was recreated with a stressed student seen from behind at the desk. The original photo was uploaded as a reference so the room, framing and lighting stay the same. About 1 credit.
- **Closing banner:** a ninth image (a tutor hugging a student who holds a test marked PASS and A+) was added under the closing call to action, with the headline "We Deliver Results That Matter" overlaid as live text. About 1 credit.
- **Revision:** the hero and the two lesson images first showed hands and objects only. They were regenerated with a teenage student and an adult tutor in the same style (3 more credits). The client's asset-pack photos are abstract circles, so they were not used.
- **Style:** natural daylight, teal and warm yellow accents, no logos. Five images show people; the stressed student is seen from behind with his face not visible.
- **Gap against your answer:** you asked for royalty-free photos first, with AI images for gaps. I did not source royalty-free photos in this build. All nine images are AI-generated. I can swap any of them for royalty-free photos, but each download needs your approval (filename, source and size).
- **Client photos:** not used. The four files in the asset pack are abstract coloured circles, not tutoring images.

## Hosting: Vercel (Hobby plan)

- **Why:** the Next.js default; automatic preview URLs for each change; free `*.vercel.app` domain.
- **Considered:** Netlify and Cloudflare Pages (both fine for a static page, but the form route is simpler on Vercel).
- **Pros:** zero configuration; free.
- **Cons:** the Hobby plan is for personal, non-commercial projects. This is a certification exercise with a fictional business, which should be fine. If the business goes live for real, move to Pro.

## Forms and lead delivery: a route handler that sends to two destinations

- **Flow:** the browser validates with the same code the server uses (`lib/enquiry.ts`). The server validates again, then sends the lead to the client inbox through the Resend API and posts it to the test capture endpoint. Both must succeed. If either fails, the visitor sees an error with the phone number, and their entries are kept.
- **Why Resend:** free tier, a simple HTTP API, and no third-party form UI on the page.
- **Resend without an SDK:** one `fetch` call (`lib/leads.ts`), so there is one fewer dependency.
- **Spam protection:** a hidden honeypot field. Bots that fill it get a success response and nothing is sent.
- **Considered:** Formspree (quick, but it would not deliver to the capture endpoint without extra steps).
- **Known limit:** Resend's free test sender (`onboarding@resend.dev`) only delivers to the address on the Resend account. The inbox you chose is that same address, so this works. A custom domain would remove the restriction.
- **Not implemented:** rate limiting. Acceptable for a demonstration, but it should be added before real traffic.

## Analytics: Vercel Analytics

- **Why:** cookieless, so no cookie banner is needed under PECR.
- **Considered:** Google Analytics 4 (more detail, but needs consent before it sets cookies).
- **Cons:** less detail than GA4.

## Structured data: LocalBusiness

- **Choice:** `@type: LocalBusiness`, with address, areas served, opening hours, offers (lesson prices) and `knowsAbout`.
- **Why not EducationalOrganization:** I checked the schema.org hierarchy. EducationalOrganization sits under Organization, not LocalBusiness, so it is not the most specific LocalBusiness type. Nothing more specific than LocalBusiness fits a tutoring business.
- **Validation:** to be run with Google's Rich Results Test on the live URL.

## Colour and contrast

- Primary `#1F4E5F` on background `#F6F4EF`: about 8.2:1.
- Primary text on accent `#E9B44C` (buttons): about 4.8:1, which passes AA for normal text.
- Accent on background: about 1.7:1, so the accent is never used for text on the background.
- Hover accent `#F2C46D` keeps primary text above 5:1.
- Focus ring: 3px primary outline with a 3px offset, visible on every interactive element.

## Dark mode: not implemented

- **Why:** the brief and PRD ask for one brand palette. A dark theme would double the colour checks for no requirement.

## Accessibility and performance targets

- WCAG 2.2 AA: skip link, labelled fields, linked error messages, full keyboard path, 48px minimum controls, `en-GB` language.
- Images: `next/image` for responsive sizes and modern formats. Alt text on every image.
- Performance target: Lighthouse mobile of 90 or more. To be measured on the preview URL.

## Testing

- `npm test` runs 20 unit tests: pricing maths, form validation (including the honeypot and UK phone numbers) and lead delivery (both destinations, failure cases, payload contents).
- `npm run typecheck`, `npx eslint .` and `npm run build` all pass.

## Dependency note

- The project uses `.npmrc` with `legacy-peer-deps=true`. Vitest 5 and ESLint 10 have conflicting peer requirements, so the install needs this flag. Without it, `npm install` fails on Vercel.
