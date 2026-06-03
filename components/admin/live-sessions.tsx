"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock3 } from "lucide-react";
import { StatusPill } from "@/components/ui/status-pill";

type LiveSession = {
  id: string;
  status: string;
  startedAt: string;
  pausedSeconds: number;
  poolTable?: { name: string } | null;
  ps5Station?: { name: string } | null;
  customer?: { name: string; phone: string } | null;
};

function formatDuration(startedAt: string, pausedSeconds: number) {
  const elapsed = Math.max(0, Math.floor((Date.now() - new Date(startedAt).getTime()) / 1000) - pausedSeconds);
  const hours = Math.floor(elapsed / 3600);
  const minutes = Math.floor((elapsed % 3600) / 60);
  const seconds = elapsed % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}

export function LiveSessions() {
  const [sessions, setSessions] = useState<LiveSession[]>([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let mounted = true;
    async function load() {
      const response = await fetch("/api/sessions/active");
      const result = await response.json();
      if (mounted && result.ok) setSessions(result.data);
    }
    load();
    const refresh = window.setInterval(load, 5000);
    const timer = window.setInterval(() => setTick((value) => value + 1), 1000);
    return () => {
      mounted = false;
      window.clearInterval(refresh);
      window.clearInterval(timer);
    };
  }, []);

  const rows = useMemo(() => sessions, [sessions, tick]);

  return (
    <section className="glass-panel rounded-clay p-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black text-white">Live Timers</h2>
        <Clock3 className="text-strawberry" />
      </div>
      <div className="grid gap-3">
        {rows.length ? rows.map((session) => (
          <div key={session.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div>
              <p className="font-black text-white">{session.poolTable?.name ?? session.ps5Station?.name ?? "Session"}</p>
              <p className="text-sm font-bold text-fuchsia-100/60">{session.customer?.name ?? "Walk-in"}</p>
            </div>
            <div className="text-3xl font-black tabular-nums text-white drop-shadow-[0_0_18px_rgba(255,61,148,0.9)]">
              {formatDuration(session.startedAt, session.pausedSeconds)}
            </div>
            <StatusPill status={session.status} />
          </div>
        )) : <p className="rounded-2xl border border-white/10 bg-white/5 p-4 font-bold text-fuchsia-100/70">No live sessions running.</p>}
      </div>
    </section>
  );
}
