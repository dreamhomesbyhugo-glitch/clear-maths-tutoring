import Link from "next/link";
export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-rule bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl text-primary">Clear Maths Tutoring</p>
          <p className="mt-2 text-muted">GCSE and A-level maths tutoring in Newcastle upon Tyne, online or at home.</p>
        </div>
        <div>
          <p className="font-semibold">Contact</p>
          <p className="mt-2">
            <a href="tel:+447700900123" className="underline">
              07700 900 123
            </a>
          </p>
          <p className="text-muted">Monday to Friday, 4pm to 9pm. Saturday, 9am to 2pm.</p>
        </div>
        <div>
          <p className="font-semibold">Areas we cover</p>
          <p className="mt-2 text-muted">
            Newcastle upon Tyne, Gosforth, Jesmond, Benwell, Heaton and Ponteland.
          </p>
          <p className="mt-4">
            <Link href="/privacy" className="underline">
              Privacy policy
            </Link>
          </p>
        </div>
      </div>
      <div className="border-t border-rule">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-muted sm:px-6">
          © 2026 Clear Maths Tutoring. This is a demonstration website. The business, its address and its
          contact details are fictional.
        </p>
      </div>
    </footer>
  );
}
