import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Clear Maths Tutoring uses the personal information you send us.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
      <h1 className="text-4xl">Privacy policy</h1>
      <p className="mt-3 text-muted">Last updated: 4 December 2026. This is a demonstration policy for a fictional business.</p>

      <div className="mt-8 grid gap-8 text-[1.02rem]">
        <section>
          <h2 className="text-2xl">Who we are</h2>
          <p className="mt-2">
            Clear Maths Tutoring (the trading name of this demonstration business) provides maths tutoring in Newcastle
            upon Tyne, England. We are the controller of the personal information you send us through this website.
            Contact us on 07700 900 123 about anything in this policy.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">What we collect and why</h2>
          <p className="mt-2">When you send an enquiry, we collect:</p>
          <ul className="mt-2 list-disc pl-6">
            <li>your name, email address and phone number, so we can reply to you;</li>
            <li>your child’s year or level and your preferred lesson format, so we can plan lessons;</li>
            <li>your postcode, if you give it, so we can check the area for at-home lessons; and</li>
            <li>any message you write.</li>
          </ul>
          <p className="mt-2">
            We use this information to respond to your enquiry and arrange a free first lesson. We do not use it for
            marketing unless you ask us to.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">Our legal basis</h2>
          <p className="mt-2">
            Under the UK General Data Protection Regulation (UK GDPR), we rely on your consent, given when you tick the
            box on the enquiry form, to contact you about that enquiry. You can withdraw consent at any time by
            contacting us, and that will not affect anything we did before you withdrew it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">Who we share it with</h2>
          <p className="mt-2">
            Your enquiry is sent to our inbox by an email service provider (Resend) and to a secure enquiry-handling
            endpoint so it is recorded. The website is hosted by Vercel. These providers process information only on our
            instructions. We do not sell personal information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">How long we keep it</h2>
          <p className="mt-2">
            We keep enquiry details for 12 months after our last contact with you, then delete them. If you become a
            student, we keep the information we need to run lessons and meet our record-keeping duties.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">Cookies</h2>
          <p className="mt-2">
            This website does not set non-essential cookies. Its privacy-friendly analytics do not use cookies or track
            you across sites, so no cookie banner is needed.
          </p>
        </section>

        <section>
          <h2 className="text-2xl">Your rights</h2>
          <p className="mt-2">
            You can ask us for a copy of your information, ask us to correct or delete it, object to how we use it, or
            ask us to restrict it. Contact us using the phone number above and we will respond within one month.
          </p>
          <p className="mt-2">
            If you are unhappy with how we handle your information, you can complain to the Information Commissioner’s
            Office at{" "}
            <a href="https://ico.org.uk/make-a-complaint/" className="underline">
              ico.org.uk
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl">Governing law</h2>
          <p className="mt-2">This policy is governed by the law of England and Wales.</p>
        </section>
      </div>

      <p className="mt-10">
        <Link href="/" className="underline">
          Back to the homepage
        </Link>
      </p>
    </main>
  );
}
