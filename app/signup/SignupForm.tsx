"use client";

import { useActionState } from "react";
import { signup } from "@/lib/actions/auth";

export default function SignupForm() {
  const [state, formAction, pending] = useActionState(signup, undefined);

  if (state?.success) {
    return (
      <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
        {state.message}
      </p>
    );
  }

  return (
    <form action={formAction} className="flex max-w-sm flex-col gap-4">
      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        className="rounded-lg border border-black/[.08] bg-background px-3 py-2 text-black dark:border-white/[.145] dark:bg-zinc-900 dark:text-zinc-50"
      />
      <input
        name="password"
        type="password"
        placeholder="Password (min. 8 characters)"
        required
        minLength={8}
        className="rounded-lg border border-black/[.08] bg-background px-3 py-2 text-black dark:border-white/[.145] dark:bg-zinc-900 dark:text-zinc-50"
      />
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="flex h-11 w-fit items-center justify-center rounded-full bg-[#71be41] px-6 text-sm font-medium text-white transition-colors hover:bg-[#5da032] disabled:opacity-50"
      >
        {pending ? "Signing up…" : "Sign Up"}
      </button>
    </form>
  );
}
