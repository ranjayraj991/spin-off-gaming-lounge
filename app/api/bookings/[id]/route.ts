import { getServerSession } from "next-auth";
import { BookingStatus } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { fail, handleError, ok } from "@/lib/api";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const { id } = await params;
    const body = await request.json();
    const booking = await prisma.booking.update({
      where: { id },
      data: {
        status: body.status as BookingStatus | undefined,
        startsAt: body.startsAt ? new Date(body.startsAt) : undefined,
        endsAt: body.endsAt ? new Date(body.endsAt) : undefined,
        notes: body.notes
      }
    });
    return ok(booking);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const { id } = await params;
    await prisma.booking.update({ where: { id }, data: { status: BookingStatus.CANCELLED } });
    return ok({ id, status: BookingStatus.CANCELLED });
  } catch (error) {
    return handleError(error);
  }
}
