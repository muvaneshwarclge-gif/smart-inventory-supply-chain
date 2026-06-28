export type InventoryStatus = "HEALTHY" | "WATCH" | "LOW" | "CRITICAL";
export type AlertSeverity = "INFO" | "WARNING" | "CRITICAL";

export type Supplier = {
  id: string;
  name: string;
  category: string;
  region: string;
  rating: number;
  leadTime: number;
  reliability: number;
  contact: string;
};

export type DemandRecord = {
  month: string;
  unitsSold: number;
};

export type InventoryItem = {
  id: string;
  sku: string;
  name: string;
  category: string;
  stock: number;
  reorderPoint: number;
  reorderQty: number;
  unitCost: number;
  warehouse: string;
  status: InventoryStatus;
  supplierId: string;
  demandHistory: DemandRecord[];
};

export type Alert = {
  id: string;
  itemId?: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  resolved: boolean;
  createdAt: string;
};

export type ForecastPoint = {
  month: string;
  demand: number;
  forecast: number;
};

export type PurchaseRecommendation = {
  itemId: string;
  itemName: string;
  supplierName: string;
  recommendedQty: number;
  urgency: InventoryStatus;
  projectedStockoutDays: number;
  estimatedValue: number;
};
