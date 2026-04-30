import Link from "next/link";

async function getBusiness(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/businesses/${id}`, { cache: "no-store" });
  return res.json();
}

export default async function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = await getBusiness(id);
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/listings" className="rounded-lg border px-3 py-2">← Back</Link>
      <h1 className="mt-4 text-3xl font-bold">{b.name}</h1>
      <p className="text-blue-600">{b.category}</p>
      <p className="mt-2">📍 {b.location}</p>
      <a href={`tel:${b.phone}`} className="block mt-1">📞 {b.phone}</a>
      <p className="mt-4 text-slate-700">{b.description}</p>
      <a href={`tel:${b.phone}`} className="mt-5 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white">Call Now</a>
    </main>
  );
}
