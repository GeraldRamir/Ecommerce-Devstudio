import Link from "next/link";

export default async function CheckoutCancelPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;

  return (
    <main className="grid min-h-dvh place-items-center bg-[#f6f9fc] px-5 py-16">
      <section className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-[0_12px_40px_rgba(15,41,77,0.08)] ring-1 ring-[#e6ebf1]">
        <p className="text-[13px] font-medium text-[#8898aa]">Checkout</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0a2540]">Payment paused</h1>
        <p className="mt-2 text-sm text-[#425466]">Nothing was charged. You can return and complete the payment.</p>
        <div className="mt-6 flex gap-2">
          <Link
            href={plan ? `/checkout/${plan}` : "/planes"}
            className="flex h-10 flex-1 items-center justify-center rounded-md bg-[#0a2540] text-sm font-semibold text-white"
          >
            Resume checkout
          </Link>
          <Link href="/planes" className="flex h-10 flex-1 items-center justify-center rounded-md bg-white text-sm font-semibold text-[#0a2540] ring-1 ring-[#e0e6eb]">
            All Planes
          </Link>
        </div>
      </section>
    </main>
  );
}
