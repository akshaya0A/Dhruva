"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

export default function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("next") ?? "/account";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/account";

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: String(form.get("name") ?? ""), email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not create your account.");
        return;
      }
      // Auto sign-in after successful registration.
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.error) {
        router.push("/login");
        return;
      }
      router.push(next);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-6">
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-turmeric/25 bg-white p-6">
        <label className="block text-sm font-medium">
          Name
          <input
            type="text"
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            className="focus-ring mt-1 w-full rounded-lg border border-turmeric/30 px-3 py-2.5"
          />
        </label>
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
            maxLength={128}
            autoComplete="new-password"
            className="focus-ring mt-1 w-full rounded-lg border border-turmeric/30 px-3 py-2.5"
          />
          <span className="mt-1 block text-xs font-normal text-ink/60">At least 8 characters.</span>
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
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="mt-4 text-sm text-ink/70">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-peacock hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
