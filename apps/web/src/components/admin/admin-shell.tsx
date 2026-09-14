import Link from "next/link";
import { BarChart3, CalendarRange, CarFront, FileText, LayoutDashboard, Receipt, Settings, UsersRound, Wallet } from "lucide-react";

import type { SessionUser } from "@/lib/auth";
import { LogoutButton } from "@/components/auth/logout-button";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/cars", label: "Cars", icon: CarFront },
  { href: "/admin/reservations", label: "Reservations", icon: CalendarRange },
  { href: "/admin/calendar", label: "Calendar", icon: CalendarRange },
  { href: "/admin/clients", label: "Clients", icon: UsersRound },
  { href: "/admin/invoices", label: "Invoices", icon: Receipt },
  { href: "/admin/contracts", label: "Contracts", icon: FileText },
  { href: "/admin/expenses", label: "Expenses", icon: Wallet },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

export function AdminShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#06070a_0%,#090c12_45%,#06070a_100%)] px-4 py-6 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="rounded-[34px] border border-white/10 bg-[#0b1017] p-6 shadow-2xl shadow-black/30">
          <p className="text-sm uppercase tracking-[0.4em] text-accent">Admin system</p>
          <h1 className="mt-4 text-2xl font-semibold">Premier Rentals Ops</h1>
          <p className="mt-2 text-sm text-zinc-400">{user.email}</p>
          <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Active role</p>
            <p className="mt-2 text-lg font-medium text-white">{user.role}</p>
            <p className="mt-1 text-sm text-zinc-400">Dedicated back-office access only.</p>
          </div>
          <nav className="mt-6 space-y-3">
            {adminLinks.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:border-accent/40 hover:text-white">
                <item.icon className="h-4 w-4 text-accent" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6">
            <LogoutButton
              redirectTo="/admin/login"
              className="w-full rounded-full border border-white/10 bg-transparent px-4 py-3 text-sm text-zinc-300 transition hover:border-accent/40 hover:text-white"
            />
          </div>
        </aside>
        <main>{children}</main>
      </div>
    </div>
  );
}
