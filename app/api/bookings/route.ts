import { AssetType } from "@prisma/client";
import { prisma } from "@/lib/db";
import { assertNoDoubleBooking } from "@/lib/availability";
import { fail, handleError, ok } from "@/lib/api";
import { bookingSchema } from "@/lib/validation";
import { notifyBookingConfirmed } from "@/lib/integrations/notifications";

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: { customer: true, poolTable: true, ps5Station: true },
      orderBy: { startsAt: "desc" },
      take: 100
    });
    return ok(bookings);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const input = bookingSchema.parse(await request.json());

    const assets = input.assetType === AssetType.POOL_TABLE
      ? await prisma.poolTable.findMany({ where: { isActive: true }, orderBy: { name: "asc" } })
      : await prisma.ps5Station.findMany({ where: { isActive: true }, orderBy: { name: "asc" } });

    const assetId = input.assetId ?? assets[0]?.id;
    if (!assetId) return fail("No active asset is configured for this booking type", 409);

    await assertNoDoubleBooking({ assetType: input.assetType, assetId, startsAt: input.startsAt, endsAt: input.endsAt });

    const customer = await prisma.customer.upsert({
      where: { phone: input.phone },
      update: { name: input.name, email: input.email || undefined },
      create: { name: input.name, phone: input.phone, email: input.email || undefined }
    });

    const booking = await prisma.booking.create({
      data: {
        customerId: customer.id,
        assetType: input.assetType,
        startsAt: input.startsAt,
        endsAt: input.endsAt,
        notes: input.notes,
        ...(input.assetType === AssetType.POOL_TABLE ? { poolTableId: assetId } : { ps5StationId: assetId })
      },
      include: { customer: true, poolTable: true, ps5Station: true }
    });

    const assetName = booking.poolTable?.name ?? booking.ps5Station?.name ?? "your slot";
    const message = `SPIN-OFF booking confirmed for ${assetName} on ${booking.startsAt.toLocaleString()}.`;
    await notifyBookingConfirmed(input.phone, message, input.email || undefined);

    return ok({ booking, message }, 201);
  } catch (error) {
    if (error instanceof Error && error.message.includes("already booked")) return fail(error.message, 409);
    return handleError(error);
  }
}
