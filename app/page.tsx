import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { EnquireSection } from "@/components/EnquireSection";
import { HOURLY_RATE_GBP, FIRST_LESSON_FREE, LESSON_LENGTH_MINUTES, formatGBP } from "@/lib/pricing";
import Link from "next/link";

const PHONE_DISPLAY = "07700 900 123";
const PHONE_LINK = "+447700900123";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://clear-maths-tutoring.vercel.app";

// LocalBusiness: the most specific schema.org LocalBusiness type that fits.
// EducationalOrganization is not a LocalBusiness subtype in schema.org, so it is not used.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Clear Maths Tutoring",
  description:
    "GCSE and A-level maths tutoring in Newcastle upon Tyne, online or at home. The first lesson is free.",
  url: SITE_URL,
  telephone: PHONE_LINK,
  priceRange: "££",
  image: `${SITE_URL}/images/hero.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1 Demonstration Lane",
    addressLocality: "Newcastle upon Tyne",
    addressRegion: "Tyne and Wear",
    postalCode: "NE1 1AA",
    addressCountry: "GB",
  },
  areaServed: [
    { "@type": "City", name: "Newcastle upon Tyne" },
    { "@type": "Place", name: "Gosforth" },
    { "@type": "Place", name: "Jesmond" },
    { "@type": "Place", name: "Benwell" },
    { "@type": "Place", name: "Heaton" },
    { "@type": "Place", name: "Ponteland" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "16:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  knowsAbout: ["GCSE mathematics", "A-level mathematics"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Maths tutoring lessons",
    itemListElement: [
      {
        "@type": "Offer",
        name: `GCSE maths lesson (${LESSON_LENGTH_MINUTES} minutes)`,
        price: String(HOURLY_RATE_GBP.GCSE),
        priceCurrency: "GBP",
      },
      {
        "@type": "Offer",
        name: `A-level maths lesson (${LESSON_LENGTH_MINUTES} minutes)`,
        price: String(HOURLY_RATE_GBP["A-level"]),
        priceCurrency: "GBP",
      },
    ],
  },
};

const REVIEWS = [
  {
    name: "Helen M.",
    role: "Parent of a Year 11 student, Gosforth",
    text: "My son went from a 4 in his mock to a 6 in the summer. The first lesson showed us exactly where he was getting stuck, and for the first time he stopped dreading maths. Thank you, we are so grateful. I would recommend Clear Maths to any family worried about GCSE.",
  },
  {
    name: "Rajesh and Anita K.",
    role: "Parents of a Year 12 student, Jesmond",
    text: "A-level maths was the subject our daughter was most scared of. Her tutor made Year 12 feel manageable, and the weekly notes meant we always knew what to work on at home. Thank you for giving her her confidence back.",
  },
  {
    name: "Sophie L.",
    role: "Parent of a Year 10 student, Heaton",
    text: "We chose lessons at home and it was the best decision we made this year. Punctual, patient and warm, and our son actually asks to do extra practice now. If you are on the fence, book the free first lesson. We did, and we never looked back.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* 1. Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-4 inline-block rounded-full bg-accent/30 px-3 py-1 text-sm font-semibold text-primary">
            Newcastle upon Tyne · GCSE and A-level · First lesson free
          </p>
          <h1 className="text-4xl leading-tight sm:text-5xl">GCSE and A-level maths, explained until it clicks.</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Clear, patient lessons online or at home, built around your child’s exam board and the grade they are
            aiming for. You will get an honest picture of where they are before you pay for anything.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${PHONE_LINK}`} className="btn btn-primary">
              Call {PHONE_DISPLAY}
            </a>
            <Link href="/#enquire" className="btn btn-accent">
              Book a free first lesson
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-primary">
            <li>✓ AQA, Edexcel and OCR</li>
            <li>✓ Online or at home</li>
            <li>✓ Progress note after every lesson</li>
          </ul>
        </div>
        <div className="relative">
          <Image
            src="/images/hero.png"
            alt="Hands writing algebra in a notebook beside a calculator and a cup of tea on a wooden desk"
            width={1344}
            height={752}
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-3xl shadow-[0_24px_50px_-30px_rgba(23,60,73,0.6)]"
          />
        </div>
      </section>

      {/* 2. Who it helps */}
      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl">For the parent who has just come out of parents’ evening</h2>
            <p className="mt-4 text-lg text-muted">
              The teacher said the grade is slipping, and you are not sure where it went wrong. We start with an honest
              look at what your child already knows, then build a plan for the exam board they sit. No jargon, no
              pressure, and a clear update for you after every lesson.
            </p>
          </div>
          <ul className="grid gap-4">
            {[
              ["Matched to the exam board", "AQA, Edexcel or OCR, Foundation or Higher tier, and the topics that carry the most marks."],
              ["Progress you can read in two minutes", "A short note after every lesson: what was covered, what to practise, and what is next."],
              ["Explained, not just repeated", "Your child learns why a method works, so they can handle questions they have not seen before."],
            ].map(([title, body]) => (
              <li key={title} className="card card-hover p-5">
                <p className="font-serif text-xl text-primary">{title}</p>
                <p className="mt-1 text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* 3. Levels */}
      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16" id="levels">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl sm:text-4xl">We teach GCSE and A-level maths</h2>
            <p className="mt-4 text-lg text-muted">
              Whatever stage your child is at, we work from their current level, not from a generic course.
            </p>
            <div className="mt-8 grid gap-5">
              <div className="card card-hover p-6">
                <h3 className="text-2xl">GCSE maths</h3>
                <p className="mt-2 text-muted">
                  Years 9 to 11. Foundation and Higher tiers for AQA, Edexcel and OCR. Mock preparation and past-paper
                  practice in the run-up to exams.
                </p>
                <p className="mt-3 font-semibold text-primary">From {formatGBP(HOURLY_RATE_GBP.GCSE)} an hour</p>
                <Link href="/#enquire" className="mt-3 inline-block font-semibold underline">
                  Check your level and book
                </Link>
              </div>
              <div className="card card-hover p-6">
                <h3 className="text-2xl">A-level maths</h3>
                <p className="mt-2 text-muted">
                  Years 12 and 13. Pure maths, mechanics and statistics, with support for the transition from GCSE and
                  for university applications.
                </p>
                <p className="mt-3 font-semibold text-primary">From {formatGBP(HOURLY_RATE_GBP["A-level"])} an hour</p>
                <Link href="/#enquire" className="mt-3 inline-block font-semibold underline">
                  Check your level and book
                </Link>
              </div>
            </div>
          </div>
          <Image
            src="/images/section-study.png"
            alt="Maths worksheets with graphs and geometry diagrams on a wooden study table"
            width={1168}
            height={880}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>
      </Reveal>

      {/* 4. Results */}
      <Reveal as="section" className="bg-primary text-white" id="results">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
          <h2 className="text-3xl text-white sm:text-4xl">Results that show the work</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              ["+1.6", "grades on average for GCSE students over one term"],
              ["9 in 10", "families say they would recommend us to a friend"],
              ["24 hours", "typical time to reply to an enquiry"],
            ].map(([figure, label]) => (
              <div key={figure} className="rounded-2xl border border-white/20 p-6">
                <p className="font-serif text-4xl text-accent">{figure}</p>
                <p className="mt-2 text-white/90">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/80">
            Illustrative figures for this demonstration website. They are not real student data.
          </p>
        </div>
      </Reveal>

      {/* 5. How lessons work */}
      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16" id="how">
        <h2 className="text-3xl sm:text-4xl">How lessons work</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["Free first lesson", `A ${LESSON_LENGTH_MINUTES}-minute check of what your child knows and where it breaks down. No cost, no obligation.`],
            ["A plan for the term", "Lessons matched to the exam board, the grade target and the weeks you have before the exams."],
            ["Lessons, with a note after each one", "Online or at home, with a short progress note so you always know what is being worked on."],
          ].map(([title, body], i) => (
            <li key={title} className="card card-hover p-6">
              <span className="font-serif text-4xl text-accent">{i + 1}</span>
              <p className="mt-2 font-serif text-xl text-primary">{title}</p>
              <p className="mt-2 text-muted">{body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <figure className="card overflow-hidden">
            <Image
              src="/images/section-online.png"
              alt="A laptop on a tidy desk showing a graph, beside a notebook and a mug"
              width={1168}
              height={880}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="p-5">
              <p className="font-serif text-xl text-primary">Online</p>
              <p className="mt-1 text-muted">
                A video lesson with a shared whiteboard, so your child can write working out as they go. Works from any
                room with a good connection.
              </p>
            </figcaption>
          </figure>
          <figure className="card overflow-hidden">
            <Image
              src="/images/section-home.png"
              alt="A dining table set for study with maths worksheets, a calculator and a pencil"
              width={1168}
              height={880}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="p-5">
              <p className="font-serif text-xl text-primary">At home</p>
              <p className="mt-1 text-muted">
                We come to you, across Newcastle and the areas listed in the footer. There is no travel fee.
              </p>
            </figcaption>
          </figure>
        </div>
      </Reveal>

      {/* 6. Prices */}
      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16" id="prices">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Simple prices, no contracts</h2>
            <p className="mt-4 text-lg text-muted">
              Pay per lesson. Online and at-home lessons cost the same, and your first lesson is free.
            </p>
            <div className="table-wrap mt-6">
              <table className="compare-table">
                <caption className="sr-only">Lesson prices</caption>
                <thead>
                  <tr>
                    <th scope="col">Level</th>
                    <th scope="col">Per hour</th>
                    <th scope="col">Lesson length</th>
                    <th scope="col">First lesson</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">GCSE maths</th>
                    <td>{formatGBP(HOURLY_RATE_GBP.GCSE)}</td>
                    <td>{LESSON_LENGTH_MINUTES} minutes</td>
                    <td>{FIRST_LESSON_FREE ? "Free" : "Paid"}</td>
                  </tr>
                  <tr>
                    <th scope="row">A-level maths</th>
                    <td>{formatGBP(HOURLY_RATE_GBP["A-level"])}</td>
                    <td>{LESSON_LENGTH_MINUTES} minutes</td>
                    <td>{FIRST_LESSON_FREE ? "Free" : "Paid"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted">
              Use the calculator below to see what a term would cost.
            </p>
          </div>
          <Image
            src="/images/section-prices.png"
            alt="Revision cards, graph paper and a pen on a wooden table"
            width={1168}
            height={880}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>
      </Reveal>

      {/* 7. Comparison */}
      <Reveal as="section" className="relative isolate overflow-hidden" id="compare">
        <div className="absolute inset-0 -z-10 opacity-[0.07]" aria-hidden="true">
          <Image src="/images/pattern.png" alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <h2 className="text-3xl sm:text-4xl">How we compare with other Newcastle options</h2>
          <p className="mt-4 max-w-3xl text-lg text-muted">
            We looked at published listings for maths tutors in Newcastle. Our price is not the lowest, and we would
            rather show you that than hide it. What sets us apart is the format, the free first lesson and the
            calculator.
          </p>

          <h3 className="mt-10 text-2xl">Price per hour</h3>
          <div className="table-wrap mt-4">
            <table className="compare-table">
              <caption className="sr-only">Typical hourly prices for maths tutoring in Newcastle</caption>
              <thead>
                <tr>
                  <th scope="col">Option</th>
                  <th scope="col">Typical price per hour</th>
                  <th scope="col">Basis</th>
                </tr>
              </thead>
              <tbody>
                <tr className="highlight">
                  <th scope="row">Clear Maths Tutoring (GCSE / A-level)</th>
                  <td>£35 / £40</td>
                  <td>Our published prices</td>
                </tr>
                <tr>
                  <th scope="row">Average private tutor in Newcastle</th>
                  <td>About £28.50</td>
                  <td>2026 regional average</td>
                </tr>
                <tr>
                  <th scope="row">Experienced maths specialists</th>
                  <td>£30 to £45</td>
                  <td>Published bands</td>
                </tr>
                <tr>
                  <th scope="row">Online maths platforms</th>
                  <td>Roughly £26 to £47</td>
                  <td>Newcastle listings</td>
                </tr>
                <tr>
                  <th scope="row">Freelance tutors on directories</th>
                  <td>Roughly £10 to £40</td>
                  <td>Directory listings</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="mt-10 text-2xl">What you get</h3>
          <div className="table-wrap mt-4">
            <table className="compare-table">
              <caption className="sr-only">Features compared with other Newcastle options</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Clear Maths</th>
                  <th scope="col">Online-only platforms</th>
                  <th scope="col">Local agencies with home tuition</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Online and at home</th>
                  <td className="highlight">Both</td>
                  <td>Online only, per listings</td>
                  <td>Both, per listings</td>
                </tr>
                <tr>
                  <th scope="row">First lesson free</th>
                  <td className="highlight">Yes</td>
                  <td>Varies by tutor</td>
                  <td>Varies by tutor</td>
                </tr>
                <tr>
                  <th scope="row">Estimate the cost before you enquire</th>
                  <td className="highlight">Yes, with a calculator</td>
                  <td>Varies by tutor</td>
                  <td>Varies by tutor</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted">
            Based on published listings for Newcastle maths tutors, checked on 4 December 2026. Listings change, so check
            current prices before you book.
          </p>
        </div>
      </Reveal>

      {/* 8. Quote calculator and enquiry form */}
      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16" id="enquire">
        <h2 className="text-3xl sm:text-4xl">Start with a free first lesson</h2>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          Work out the cost of a term, then tell us about your child. We will call or email you within one working day.
        </p>
        <div className="mt-10">
          <EnquireSection />
        </div>
      </Reveal>

      {/* 9. Reviews */}
      <Reveal as="section" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16" id="reviews">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl">What parents say</h2>
            <p className="mt-4 text-lg text-muted">From families who were once in the same position as you.</p>
            <Image
              src="/images/section-reviews.png"
              alt="A mug of tea beside an open exercise book with neat handwritten working"
              width={1168}
              height={880}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="mt-6 h-auto w-full rounded-3xl"
            />
          </div>
          <ul className="grid gap-5">
            {REVIEWS.map((review) => (
              <li key={review.name} className="card card-hover p-6">
                <blockquote>
                  <p className="text-lg">&ldquo;{review.text}&rdquo;</p>
                </blockquote>
                <p className="mt-4 font-semibold">{review.name}</p>
                <p className="text-sm text-muted">{review.role}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-sm text-muted">Reviews are illustrative examples written for this demonstration website.</p>
      </Reveal>

      {/* 10. Closing call to action */}
      <Reveal as="section" className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 md:pb-20">
        <div className="grid items-center gap-8 rounded-3xl bg-primary p-8 text-white md:grid-cols-[1.2fr_1fr] md:p-12">
          <div>
            <h2 className="text-3xl text-white sm:text-4xl">Not sure where to start?</h2>
            <p className="mt-3 text-white/90">
              Call us and we will talk it through. There is no pressure, and the first lesson is free.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${PHONE_LINK}`} className="btn btn-accent">
                Call {PHONE_DISPLAY}
              </a>
              <Link href="/#enquire" className="btn btn-ghost border-white text-white hover:bg-white hover:text-primary">
                Send an enquiry
              </Link>
            </div>
          </div>
          <Image
            src="/images/section-enquiry.png"
            alt="A small whiteboard with a hand-drawn graph in a quiet study room"
            width={1168}
            height={880}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="h-auto w-full rounded-2xl"
          />
        </div>
      </Reveal>
    </>
  );
}
