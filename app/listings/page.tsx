"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import BusinessCard from "@/components/BusinessCard";
import { Business } from "@/types/business";

export default function ListingsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [data, setData] = useState<Business[]>([]);

  useEffect(() => {
    fetch(`/api/businesses?search=${search}&category=${category}&location=${location}`).then((r) => r.json()).then(setData);
  }, [search, category, location]);

  return <main><Navbar /><section className="mx-auto max-w-6xl space-y-4 px-4 py-8"><SearchBar value={search} onChange={setSearch} /><div className="grid grid-cols-1 gap-3 md:grid-cols-2"><input className="rounded-xl border px-4 py-3" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} /><input className="rounded-xl border px-4 py-3" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} /></div><div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">{data.map((b) => <BusinessCard key={b._id} business={b} />)}</div></section></main>;
}
