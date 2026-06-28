import { NextResponse } from "next/server";
import { getDashboardData } from "@/lib/dashboard";

export async function GET() {
  const dashboard = getDashboardData();
  const report = {
    generatedAt: new Date().toISOString(),
    summary: dashboard.metrics,
    lowStockItems: dashboard.inventory.filter((item) => item.status === "LOW" || item.status === "CRITICAL"),
    supplierScorecard: dashboard.suppliers.map((supplier) => ({
      name: supplier.name,
      reliability: supplier.reliability,
      leadTime: supplier.leadTime,
      rating: supplier.rating,
    })),
    recommendations: dashboard.recommendations,
  };

  return NextResponse.json({ data: report });
}
