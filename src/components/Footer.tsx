import Link from "next/link";

export default function Footer() {
  return (
    <footer className="motif-band mt-16 bg-maroon-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold text-marigold">Dhruva</p>
          <p className="mt-2 max-w-xs text-sm text-cream/80">
            Every thread has a home. Authentic Indian craftsmanship, brought to
            Seattle with full transparency — where it came from, who made it,
            and what they were paid.
          </p>
        </div>
        <nav aria-label="Footer" className="text-sm">
          <p className="mb-3 font-semibold tracking-wide text-marigold uppercase">Explore</p>
          <ul className="space-y-2">
            <li><Link className="hover:text-marigold" href="/shop">Shop all</Link></li>
            <li><Link className="hover:text-marigold" href="/sources">Our sources</Link></li>
            <li><Link className="hover:text-marigold" href="/account">Your orders</Link></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 font-semibold tracking-wide text-marigold uppercase">Dhruva LLC</p>
          <p className="text-cream/80">Seattle, Washington</p>
          <p className="mt-2 text-cream/60">
            © {new Date().getFullYear()} Dhruva. Woven in India, worn everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
