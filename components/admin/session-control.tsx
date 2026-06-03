"use client";

import { useState, useTransition } from "react";
import { CirclePause, CirclePlay, Square, TimerReset } from "lucide-react";

type Asset = {
  id: string;
  name: string;
  status: string;
  hourlyRate: unknown;
};

export function SessionControl({ poolTables, ps5Stations }: { poolTables: Asset[]; ps5Stations: Asset[] }) {
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function request(path: string, body: Record<string, unknown>) {
    setMessage(null);
    startTransition(async () => {
      const response = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const result = await response.json();
      setMessage(result.ok ? "Operation synced." : result.error ?? "Operation failed.");
    });
  }

  return (
    <div className="glass-panel rounded-clay p-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black text-white">Live Session Control</h2>
        <TimerReset className="text-strawberry" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {[...poolTables.map((asset) => ({ ...asset, assetType: "POOL_TABLE" })), ...ps5Stations.map((asset) => ({ ...asset, assetType: "PS5_STATION" }))].map((asset) => (
          <div key={asset.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-black text-white">{asset.name}</p>
                <p className="text-sm font-bold text-fuchsia-100/60">{asset.status}</p>
              </div>
              <div className="flex gap-2">
                <button disabled={isPending} onClick={() => request("/api/sessions/start", { assetType: asset.assetType, assetId: asset.id })} className="grid size-10 place-items-center rounded-xl bg-emerald-400/15 text-emerald-100"><CirclePlay size={18} /></button>
                <button disabled={isPending} onClick={() => request("/api/sessions/pause", { assetType: asset.assetType, assetId: asset.id })} className="grid size-10 place-items-center rounded-xl bg-amber-400/15 text-amber-100"><CirclePause size={18} /></button>
                <button disabled={isPending} onClick={() => request("/api/sessions/end", { assetType: asset.assetType, assetId: asset.id })} className="grid size-10 place-items-center rounded-xl bg-strawberry/15 text-pink-100"><Square size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {message ? <p className="mt-4 rounded-2xl bg-white/8 p-3 text-sm font-bold text-fuchsia-100">{message}</p> : null}
    </div>
  );
}
