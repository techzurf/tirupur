"use client";

import { useEffect, useState } from "react";
import { Business } from "@/types/business";

const defaultForm = { name: "", category: "", phone: "", location: "", description: "" };

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<"dashboard" | "add" | "manage">("dashboard");
  const [form, setForm] = useState(defaultForm);
  const [success, setSuccess] = useState("");
  const [items, setItems] = useState<Business[]>([]);

  const load = () => fetch("/api/businesses").then((r) => r.json()).then(setItems);
  useEffect(() => { if (loggedIn) load(); }, [loggedIn]);

  if (!loggedIn) {
    return <main className="flex min-h-screen items-center justify-center p-4"><div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow"><h1 className="mb-4 text-xl font-bold">Admin Login</h1><input className="mb-3 w-full rounded-lg border p-3" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} /><input type="password" className="mb-3 w-full rounded-lg border p-3" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} /><button onClick={() => setLoggedIn(username === "admin" && password === "admin123")} className="w-full rounded-lg bg-slate-900 p-3 text-white">Login</button></div></main>;
  }

  return (
    <main className="flex min-h-screen">
      <aside className="w-64 space-y-2 border-r bg-white p-4">
        {[
          ["dashboard", "Dashboard"],
          ["add", "Add Business"],
          ["manage", "Manage Businesses"],
        ].map(([k, label]) => <button key={k} className="block w-full rounded-lg px-3 py-2 text-left hover:bg-slate-100" onClick={() => setTab(k as never)}>{label}</button>)}
      </aside>
      <section className="flex-1 p-4 md:p-8">
        {tab === "dashboard" && <h2 className="text-2xl font-semibold">Welcome Admin</h2>}
        {tab === "add" && <form className="max-w-xl space-y-3" onSubmit={async (e) => { e.preventDefault(); await fetch("/api/businesses", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); setForm(defaultForm); setSuccess("Business added successfully."); load(); }}><h2 className="text-2xl font-semibold">Add Business</h2>{Object.keys(defaultForm).map((k) => <input key={k} required className="w-full rounded-lg border p-3" placeholder={k.replace(/^[a-z]/, (m) => m.toUpperCase()).replace("name", "Business Name")} value={(form as any)[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />)}<button className="rounded-lg bg-blue-600 px-4 py-3 text-white">Submit</button>{success && <p className="text-green-600">{success}</p>}</form>}
        {tab === "manage" && <div><h2 className="mb-3 text-2xl font-semibold">Manage Businesses</h2><div className="hidden overflow-auto md:block"><table className="w-full rounded-xl bg-white"><thead><tr className="border-b text-left"><th className="p-3">Name</th><th>Category</th><th>Phone</th><th>Location</th><th>Actions</th></tr></thead><tbody>{items.map((b) => <tr key={b._id} className="border-b"><td className="p-3">{b.name}</td><td>{b.category}</td><td>{b.phone}</td><td>{b.location}</td><td className="space-x-2"><button className="text-blue-600" onClick={async () => { const name = prompt("Edit name", b.name) || b.name; await fetch(`/api/businesses/${b._id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...b, name }) }); load(); }}>Edit</button><button className="text-red-600" onClick={async () => { await fetch(`/api/businesses/${b._id}`, { method: "DELETE" }); load(); }}>Delete</button></td></tr>)}</tbody></table></div><div className="space-y-3 md:hidden">{items.map((b) => <div key={b._id} className="rounded-xl bg-white p-4 shadow"><p className="font-semibold">{b.name}</p><p>{b.category}</p><p>{b.phone}</p><p>{b.location}</p><div className="mt-2 space-x-3"><button className="text-blue-600">Edit</button><button className="text-red-600" onClick={async () => { await fetch(`/api/businesses/${b._id}`, { method: "DELETE" }); load(); }}>Delete</button></div></div>)}</div></div>}
      </section>
    </main>
  );
}
