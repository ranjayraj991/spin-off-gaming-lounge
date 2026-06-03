import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { BarChart3, CalendarDays, GalleryHorizontal, Package, Settings, Trophy, Users, Zap } from "lucide-react";

const nav = [
  ["Command", "/admin", Zap],
  ["Bookings", "/admin/bookings", CalendarDays],
  ["Customers", "/admin/customers", Users],
  ["Inventory", "/admin/inventory", Package],
  ["Tournaments", "/admin/tournaments", Trophy],
  ["Gallery", "/admin/gallery", GalleryHorizontal],
  ["Settings", "/admin/settings", Settings],
  ["Analytics", "/admin#analytics", BarChart3]
] as const;

export async function AdminShell({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/admin/login");

  return (
    <main className="min-h-screen cyber-grid">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-pink-300/20 bg-[#120526e6] p-5 backdrop-blur-xl lg:block">
        <div className="mb-8 text-3xl font-black text-white drop-shadow-[0_0_20px_rgba(255,61,148,0.9)]">SPIN-OFF</div>
        <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs font-black uppercase text-fuchsia-100/60">Signed in</p>
          <p className="mt-1 font-black text-white">{session.user.name}</p>
          <p className="text-sm font-bold text-strawberry">{session.user.role}</p>
        </div>
        <nav className="grid gap-2">
          {nav.map(([label, href, Icon]) => (
            <Link key={label} href={href} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black text-fuchsia-100/75 transition hover:bg-strawberry/15 hover:text-white">
              <Icon size={18} /> {label}
            </Link>
          ))}
        </nav>
      </aside>
      <section className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-pink-300/20 bg-[#120526cc] px-4 py-4 backdrop-blur-xl lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase text-strawberry">SPIN-OFF Command Center</p>
              <h1 className="text-2xl font-black text-white">Business Operations</h1>
            </div>
            <Link href="/" className="rounded-full border border-pink-200/30 px-4 py-2 text-sm font-black text-pink-100">View Site</Link>
          </div>
        </header>
        <div className="p-4 lg:p-8">{children}</div>
      </section>
    </main>
  );
}
