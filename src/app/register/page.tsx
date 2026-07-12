import type { Metadata } from "next";
import { Suspense } from "react";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-display text-3xl font-bold text-maroon">Create your account</h1>
      <p className="mt-2 text-sm text-ink/70">
        One account for checkout, order history, and tracking every thread home.
      </p>
      <Suspense>
        <RegisterForm />
      </Suspense>
    </div>
  );
}
