import { prisma } from "@/lib/db";
import { handleError, ok } from "@/lib/api";
import { tournamentSchema } from "@/lib/validation";

export async function GET() {
  try {
    const tournaments = await prisma.tournament.findMany({
      include: { players: true, matches: true },
      orderBy: { startsAt: "desc" }
    });
    return ok(tournaments);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const input = tournamentSchema.parse(await request.json());
    const tournament = await prisma.tournament.create({ data: input });
    return ok(tournament, 201);
  } catch (error) {
    return handleError(error);
  }
}
