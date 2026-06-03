import { prisma } from "@/lib/db";
import { StatusPill } from "@/components/ui/status-pill";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function AdminTournamentsPage() {
  const tournaments = await prisma.tournament.findMany({ include: { players: true, matches: true }, orderBy: { startsAt: "desc" } });
  return (
    <AdminShell>
    <section className="glass-panel rounded-clay p-5">
      <h2 className="text-3xl font-black text-white">Tournament Management</h2>
      <div className="mt-5 grid gap-4">
        {tournaments.map((tournament) => (
          <article key={tournament.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-black text-white">{tournament.name}</h3>
                <p className="text-sm font-bold text-fuchsia-100/70">{tournament.game} · {tournament.startsAt.toLocaleString()}</p>
              </div>
              <StatusPill status={tournament.status} />
            </div>
            <p className="mt-3 text-sm font-bold text-fuchsia-100/70">Players: {tournament.players.length} · Matches: {tournament.matches.length} · Winner: {tournament.winnerName ?? "TBD"}</p>
          </article>
        ))}
      </div>
    </section>
    </AdminShell>
  );
}
