import { prisma } from "@/lib/db";
import { handleError, ok } from "@/lib/api";
import { inventorySchema } from "@/lib/validation";

export async function GET() {
  try {
    return ok(await prisma.inventoryItem.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] }));
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const input = inventorySchema.parse(await request.json());
    const item = await prisma.inventoryItem.create({ data: input });
    return ok(item, 201);
  } catch (error) {
    return handleError(error);
  }
}
