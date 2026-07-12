import type { Metadata } from "next";
import { Suspense } from "react";
import { googleEnabled } from "@/lib/auth";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-display text-3xl font-bold text-maroon">Welcome back</h1>
      <p className="mt-2 text-sm text-ink/70">
        Sign in to check out and follow your orders home.
      </p>
      <Suspense>
        <LoginForm googleEnabled={googleEnabled} />
      </Suspense>
      <p className="mt-6 rounded-lg bg-sand p-3 text-xs text-ink/70">
        Trying the demo? Use <span className="font-mono font-semibold">demo@dhruva.shop</span> /{" "}
        <span className="font-mono font-semibold">dhruva-demo-1</span>
      </p>
    </div>
  );
}
