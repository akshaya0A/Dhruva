import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-display text-6xl font-bold text-marigold">404</p>
      <h1 className="font-display mt-3 text-2xl font-bold text-maroon">
        This thread leads nowhere
      </h1>
      <p className="mt-3 text-ink/70">
        The page you&apos;re looking for has wandered off the loom. Let the pole
        star guide you back.
      </p>
      <Link
        href="/"
        className="focus-ring mt-6 inline-block rounded-lg bg-maroon px-6 py-3 font-semibold text-cream hover:bg-maroon-deep"
      >
        Back home
      </Link>
    </div>
  );
}
