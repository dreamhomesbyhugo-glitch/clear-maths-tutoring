import Image from "next/image";
import Link from "next/link";

const NAV = [
  { href: "/#levels", label: "Levels" },
  { href: "/#how", label: "How it works" },
  { href: "/#prices", label: "Prices" },
  { href: "/#compare", label: "Compare" },
  { href: "/#reviews", label: "Reviews" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0 rounded-md" aria-label="Clear Maths Tutoring, home">
          <Image src="/logo.svg" alt="Clear Maths Tutoring" width={200} height={50} priority />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link font-medium">
              {item.label}
            </Link>
          ))}
          <Link href="/#enquire" className="nav-link font-semibold text-primary">
            Enquire
          </Link>
        </nav>
        <a href="tel:+447700900123" className="btn btn-primary px-4 py-2 text-sm sm:text-base">
          <span className="sr-only sm:not-sr-only">Call </span>07700 900 123
        </a>
      </div>
    </header>
  );
}
