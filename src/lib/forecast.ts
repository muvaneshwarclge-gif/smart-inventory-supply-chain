import type { ForecastPoint, InventoryItem, PurchaseRecommendation, Supplier } from "./types";

const nextMonths = ["Jul", "Aug", "Sep"];

export function movingAverageForecast(item: InventoryItem): ForecastPoint[] {
  const history = item.demandHistory;
  const points: ForecastPoint[] = history.map((record) => ({
    month: record.month,
    demand: record.unitsSold,
    forecast: record.unitsSold,
  }));

  const recent = history.slice(-3).map((record) => record.unitsSold);
  const trend = recent.length > 1 ? (recent[recent.length - 1] - recent[0]) / (recent.length - 1) : 0;
  let rolling = recent.reduce((sum, value) => sum + value, 0) / recent.length;

  nextMonths.forEach((month, index) => {
    rolling = rolling + trend * 0.55;
    points.push({
      month,
      demand: 0,
      forecast: Math.max(0, Math.round(rolling + index * trend * 0.25)),
    });
  });

  return points;
}

export function projectedDailyDemand(item: InventoryItem) {
  const forecast = movingAverageForecast(item).slice(-3);
  const monthlyAverage = forecast.reduce((sum, point) => sum + point.forecast, 0) / forecast.length;
  return Math.max(1, monthlyAverage / 30);
}

export function buildRecommendations(
  items: InventoryItem[],
  suppliers: Supplier[],
): PurchaseRecommendation[] {
  return items
    .map((item) => {
      const supplier = suppliers.find((candidate) => candidate.id === item.supplierId);
      const dailyDemand = projectedDailyDemand(item);
      const stockoutDays = Math.floor(item.stock / dailyDemand);
      const safetyStock = Math.ceil(dailyDemand * (supplier?.leadTime ?? 7) * 1.2);
      const recommendedQty =
        item.stock <= item.reorderPoint ? Math.max(item.reorderQty, safetyStock + item.reorderPoint - item.stock) : 0;

      return {
        itemId: item.id,
        itemName: item.name,
        supplierName: supplier?.name ?? "Unassigned",
        recommendedQty,
        urgency: item.status,
        projectedStockoutDays: stockoutDays,
        estimatedValue: Math.round(recommendedQty * item.unitCost),
      };
    })
    .filter((recommendation) => recommendation.recommendedQty > 0)
    .sort((a, b) => a.projectedStockoutDays - b.projectedStockoutDays);
}
