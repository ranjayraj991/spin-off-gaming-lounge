import { PrismaClient, InventoryCategory, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL ?? "admin@spinoff.local";
  const password = process.env.ADMIN_PASSWORD ?? "ChangeMeNow123!";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash, role: Role.SUPER_ADMIN, isActive: true },
    create: {
      name: "SPIN-OFF Super Admin",
      email,
      passwordHash,
      role: Role.SUPER_ADMIN
    }
  });

  for (const name of ["Pool Table 1", "Pool Table 2"]) {
    await prisma.poolTable.upsert({
      where: { name },
      update: {},
      create: { name, hourlyRate: 300 }
    });
  }

  for (const name of ["PS5 Station 1", "PS5 Station 2"]) {
    await prisma.ps5Station.upsert({
      where: { name },
      update: {},
      create: { name, hourlyRate: 300 }
    });
  }

  const items = [
    ["Lays", InventoryCategory.SNACK, 24, 8, 20],
    ["Kurkure", InventoryCategory.SNACK, 18, 8, 20],
    ["Pepsi", InventoryCategory.DRINK, 30, 10, 35],
    ["Cola", InventoryCategory.DRINK, 30, 10, 35],
    ["Red Bull", InventoryCategory.ENERGY_DRINK, 16, 6, 125],
    ["Coffee", InventoryCategory.COFFEE, 40, 10, 50]
  ] as const;

  for (const [name, category, quantity, lowStockAt, unitPrice] of items) {
    const existing = await prisma.inventoryItem.findFirst({ where: { name } });
    if (!existing) {
      await prisma.inventoryItem.create({ data: { name, category, quantity, lowStockAt, unitPrice } });
    }
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
