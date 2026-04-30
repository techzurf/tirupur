import Navbar from "@/components/Navbar";
import BusinessCard from "@/components/BusinessCard";
import Link from "next/link";
import { fetchBusinesses } from "@/lib/fetchBusinesses";

const categories = ["Restaurants", "Hospitals", "Gyms", "Salons", "Hotels", "Schools", "Shops", "Repairs"];

export default async function Home() {
  const businesses = await fetchBusinesses();
  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-12 text-center">
        <h1 className="text-3xl font-bold md:text-5xl">Find the Best Businesses Near You</h1>
        <Link href="/listings" className="mx-auto mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white">Search Businesses</Link>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-4 text-2xl font-semibold">Categories</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => <div key={cat} className="rounded-xl bg-white p-4 shadow-sm">{cat}</div>)}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-4 text-2xl font-semibold">Popular Listings</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {businesses.map((b) => <BusinessCard key={b._id} business={b} />)}
        </div>
      </section>
    </main>
  );
}
