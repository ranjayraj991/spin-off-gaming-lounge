import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { fail, handleError, ok } from "@/lib/api";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const { id } = await params;
    const body = await request.json();
    const player = await prisma.tournamentPlayer.create({
      data: {
        tournamentId: id,
        name: String(body.name),
        phone: body.phone ? String(body.phone) : undefined
      }
    });
    return ok(player, 201);
  } catch (error) {
    return handleError(error);
  }
}
