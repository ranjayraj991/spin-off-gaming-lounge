import { prisma } from "@/lib/db";
import { StatusPill } from "@/components/ui/status-pill";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const bookings = await prisma.booking.findMany({
    include: { customer: true, poolTable: true, ps5Station: true },
    orderBy: { startsAt: "desc" },
    take: 80
  });

  return (
    <AdminShell>
    <section className="glass-panel rounded-clay p-5">
      <h2 className="text-3xl font-black text-white">Booking Management</h2>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-fuchsia-100/60">
            <tr>
              <th className="p-3">Customer</th>
              <th className="p-3">Asset</th>
              <th className="p-3">Date</th>
              <th className="p-3">Time</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} className="border-t border-white/10">
                <td className="p-3 font-bold text-white">{booking.customer.name}<br /><span className="text-fuchsia-100/60">{booking.customer.phone}</span></td>
                <td className="p-3 font-bold text-fuchsia-100">{booking.poolTable?.name ?? booking.ps5Station?.name ?? booking.assetType}</td>
                <td className="p-3 font-bold text-fuchsia-100">{booking.startsAt.toLocaleDateString()}</td>
                <td className="p-3 font-bold text-fuchsia-100">{booking.startsAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                <td className="p-3"><StatusPill status={booking.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    </AdminShell>
  );
}
