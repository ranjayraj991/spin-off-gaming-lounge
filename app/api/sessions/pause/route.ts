import { getServerSession } from "next-auth";
import { AssetType, SessionStatus } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { fail, handleError, ok } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const { assetType, assetId } = await request.json();

    const gameSession = await prisma.gameSession.findFirst({
      where: {
        status: SessionStatus.ACTIVE,
        ...(assetType === AssetType.POOL_TABLE ? { poolTableId: assetId } : { ps5StationId: assetId })
      }
    });
    if (!gameSession) return fail("No active session found", 404);

    const updated = await prisma.gameSession.update({
      where: { id: gameSession.id },
      data: { status: SessionStatus.PAUSED, pausedAt: new Date() }
    });
    return ok(updated);
  } catch (error) {
    return handleError(error);
  }
}
