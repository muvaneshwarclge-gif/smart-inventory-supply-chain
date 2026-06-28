import { PrismaClient } from "@prisma/client";
import { alerts, inventory, suppliers } from "../src/lib/demo-data";

const prisma = new PrismaClient();

async function main() {
  await prisma.alert.deleteMany();
  await prisma.demandRecord.deleteMany();
  await prisma.purchaseOrder.deleteMany();
  await prisma.inventoryItem.deleteMany();
  await prisma.supplier.deleteMany();

  for (const supplier of suppliers) {
    await prisma.supplier.create({
      data: supplier,
    });
  }

  for (const item of inventory) {
    await prisma.inventoryItem.create({
      data: {
        id: item.id,
        sku: item.sku,
        name: item.name,
        category: item.category,
        stock: item.stock,
        reorderPoint: item.reorderPoint,
        reorderQty: item.reorderQty,
        unitCost: item.unitCost,
        warehouse: item.warehouse,
        status: item.status,
        supplierId: item.supplierId,
        demandHistory: {
          create: item.demandHistory,
        },
      },
    });
  }

  for (const alert of alerts) {
    await prisma.alert.create({
      data: alert,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
