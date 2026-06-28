import { NextRequest, NextResponse } from "next/server";
import { inventory } from "@/lib/demo-data";
import { movingAverageForecast } from "@/lib/forecast";

export async function GET(request: NextRequest) {
  const itemId = request.nextUrl.searchParams.get("itemId") ?? inventory[0].id;
  const item = inventory.find((candidate) => candidate.id === itemId) ?? inventory[0];

  return NextResponse.json({
    item,
    forecast: movingAverageForecast(item),
  });
}
