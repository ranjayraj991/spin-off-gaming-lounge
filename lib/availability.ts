import { AssetStatus, AssetType, BookingStatus } from "@prisma/client";
import { prisma } from "@/lib/db";

export async function getAvailability(startsAt?: Date, endsAt?: Date) {
  const [poolTables, ps5Stations] = await Promise.all([
    prisma.poolTable.findMany({ orderBy: { name: "asc" } }),
    prisma.ps5Station.findMany({ orderBy: { name: "asc" } })
  ]);

  if (!startsAt || !endsAt) {
    return { poolTables, ps5Stations };
  }

  const bookings = await prisma.booking.findMany({
    where: {
      status: { in: [BookingStatus.CONFIRMED, BookingStatus.PENDING] },
      startsAt: { lt: endsAt },
      endsAt: { gt: startsAt }
    }
  });

  const bookedPool = new Set(bookings.map((booking) => booking.poolTableId).filter(Boolean));
  const bookedPs5 = new Set(bookings.map((booking) => booking.ps5StationId).filter(Boolean));

  return {
    poolTables: poolTables.map((table) => ({
      ...table,
      status: bookedPool.has(table.id) ? AssetStatus.OCCUPIED : table.status
    })),
    ps5Stations: ps5Stations.map((station) => ({
      ...station,
      status: bookedPs5.has(station.id) ? AssetStatus.OCCUPIED : station.status
    }))
  };
}

export async function assertNoDoubleBooking(input: {
  assetType: AssetType;
  assetId: string;
  startsAt: Date;
  endsAt: Date;
}) {
  const conflict = await prisma.booking.findFirst({
    where: {
      status: { in: [BookingStatus.CONFIRMED, BookingStatus.PENDING] },
      startsAt: { lt: input.endsAt },
      endsAt: { gt: input.startsAt },
      ...(input.assetType === AssetType.POOL_TABLE
        ? { poolTableId: input.assetId }
        : { ps5StationId: input.assetId })
    }
  });

  if (conflict) {
    throw new Error("Selected slot is already booked");
  }
}
