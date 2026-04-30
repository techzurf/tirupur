import { NextRequest, NextResponse } from "next/server";
import { createBusiness, listBusinesses } from "@/lib/businessStore";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const businesses = listBusinesses({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    location: searchParams.get("location") || "",
  });
  return NextResponse.json(businesses);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const created = createBusiness(body);
  return NextResponse.json(created, { status: 201 });
}
