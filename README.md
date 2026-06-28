# StockPilot - Smart Inventory & Supply Chain Management

StockPilot is a full-stack inventory control tower built with Next.js, Node.js API routes, PostgreSQL-ready Prisma models, and Redis alert publishing hooks.

## Features

- Stock level monitoring with SKU, warehouse, reorder point, supplier, and risk status views
- Demand forecasting using rolling average plus trend projection
- Supplier management with lead time, reliability, rating, region, and category scorecards
- Automated alerts and replenishment recommendations
- Report API for low-stock summaries, supplier scorecards, and purchase recommendations

## Tech Stack

- Next.js App Router and TypeScript
- Node.js API routes
- PostgreSQL with Prisma ORM
- Redis with `ioredis` for alert/event publishing
- Tailwind CSS, Recharts, and Lucide icons

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000`.

The dashboard runs immediately with demo data. To connect PostgreSQL and Redis, update `.env` and run:

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

## API Routes

- `GET /api/inventory` - inventory and stock monitoring data
- `GET /api/suppliers` - supplier directory and scorecards
- `GET /api/forecast?itemId=itm-1001` - demand forecast for a SKU
- `GET /api/alerts` - current automated alerts
- `POST /api/alerts` - publish replenishment alerts to Redis
- `GET /api/reports` - generated operations report

## Production Notes

This project is structured so the UI can demo without external services while the backend contracts are ready for PostgreSQL and Redis. For production, replace demo data reads with Prisma queries inside the API routes and run the alert publisher from a scheduler or background worker.
