"use client";

import { usePathname } from "next/navigation";

import { SiteShell } from "@/components/site-shell";

const standalonePrefixes = ["/admin", "/dashboard", "/favorites", "/profile", "/login", "/register"];

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldUseStandaloneLayout = standalonePrefixes.some((prefix) => pathname.startsWith(prefix));

  if (shouldUseStandaloneLayout) {
    return <>{children}</>;
  }

  return <SiteShell>{children}</SiteShell>;
}
