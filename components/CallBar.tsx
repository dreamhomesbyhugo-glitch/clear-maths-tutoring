import Link from "next/link";
// Fixed bottom bar on phones: one tap to call, or jump to the enquiry form.
export function CallBar() {
  return (
    <div className="call-bar" role="region" aria-label="Quick contact">
      <a href="tel:+447700900123" className="btn btn-primary flex-1">
        Call 07700 900 123
      </a>
      <Link href="/#enquire" className="btn btn-accent flex-1">
        Enquire
      </Link>
    </div>
  );
}
