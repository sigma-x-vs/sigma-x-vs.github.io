import type { Metadata } from "next";
import { Background } from "@/components/Background";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Background />
      <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center px-5">
        <p className="font-mono text-sm text-stop">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">This page does not exist</h1>
        <p className="mt-4 text-lg text-soft">The link may be old, or the address may have a typing mistake.</p>
        <a href="/" className="mt-8 self-start rounded-lg bg-live px-5 py-3 font-medium text-ink transition-opacity hover:opacity-90">
          Go to the home page
        </a>
      </main>
    </>
  );
}
