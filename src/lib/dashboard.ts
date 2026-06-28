import { alerts, inventory, suppliers } from "./demo-data";
import { buildRecommendations, movingAverageForecast } from "./forecast";

export function getDashboardData() {
  const totalSkus = inventory.length;
  const inventoryValue = inventory.reduce((sum, item) => sum + item.stock * item.unitCost, 0);
  const lowStock = inventory.filter((item) => item.status === "LOW" || item.status === "CRITICAL").length;
  const supplierReliability =
    suppliers.reduce((sum, supplier) => sum + supplier.reliability, 0) / Math.max(1, suppliers.length);

  return {
    inventory,
    suppliers,
    alerts,
    recommendations: buildRecommendations(inventory, suppliers),
    forecast: movingAverageForecast(inventory[0]),
    metrics: {
      totalSkus,
      inventoryValue,
      lowStock,
      supplierReliability,
      openAlerts: alerts.filter((alert) => !alert.resolved).length,
    },
  };
}
