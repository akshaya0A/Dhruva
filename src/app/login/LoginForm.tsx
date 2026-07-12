"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

export default function LoginForm({ googleEnabled }: { googleEnabled: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("next") ?? "/account";
  // Only allow same-site relative redirects.
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/account";

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const result = await signIn("credentials", {
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      redirect: false,
    });
    setSubmitting(false);
    if (result?.error) {
      setError("Incorrect email or password.");
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <div className="mt-6">
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-turmeric/25 bg-white p-6">
        <label className="block text-sm font-medium">
          Email
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="focus-ring mt-1 w-full rounded-lg border border-turmeric/30 px-3 py-2.5"
          />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input
            type="password"
            name="password"
            required
            minLength={8}
            autoComplete="current-password"
            className="focus-ring mt-1 w-full rounded-lg border border-turmeric/30 px-3 py-2.5"
          />
        </label>
        {error && (
          <p className="rounded-lg bg-maroon/10 px-3 py-2 text-sm font-medium text-maroon" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="focus-ring w-full rounded-lg bg-maroon px-4 py-2.5 font-semibold text-cream hover:bg-maroon-deep disabled:opacity-60"
        >
          {submitting ? "Signing in…" : "Sign in"}
        </button>
        {googleEnabled && (
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: next })}
            className="focus-ring w-full rounded-lg border border-ink/20 bg-white px-4 py-2.5 font-semibold text-ink hover:bg-sand"
          >
            Continue with Google
          </button>
        )}
      </form>
      <p className="mt-4 text-sm text-ink/70">
        New to Dhruva?{" "}
        <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-semibold text-peacock hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
