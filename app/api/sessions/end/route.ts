import { getServerSession } from "next-auth";
import { AssetStatus, AssetType, NotificationChannel, SessionStatus } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { calculateBill } from "@/lib/billing";
import { prisma } from "@/lib/db";
import { fail, handleError, ok } from "@/lib/api";
import { queueNotification } from "@/lib/integrations/notifications";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const { assetType, assetId } = await request.json();

    const gameSession = await prisma.gameSession.findFirst({
      where: {
        status: { in: [SessionStatus.ACTIVE, SessionStatus.PAUSED] },
        ...(assetType === AssetType.POOL_TABLE ? { poolTableId: assetId } : { ps5StationId: assetId })
      },
      include: { customer: true }
    });
    if (!gameSession) return fail("No active session found", 404);

    const endedAt = new Date();
    const bill = calculateBill({
      startedAt: gameSession.startedAt,
      endedAt,
      pausedSeconds: gameSession.pausedSeconds,
      hourlyRate: Number(gameSession.hourlyRate)
    });

    const result = await prisma.$transaction(async (tx) => {
      const updatedSession = await tx.gameSession.update({
        where: { id: gameSession.id },
        data: { status: SessionStatus.ENDED, endedAt }
      });
      const invoice = await tx.invoice.create({
        data: {
          sessionId: gameSession.id,
          customerId: gameSession.customerId,
          durationMins: bill.durationMins,
          subtotal: bill.subtotal,
          tax: bill.tax,
          total: bill.total
        }
      });
      if (assetType === AssetType.POOL_TABLE) {
        await tx.poolTable.update({ where: { id: assetId }, data: { status: AssetStatus.AVAILABLE } });
      } else {
        await tx.ps5Station.update({ where: { id: assetId }, data: { status: AssetStatus.AVAILABLE } });
      }
      if (gameSession.customerId) {
        await tx.customer.update({
          where: { id: gameSession.customerId },
          data: {
            visitCount: { increment: 1 },
            totalSpending: { increment: bill.total },
            lastVisitAt: endedAt
          }
        });
      }
      return { session: updatedSession, invoice };
    });

    if (gameSession.customer?.phone) {
      await queueNotification({
        channel: NotificationChannel.WHATSAPP,
        recipient: gameSession.customer.phone,
        body: `SPIN-OFF session ended. Duration: ${bill.durationMins} mins. Amount: ₹${bill.total}.`
      });
    }

    return ok(result);
  } catch (error) {
    return handleError(error);
  }
}
