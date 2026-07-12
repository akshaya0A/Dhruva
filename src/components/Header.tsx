import Link from "next/link";
import { auth } from "@/lib/auth";
import CartBadge from "./CartBadge";
import FeatherLogo from "./FeatherLogo";

export default async function Header() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-40 border-b border-turmeric/20 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="focus-ring flex items-center gap-2" aria-label="Dhruva home">
          <FeatherLogo size={34} />
          <span>
            <span className="font-display block text-xl font-bold leading-none text-maroon">
              Dhruva
            </span>
            <span className="hidden text-[10px] tracking-widest text-peacock-deep uppercase sm:block">
              ధ్రువ · the star that guides you home
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium sm:gap-2" aria-label="Main">
          <Link href="/shop" className="focus-ring rounded px-2 py-1.5 hover:text-maroon sm:px-3">
            Shop
          </Link>
          <Link href="/sources" className="focus-ring hidden rounded px-3 py-1.5 hover:text-maroon sm:block">
            Our Sources
          </Link>
          {session?.user ? (
            <Link href="/account" className="focus-ring rounded px-2 py-1.5 hover:text-maroon sm:px-3">
              Account
            </Link>
          ) : (
            <Link href="/login" className="focus-ring rounded px-2 py-1.5 hover:text-maroon sm:px-3">
              Sign in
            </Link>
          )}
          <CartBadge />
        </nav>
      </div>
    </header>
  );
}
