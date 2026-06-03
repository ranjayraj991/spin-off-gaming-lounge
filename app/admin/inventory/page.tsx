import { prisma } from "@/lib/db";
import { StatusPill } from "@/components/ui/status-pill";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function AdminInventoryPage() {
  const items = await prisma.inventoryItem.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] });
  return (
    <AdminShell>
    <section className="glass-panel rounded-clay p-5">
      <h2 className="text-3xl font-black text-white">Inventory Management</h2>
      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-black text-white">{item.name}</h3>
              <StatusPill status={item.quantity <= item.lowStockAt ? "LOW STOCK" : "AVAILABLE"} />
            </div>
            <p className="mt-3 text-sm font-bold text-fuchsia-100/70">{item.category.replaceAll("_", " ")}</p>
            <p className="mt-2 text-2xl font-black text-white">{item.quantity} units</p>
            <p className="text-sm font-bold text-fuchsia-100/60">Low alert at {item.lowStockAt} · ₹{Number(item.unitPrice).toFixed(0)}</p>
          </article>
        ))}
      </div>
    </section>
    </AdminShell>
  );
}
