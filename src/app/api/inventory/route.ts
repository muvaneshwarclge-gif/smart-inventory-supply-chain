import { NextResponse } from "next/server";
import { inventory } from "@/lib/demo-data";

export async function GET() {
  return NextResponse.json({ data: inventory });
}
