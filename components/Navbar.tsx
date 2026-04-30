"use client";

import Link from "next/link";
import { useState } from "react";
import SearchBar from "./SearchBar";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <nav className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="text-xl font-bold text-blue-600">BizFinder</Link>
        <div className="hidden flex-1 md:block"><SearchBar value={search} onChange={setSearch} /></div>
        <Link href="/admin" className="hidden rounded-lg bg-slate-900 px-4 py-2 text-sm text-white md:inline-block">Admin/Login</Link>
        <button className="ml-auto rounded-md border px-3 py-2 md:hidden" onClick={() => setOpen(!open)}>☰</button>
      </div>
      {open && (
        <div className="space-y-3 border-t px-4 py-3 md:hidden">
          <SearchBar value={search} onChange={setSearch} />
          <Link href="/admin" className="block rounded-lg bg-slate-900 px-4 py-2 text-center text-sm text-white">Admin/Login</Link>
        </div>
      )}
    </nav>
  );
}
