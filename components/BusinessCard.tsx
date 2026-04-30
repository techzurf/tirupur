import Link from "next/link";
import { Business } from "@/types/business";

export default function BusinessCard({ business }: { business: Business }) {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-lg font-bold">{business.name}</h3>
      <p className="text-sm text-blue-600">{business.category}</p>
      <p className="mt-1 text-sm text-slate-600">📍 {business.location}</p>
      <p className="text-sm text-slate-600">📞 {business.phone}</p>
      <p className="mt-3 line-clamp-3 text-sm text-slate-700">{business.description}</p>
      <div className="mt-4 flex gap-2">
        <Link href={`/business/${business._id}`} className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white">
          View Details
        </Link>
        <a href={`tel:${business.phone}`} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          Call
        </a>
      </div>
    </article>
  );
}
