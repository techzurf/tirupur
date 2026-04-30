import { Business } from "@/types/business";

export async function fetchBusinesses(query = ""): Promise<Business[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/businesses?search=${encodeURIComponent(query)}`, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}
