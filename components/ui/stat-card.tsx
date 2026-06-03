import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
};

export function StatCard({ label, value, detail, icon: Icon }: StatCardProps) {
  return (
    <div className="glass-panel neon-border rounded-clay p-5">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-sm font-black text-fuchsia-100/80">{label}</span>
        <span className="grid size-10 place-items-center rounded-2xl bg-strawberry/15 text-strawberry shadow-neon">
          <Icon size={20} />
        </span>
      </div>
      <div className="text-3xl font-black text-white">{value}</div>
      <p className="mt-2 text-sm font-semibold text-fuchsia-100/70">{detail}</p>
    </div>
  );
}
