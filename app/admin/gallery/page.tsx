import { prisma } from "@/lib/db";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const photos = await prisma.galleryPhoto.findMany({ include: { album: true }, orderBy: { createdAt: "desc" }, take: 60 });
  return (
    <AdminShell>
    <section className="glass-panel rounded-clay p-5">
      <h2 className="text-3xl font-black text-white">Gallery Management</h2>
      <p className="mt-2 font-bold text-fuchsia-100/70">Cloudinary-backed upload/delete endpoints are scaffolded; connect credentials in `.env`.</p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {photos.map((photo) => (
          <div key={photo.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="font-black text-white">{photo.alt ?? "Gallery photo"}</p>
            <p className="mt-2 break-all text-xs font-bold text-fuchsia-100/60">{photo.secureUrl}</p>
          </div>
        ))}
      </div>
    </section>
    </AdminShell>
  );
}
