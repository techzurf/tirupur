import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Business from "@/models/Business";

export async function GET(request: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const location = searchParams.get("location") || "";
  const query: Record<string, any> = {};
  if (search) query.name = { $regex: search, $options: "i" };
  if (category) query.category = { $regex: category, $options: "i" };
  if (location) query.location = { $regex: location, $options: "i" };
  const businesses = await Business.find(query).sort({ createdAt: -1 });
  return NextResponse.json(businesses);
}

export async function POST(request: NextRequest) {
  await connectDB();
  const body = await request.json();
  const created = await Business.create(body);
  return NextResponse.json(created, { status: 201 });
}
