"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { webEnv } from "@/lib/env";

export function LogoutButton({ redirectTo, className }: { redirectTo: string; className?: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      className={className}
      disabled={isPending}
      onClick={() => {
        startTransition(async () => {
          await fetch(`${webEnv.apiBaseUrl}/api/auth/logout`, {
            method: "POST",
            credentials: "include"
          });

          router.refresh();
          window.location.href = redirectTo;
        });
      }}
    >
      {isPending ? "Signing out..." : "Sign out"}
    </button>
  );
}
