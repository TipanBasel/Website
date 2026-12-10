import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink">This page wandered off.</h1>
        <p className="mt-3 text-ink-soft">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="focus-ring mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-sage-700">
          Back to home
        </Link>
      </div>
    </main>
  );
}
