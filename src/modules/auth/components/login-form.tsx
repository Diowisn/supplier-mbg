"use client";

import { useActionState } from "react";
import { LockKeyhole, UserRound } from "lucide-react";
import { initialActionState } from "@/lib/action-state";
import { loginAction } from "../auth.actions";
import { SubmitButton } from "@/components/ui/submit-button";
import { Toast } from "@/components/ui/toast";

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialActionState);

  return (
    <form action={formAction} className="space-y-4">
      {state.status === "error" ? (
        <Toast key={state.message} type="error" message={state.message ?? "Terjadi kesalahan."} />
      ) : null}

      <div>
        <label htmlFor="username" className="admin-label">
          Username
        </label>
        <div className="relative">
          <UserRound className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft/50" />
          <input
            id="username"
            name="username"
            autoComplete="username"
            required
            className="admin-input pl-10"
            placeholder="admin"
          />
        </div>
      </div>

      <div>
        <label htmlFor="password" className="admin-label">
          Password
        </label>
        <div className="relative">
          <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft/50" />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="admin-input pl-10"
            placeholder="Masukkan password"
          />
        </div>
      </div>

      <SubmitButton
        className="mt-2 w-full py-3"
        pendingText="Memeriksa akses..."
      >
        Masuk ke panel admin
      </SubmitButton>
    </form>
  );
}
