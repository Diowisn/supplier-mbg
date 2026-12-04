"use client";

import { LogOut } from "lucide-react";
import { logoutAction } from "@/modules/auth/auth.actions";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink-soft transition hover:bg-red-50 hover:text-red-600"
      >
        <LogOut className="size-[18px]" />
        Keluar
      </button>
    </form>
  );
}
