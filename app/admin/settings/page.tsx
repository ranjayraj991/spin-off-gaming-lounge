import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminSettingsPage() {
  return (
    <AdminShell>
    <section className="glass-panel rounded-clay p-5">
      <h2 className="text-3xl font-black text-white">Role & System Settings</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[
          ["Super Admin", "Full access to staff, pricing, bookings, customers, inventory, payments, tournaments, analytics, and settings."],
          ["Manager", "Bookings, timers, customers, and inventory. No system settings."],
          ["Staff", "Start/end timers, create bookings, and view availability only."]
        ].map(([role, copy]) => (
          <article key={role} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xl font-black text-white">{role}</h3>
            <p className="mt-3 text-sm font-bold leading-6 text-fuchsia-100/70">{copy}</p>
          </article>
        ))}
      </div>
    </section>
    </AdminShell>
  );
}
