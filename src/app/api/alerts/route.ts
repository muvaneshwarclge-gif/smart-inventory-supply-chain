import { NextResponse } from "next/server";
import { alerts, inventory } from "@/lib/demo-data";
import { buildRecommendations } from "@/lib/forecast";
import { suppliers } from "@/lib/demo-data";
import { publishAlert } from "@/lib/redis";

export async function GET() {
  return NextResponse.json({ data: alerts });
}

export async function POST() {
  const recommendations = buildRecommendations(inventory, suppliers);
  const payload = {
    generatedAt: new Date().toISOString(),
    recommendations,
    message: `${recommendations.length} replenishment recommendations generated.`,
  };

  const delivery = await publishAlert("inventory.alerts", payload);
  return NextResponse.json({ data: payload, delivery });
}
