import { NextRequest, NextResponse } from "next/server";
import { deleteBusiness, getBusinessById, updateBusiness } from "@/lib/businessStore";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const business = getBusinessById(id);
  return NextResponse.json(business, { status: business ? 200 : 404 });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const updated = updateBusiness(id, body);
  return NextResponse.json(updated, { status: updated ? 200 : 404 });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ok = deleteBusiness(id);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}
