"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Lock, Loader2, Mail } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function submit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await signIn("credentials", {
        email: formData.get("email"),
        password: formData.get("password"),
        redirect: false
      });

      if (result?.error) {
        setError("Invalid email or password.");
        return;
      }

      router.push("/admin");
      router.refresh();
    });
  }

  return (
    <form action={submit} className="glass-panel neon-border w-full max-w-md rounded-[1.8rem] p-7">
      <div className="text-center">
        <div className="mx-auto mb-4 grid size-20 place-items-center rounded-[1.5rem] bg-strawberry/15 text-strawberry shadow-neon">
          <Lock size={34} />
        </div>
        <h1 className="text-4xl font-black text-white drop-shadow-[0_0_20px_rgba(255,61,148,0.9)]">Admin Login</h1>
        <p className="mt-2 text-sm font-bold text-fuchsia-100/70">Secure access for authorized SPIN-OFF staff.</p>
      </div>
      <div className="mt-7 grid gap-4">
        <label className="grid gap-2 text-sm font-black text-fuchsia-100">
          Email Address
          <span className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-100/50" size={18} />
            <input name="email" type="email" required className="input-glow min-h-14 w-full rounded-2xl px-12" placeholder="admin@spinoff.local" />
          </span>
        </label>
        <label className="grid gap-2 text-sm font-black text-fuchsia-100">
          Password
          <span className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-100/50" size={18} />
            <input name="password" type="password" required className="input-glow min-h-14 w-full rounded-2xl px-12" placeholder="••••••••" />
          </span>
        </label>
        <div className="flex items-center justify-between text-sm font-bold text-fuchsia-100/80">
          <label className="flex items-center gap-2"><input type="checkbox" className="accent-strawberry" /> Remember Me</label>
          <button type="button" className="text-strawberry">Forgot Password</button>
        </div>
        <button disabled={isPending} className="neon-button flex min-h-14 items-center justify-center gap-2 rounded-2xl font-black text-white">
          {isPending ? <Loader2 className="animate-spin" size={18} /> : <Lock size={18} />} Login
        </button>
        <button type="button" className="rounded-2xl border border-pink-200/20 py-3 text-sm font-black text-pink-100">Reset Password</button>
        {error ? <p className="rounded-2xl bg-strawberry/15 p-3 text-sm font-bold text-pink-100">{error}</p> : null}
      </div>
    </form>
  );
}
