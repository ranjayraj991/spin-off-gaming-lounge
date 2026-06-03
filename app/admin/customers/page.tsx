import { prisma } from "@/lib/db";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const customers = await prisma.customer.findMany({ orderBy: { updatedAt: "desc" }, take: 100 });
  return (
    <AdminShell>
    <section className="glass-panel rounded-clay p-5">
      <h2 className="text-3xl font-black text-white">Customer Database</h2>
      <div className="mt-5 grid gap-3">
        {customers.map((customer) => (
          <div key={customer.id} className="grid gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 md:grid-cols-5">
            <span className="font-black text-white">{customer.name}</span>
            <span className="font-bold text-fuchsia-100/75">{customer.phone}</span>
            <span className="font-bold text-fuchsia-100/75">Visits: {customer.visitCount}</span>
            <span className="font-bold text-fuchsia-100/75">Spent: ₹{Number(customer.totalSpending).toFixed(0)}</span>
            <span className="font-bold text-fuchsia-100/75">{customer.lastVisitAt?.toLocaleDateString() ?? "No visits"}</span>
          </div>
        ))}
      </div>
    </section>
    </AdminShell>
  );
}
