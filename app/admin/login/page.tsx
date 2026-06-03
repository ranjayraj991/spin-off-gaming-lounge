import { LoginForm } from "@/components/admin/login-form";

export default function AdminLoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-12">
      <div className="absolute inset-0 cyber-grid opacity-50" />
      <div className="absolute left-1/4 top-1/4 size-72 rounded-full bg-strawberry/20 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/5 size-72 rounded-full bg-mint/10 blur-3xl" />
      <LoginForm />
    </main>
  );
}
