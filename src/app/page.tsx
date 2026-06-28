import {
  AlertTriangle,
  ArrowDownToLine,
  Bell,
  Boxes,
  Building2,
  CheckCircle2,
  Clock3,
  FileBarChart,
  PackageCheck,
  Radar,
  RefreshCw,
  Search,
  Truck,
} from "lucide-react";
import { ForecastChart } from "@/components/forecast-chart";
import { getDashboardData } from "@/lib/dashboard";
import type { AlertSeverity, InventoryStatus } from "@/lib/types";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const statusStyles: Record<InventoryStatus, string> = {
  HEALTHY: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  WATCH: "bg-amber-50 text-amber-700 ring-amber-200",
  LOW: "bg-orange-50 text-orange-700 ring-orange-200",
  CRITICAL: "bg-rose-50 text-rose-700 ring-rose-200",
};

const alertStyles: Record<AlertSeverity, string> = {
  INFO: "border-sky-200 bg-sky-50 text-sky-800",
  WARNING: "border-amber-200 bg-amber-50 text-amber-800",
  CRITICAL: "border-rose-200 bg-rose-50 text-rose-800",
};

export default function Home() {
  const dashboard = getDashboardData();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <aside className="fixed inset-y-0 left-0 hidden w-20 border-r border-slate-200 bg-white lg:flex lg:flex-col lg:items-center lg:py-6">
        <div className="flex size-11 items-center justify-center rounded-lg bg-teal-700 text-white">
          <Boxes size={24} />
        </div>
        <nav className="mt-10 flex flex-col gap-3">
          {[PackageCheck, Radar, Building2, Bell, FileBarChart].map((Icon, index) => (
            <button
              key={index}
              className="flex size-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-teal-700"
              title={["Inventory", "Forecasting", "Suppliers", "Alerts", "Reports"][index]}
            >
              <Icon size={20} />
            </button>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-20">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex min-h-20 flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <p className="text-sm font-medium text-teal-700">StockPilot Control Tower</p>
              <h1 className="text-2xl font-semibold tracking-normal text-slate-950 md:text-3xl">
                Smart Inventory & Supply Chain Management
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex h-10 w-full min-w-52 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-500 md:w-72">
                <Search size={17} />
                <span>Search SKU, supplier, warehouse</span>
              </label>
              <button className="flex h-10 items-center gap-2 rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white hover:bg-teal-800">
                <RefreshCw size={16} />
                Sync
              </button>
              <button className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                <ArrowDownToLine size={16} />
                Export
              </button>
            </div>
          </div>
        </header>

        <section className="px-5 py-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard icon={<Boxes size={20} />} label="Tracked SKUs" value={dashboard.metrics.totalSkus.toString()} />
            <MetricCard
              icon={<PackageCheck size={20} />}
              label="Inventory Value"
              value={money.format(dashboard.metrics.inventoryValue)}
            />
            <MetricCard icon={<AlertTriangle size={20} />} label="Low Stock Items" value={dashboard.metrics.lowStock.toString()} />
            <MetricCard
              icon={<Truck size={20} />}
              label="Supplier Reliability"
              value={`${dashboard.metrics.supplierReliability.toFixed(1)}%`}
            />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Demand Forecasting</h2>
                  <p className="text-sm text-slate-500">Moving average plus trend projection for top-selling SKU.</p>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-teal-50 px-3 py-2 text-sm font-medium text-teal-800">
                  <Radar size={16} />
                  3-month outlook
                </span>
              </div>
              <ForecastChart data={dashboard.forecast} />
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Automated Alerts</h2>
                <span className="rounded-lg bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                  {dashboard.metrics.openAlerts} open
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {dashboard.alerts.map((alert) => (
                  <article key={alert.id} className={`rounded-lg border p-3 ${alertStyles[alert.severity]}`}>
                    <div className="flex items-start gap-3">
                      <Bell className="mt-0.5 shrink-0" size={18} />
                      <div>
                        <h3 className="text-sm font-semibold">{alert.title}</h3>
                        <p className="mt-1 text-sm leading-6">{alert.message}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-6 rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold">Stock Level Monitoring</h2>
                <p className="text-sm text-slate-500">Live reorder thresholds, warehouse availability, and inventory risk.</p>
              </div>
              <button className="flex h-10 w-fit items-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                <FileBarChart size={16} />
                Generate Report
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3">SKU</th>
                    <th className="px-5 py-3">Item</th>
                    <th className="px-5 py-3">Warehouse</th>
                    <th className="px-5 py-3">Stock</th>
                    <th className="px-5 py-3">Reorder Point</th>
                    <th className="px-5 py-3">Supplier</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dashboard.inventory.map((item) => {
                    const supplier = dashboard.suppliers.find((candidate) => candidate.id === item.supplierId);
                    return (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4 font-mono text-xs text-slate-500">{item.sku}</td>
                        <td className="px-5 py-4 font-medium text-slate-900">{item.name}</td>
                        <td className="px-5 py-4 text-slate-600">{item.warehouse}</td>
                        <td className="px-5 py-4 text-slate-900">{item.stock.toLocaleString()}</td>
                        <td className="px-5 py-4 text-slate-600">{item.reorderPoint.toLocaleString()}</td>
                        <td className="px-5 py-4 text-slate-600">{supplier?.name}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyles[item.status]}`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold">Supplier Management</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {dashboard.suppliers.map((supplier) => (
                  <article key={supplier.id} className="rounded-lg border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-900">{supplier.name}</h3>
                        <p className="mt-1 text-sm text-slate-500">{supplier.category}</p>
                      </div>
                      <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-sm font-semibold text-emerald-700">
                        {supplier.rating.toFixed(1)}
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <span className="flex items-center gap-2 text-slate-600">
                        <Clock3 size={15} /> {supplier.leadTime} days
                      </span>
                      <span className="flex items-center gap-2 text-slate-600">
                        <CheckCircle2 size={15} /> {supplier.reliability}%
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-500">{supplier.region}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold">Automated Replenishment Report</h2>
              <div className="mt-4 space-y-3">
                {dashboard.recommendations.map((recommendation) => (
                  <article key={recommendation.itemId} className="rounded-lg border border-slate-200 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-900">{recommendation.itemName}</h3>
                        <p className="mt-1 text-sm text-slate-500">{recommendation.supplierName}</p>
                      </div>
                      <span className={`w-fit rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyles[recommendation.urgency]}`}>
                        {recommendation.projectedStockoutDays} days cover
                      </span>
                    </div>
                    <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <p className="rounded-lg bg-slate-50 p-3">
                        <span className="block text-slate-500">Recommended PO</span>
                        <strong className="text-slate-950">{recommendation.recommendedQty.toLocaleString()} units</strong>
                      </p>
                      <p className="rounded-lg bg-slate-50 p-3">
                        <span className="block text-slate-500">Estimated Value</span>
                        <strong className="text-slate-950">{money.format(recommendation.estimatedValue)}</strong>
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

function MetricCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">{icon}</div>
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Live</span>
      </div>
      <p className="mt-5 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-normal text-slate-950">{value}</p>
    </article>
  );
}
