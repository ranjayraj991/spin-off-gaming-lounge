import { getServerSession } from "next-auth";
import { SessionStatus } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { fail, handleError, ok } from "@/lib/api";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const activeSessions = await prisma.gameSession.findMany({
      where: { status: { in: [SessionStatus.ACTIVE, SessionStatus.PAUSED] } },
      include: { customer: true, poolTable: true, ps5Station: true },
      orderBy: { startedAt: "asc" }
    });
    return ok(activeSessions);
  } catch (error) {
    return handleError(error);
  }
}
