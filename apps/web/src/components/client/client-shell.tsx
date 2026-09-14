import Link from "next/link";
import { CalendarRange, Heart, LayoutDashboard, Settings } from "lucide-react";

import type { SessionUser } from "@/lib/auth";
import { LogoutButton } from "@/components/auth/logout-button";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/profile", label: "Profile", icon: Settings }
];

export function ClientShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#d4ff3f24,transparent_22%),linear-gradient(180deg,#050505_0%,#0d1117_45%,#050505_100%)] px-4 py-6 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-[34px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.4em] text-accent">Client area</p>
          <h1 className="mt-4 text-2xl font-semibold">{user.fullName}</h1>
          <p className="mt-2 text-sm text-zinc-400">{user.email}</p>
          <div className="mt-6 rounded-[24px] border border-white/10 bg-black/25 p-4">
            <div className="flex items-center gap-3">
              <CalendarRange className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm text-zinc-500">Account status</p>
                <p className="font-medium text-white">{user.status}</p>
              </div>
            </div>
          </div>
          <nav className="mt-6 space-y-3">
            {links.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:border-accent/40 hover:text-white">
                <item.icon className="h-4 w-4 text-accent" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6">
            <LogoutButton
              redirectTo="/"
              className="w-full rounded-full border border-white/10 bg-transparent px-4 py-3 text-sm text-zinc-300 transition hover:border-accent/40 hover:text-white"
            />
          </div>
        </aside>
        <main>{children}</main>
      </div>
    </div>
  );
}
