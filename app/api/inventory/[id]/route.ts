import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { fail, handleError, ok } from "@/lib/api";
import { inventorySchema } from "@/lib/validation";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const { id } = await params;
    const input = inventorySchema.partial().parse(await request.json());
    const item = await prisma.inventoryItem.update({ where: { id }, data: input });
    return ok(item);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const { id } = await params;
    const item = await prisma.inventoryItem.update({ where: { id }, data: { isActive: false } });
    return ok(item);
  } catch (error) {
    return handleError(error);
  }
}
