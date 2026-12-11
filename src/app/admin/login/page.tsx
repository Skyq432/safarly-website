import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getStaff } from "@/lib/session";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getStaff().catch(() => null)) redirect("/admin");
  return (
    <main id="content" className="flex min-h-screen items-center justify-center bg-[#152f40] px-5 py-12">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-[0_30px_80px_rgba(0,0,0,.35)]">
        <img src="/logo_safarly.png" alt="Safarly Travels" className="h-10 w-auto" />
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">Staff sign in</h1>
        <p className="mb-6 mt-1 text-sm text-[#5f707c]">Trips, requests and bookings.</p>
        <LoginForm />
      </div>
    </main>
  );
}
