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
        status: SessionStatus.PAUSED,
        ...(assetType === AssetType.POOL_TABLE ? { poolTableId: assetId } : { ps5StationId: assetId })
      }
    });
    if (!gameSession || !gameSession.pausedAt) return fail("No paused session found", 404);

    const pausedSeconds = gameSession.pausedSeconds + Math.floor((Date.now() - gameSession.pausedAt.getTime()) / 1000);
    const updated = await prisma.gameSession.update({
      where: { id: gameSession.id },
      data: { status: SessionStatus.ACTIVE, resumedAt: new Date(), pausedAt: null, pausedSeconds }
    });
    return ok(updated);
  } catch (error) {
    return handleError(error);
  }
}
