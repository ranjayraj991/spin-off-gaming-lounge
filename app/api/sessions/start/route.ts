import { getServerSession } from "next-auth";
import { AssetStatus, AssetType } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { fail, handleError, ok } from "@/lib/api";
import { sessionStartSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const user = session.user;

    const input = sessionStartSchema.parse(await request.json());
    const asset = input.assetType === AssetType.POOL_TABLE
      ? await prisma.poolTable.findUnique({ where: { id: input.assetId } })
      : await prisma.ps5Station.findUnique({ where: { id: input.assetId } });

    if (!asset) return fail("Asset not found", 404);
    if (asset.status === AssetStatus.OCCUPIED) return fail("Asset is already occupied", 409);

    const customer = input.customerPhone
      ? await prisma.customer.upsert({
          where: { phone: input.customerPhone },
          update: { name: input.customerName ?? "Guest" },
          create: { phone: input.customerPhone, name: input.customerName ?? "Guest" }
        })
      : null;

    const gameSession = await prisma.$transaction(async (tx) => {
      const created = await tx.gameSession.create({
        data: {
          assetType: input.assetType,
          hourlyRate: asset.hourlyRate,
          customerId: customer?.id,
          operatorId: user.id,
          ...(input.assetType === AssetType.POOL_TABLE ? { poolTableId: input.assetId } : { ps5StationId: input.assetId })
        }
      });

      if (input.assetType === AssetType.POOL_TABLE) {
        await tx.poolTable.update({ where: { id: input.assetId }, data: { status: AssetStatus.OCCUPIED } });
      } else {
        await tx.ps5Station.update({ where: { id: input.assetId }, data: { status: AssetStatus.OCCUPIED } });
      }

      return created;
    });

    return ok(gameSession, 201);
  } catch (error) {
    return handleError(error);
  }
}
