"use client";
import { useActionState } from "react";
import { login, type FormState } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(login, undefined);
  return (
    <form action={action} className="space-y-4" noValidate>
      {state?.error && <p role="alert" className="rounded-lg bg-[#f8e6e4] px-3 py-2.5 text-sm text-[#9a3b30]">{state.error}</p>}
      <label className="block text-sm font-medium">Email
        <input name="email" type="email" autoComplete="username" required className="mt-1.5 block w-full rounded-lg border border-[#cfd8de] px-3 py-2.5" />
      </label>
      <label className="block text-sm font-medium">Password
        <input name="password" type="password" autoComplete="current-password" required className="mt-1.5 block w-full rounded-lg border border-[#cfd8de] px-3 py-2.5" />
      </label>
      <button disabled={pending} className="w-full rounded-full bg-gradient-to-r from-[#f0c884] to-[#b9803d] px-5 py-3 text-sm font-semibold text-[#0b1c28] disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
