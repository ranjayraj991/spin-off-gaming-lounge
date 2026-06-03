import { Activity, CalendarCheck, CircleDollarSign, Gamepad2, Trophy, Users } from "lucide-react";
import { prisma } from "@/lib/db";
import { StatCard } from "@/components/ui/stat-card";
import { StatusPill } from "@/components/ui/status-pill";
import { SessionControl } from "@/components/admin/session-control";
import { AdminShell } from "@/components/admin/admin-shell";
import { LiveSessions } from "@/components/admin/live-sessions";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const monthStart = new Date(start.getFullYear(), start.getMonth(), 1);

  const [todayBookings, activeSessions, poolTables, ps5Stations, customers, todayInvoices, monthInvoices, tournaments] = await Promise.all([
    prisma.booking.count({ where: { startsAt: { gte: start } } }),
    prisma.gameSession.count({ where: { status: { in: ["ACTIVE", "PAUSED"] } } }),
    prisma.poolTable.findMany({ orderBy: { name: "asc" } }),
    prisma.ps5Station.findMany({ orderBy: { name: "asc" } }),
    prisma.customer.count(),
    prisma.invoice.findMany({ where: { createdAt: { gte: start } } }),
    prisma.invoice.findMany({ where: { createdAt: { gte: monthStart } } }),
    prisma.tournament.findMany({ orderBy: { startsAt: "desc" }, take: 4 })
  ]);

  const todayRevenue = todayInvoices.reduce((sum, invoice) => sum + Number(invoice.total), 0);
  const monthRevenue = monthInvoices.reduce((sum, invoice) => sum + Number(invoice.total), 0);
  const activePool = poolTables.filter((table) => table.status === "OCCUPIED").length;
  const activePs5 = ps5Stations.filter((station) => station.status === "OCCUPIED").length;

  return (
    <AdminShell>
    <div className="grid gap-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Today's Revenue" value={`₹${todayRevenue.toFixed(0)}`} detail="Invoices generated today" icon={CircleDollarSign} />
        <StatCard label="Active Games" value={String(activeSessions)} detail="Live or paused sessions" icon={Activity} />
        <StatCard label="Today's Bookings" value={String(todayBookings)} detail="Pool and PS5 reservations" icon={CalendarCheck} />
        <StatCard label="Customer Count" value={String(customers)} detail="Stored customer profiles" icon={Users} />
        <StatCard label="Active Pool Sessions" value={String(activePool)} detail="Occupied pool tables" icon={Trophy} />
        <StatCard label="Active PS5 Sessions" value={String(activePs5)} detail="Occupied console stations" icon={Gamepad2} />
        <StatCard label="Monthly Revenue" value={`₹${monthRevenue.toFixed(0)}`} detail="Current month invoice total" icon={CircleDollarSign} />
        <StatCard label="Tournament Status" value={tournaments[0]?.status ?? "DRAFT"} detail={tournaments[0]?.name ?? "No live tournament"} icon={Trophy} />
      </section>

      <SessionControl poolTables={poolTables} ps5Stations={ps5Stations} />
      <LiveSessions />

      <section className="grid gap-6 xl:grid-cols-2" id="analytics">
        <div className="glass-panel rounded-clay p-5">
          <h2 className="text-2xl font-black text-white">Real-Time Availability</h2>
          <div className="mt-5 grid gap-3">
            {[...poolTables, ...ps5Stations].map((asset) => (
              <div key={asset.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="font-black text-white">{asset.name}</span>
                <StatusPill status={asset.status} />
              </div>
            ))}
          </div>
        </div>
        <div className="glass-panel rounded-clay p-5">
          <h2 className="text-2xl font-black text-white">Tournament Feed</h2>
          <div className="mt-5 grid gap-3">
            {tournaments.length ? tournaments.map((tournament) => (
              <div key={tournament.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-black text-white">{tournament.name}</span>
                  <StatusPill status={tournament.status} />
                </div>
                <p className="mt-2 text-sm font-bold text-fuchsia-100/60">{tournament.game} · {tournament.startsAt.toLocaleDateString()}</p>
              </div>
            )) : <p className="text-fuchsia-100/70">No tournaments yet.</p>}
          </div>
        </div>
      </section>
    </div>
    </AdminShell>
  );
}
