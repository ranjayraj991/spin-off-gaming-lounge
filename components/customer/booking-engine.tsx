"use client";

import { useState, useTransition } from "react";
import { CalendarClock, Gamepad2, Loader2, Trophy } from "lucide-react";

type BookingResponse = {
  ok: boolean;
  data?: { booking: { id: string }; message: string };
  error?: string;
};

export function BookingEngine() {
  const [assetType, setAssetType] = useState<"POOL_TABLE" | "PS5_STATION">("POOL_TABLE");
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function submit(formData: FormData) {
    setSuccess(null);
    setError(null);
    const date = String(formData.get("date"));
    const time = String(formData.get("time"));
    const startsAt = new Date(`${date}T${time}:00`);
    const endsAt = new Date(startsAt.getTime() + 60 * 60 * 1000);

    const payload = {
      assetType,
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      startsAt,
      endsAt
    };

    startTransition(async () => {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = (await response.json()) as BookingResponse;
      if (!result.ok) {
        setError(result.error ?? "Booking failed");
        return;
      }
      setSuccess(result.data?.message ?? "Booking confirmed. See you at SPIN-OFF.");
    });
  }

  return (
    <form action={submit} id="booking" className="glass-panel neon-border relative w-full rounded-[1.75rem] p-5 lg:p-7">
      <div className="pointer-events-none absolute -inset-1 -z-10 rounded-[1.9rem] bg-gradient-to-br from-strawberry/70 via-mint/10 to-magenta/70 blur-xl" />
      <h2 className="text-3xl font-black text-white">Book Your Slot</h2>
      <p className="mt-2 text-sm font-black text-pink-100 drop-shadow-[0_0_12px_rgba(255,61,148,0.9)]">4 slots booked in the last hour</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setAssetType("POOL_TABLE")}
          aria-pressed={assetType === "POOL_TABLE"}
          className="flex min-h-16 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/8 px-4 font-black text-white transition hover:-translate-y-0.5 aria-pressed:bg-gradient-to-r aria-pressed:from-strawberry aria-pressed:to-violet-600"
        >
          <Trophy size={18} /> Pool Table
        </button>
        <button
          type="button"
          onClick={() => setAssetType("PS5_STATION")}
          aria-pressed={assetType === "PS5_STATION"}
          className="flex min-h-16 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/8 px-4 font-black text-white transition hover:-translate-y-0.5 aria-pressed:bg-gradient-to-r aria-pressed:from-strawberry aria-pressed:to-violet-600"
        >
          <Gamepad2 size={18} /> PlayStation 5
        </button>
      </div>

      <div className="mt-5 grid gap-4">
        <label className="grid gap-2 text-sm font-black text-fuchsia-100">
          Your Name
          <input name="name" required placeholder="Enter your name" className="input-glow min-h-14 rounded-2xl px-4" />
        </label>
        <label className="grid gap-2 text-sm font-black text-fuchsia-100">
          Phone Number
          <input name="phone" required type="tel" placeholder="+91 00000 00000" className="input-glow min-h-14 rounded-2xl px-4" />
        </label>
        <label className="grid gap-2 text-sm font-black text-fuchsia-100">
          Email
          <input name="email" type="email" placeholder="Optional confirmation email" className="input-glow min-h-14 rounded-2xl px-4" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-black text-fuchsia-100">
            Select Date
            <input name="date" required type="date" className="input-glow min-h-14 rounded-2xl px-4" />
          </label>
          <label className="grid gap-2 text-sm font-black text-fuchsia-100">
            Select Time
            <input name="time" required type="time" className="input-glow min-h-14 rounded-2xl px-4" />
          </label>
        </div>
        <button disabled={isPending} className="neon-button mt-2 flex min-h-16 items-center justify-center gap-3 rounded-2xl px-5 text-base font-black text-white disabled:opacity-70">
          {isPending ? <Loader2 className="animate-spin" size={20} /> : <CalendarClock size={20} />}
          CONFIRM MY SLOT
        </button>
        {success ? <p className="rounded-2xl bg-emerald-300/14 p-4 text-sm font-bold text-emerald-100">{success}</p> : null}
        {error ? <p className="rounded-2xl bg-strawberry/14 p-4 text-sm font-bold text-pink-100">{error}</p> : null}
      </div>
    </form>
  );
}
