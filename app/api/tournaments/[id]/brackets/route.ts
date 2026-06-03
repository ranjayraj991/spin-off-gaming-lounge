import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { fail, handleError, ok } from "@/lib/api";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const { id } = await params;
    const players = await prisma.tournamentPlayer.findMany({
      where: { tournamentId: id },
      orderBy: [{ seed: "asc" }, { createdAt: "asc" }]
    });

    const matches = [];
    for (let index = 0; index < players.length; index += 2) {
      matches.push({
        tournamentId: id,
        round: 1,
        playerA: players[index].name,
        playerB: players[index + 1]?.name
      });
    }

    await prisma.tournamentMatch.deleteMany({ where: { tournamentId: id } });
    const created = await prisma.tournamentMatch.createMany({ data: matches });
    return ok({ created: created.count });
  } catch (error) {
    return handleError(error);
  }
}
