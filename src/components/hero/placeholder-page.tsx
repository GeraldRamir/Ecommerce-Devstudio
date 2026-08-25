import Link from "next/link";

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[#ececec] px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ff-muted">Fashion Forge</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ff-ink">{title}</h1>
      <p className="mt-3 max-w-md text-sm text-ff-muted">This page will be built next as part of the full ecommerce experience.</p>
      <Link href="/" className="mt-8 rounded-full bg-ff-orange px-5 py-2.5 text-sm font-semibold text-white">
        Back to home
      </Link>
    </main>
  );
}
