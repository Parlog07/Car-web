import { CalendarRange, FileCheck2, Receipt, UsersRound, Wallet } from "lucide-react";

import { RevenueChart } from "@/components/revenue-chart";
import { adminStats, reservationBoard } from "@/lib/data";

const statusStyles: Record<string, string> = {
  Available: "bg-emerald-500/15 text-emerald-300",
  Reserved: "bg-rose-500/15 text-rose-200",
  "Ending soon": "bg-amber-500/15 text-amber-200",
  Maintenance: "bg-zinc-500/20 text-zinc-300"
};

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-accent">Admin panel</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Premium fleet management with SaaS-level clarity</h1>
          <p className="mt-3 max-w-3xl text-zinc-400">
            Designed for fast operations: clean metrics, reservation control, calendar awareness, pricing visibility, contracts, invoices, and expense tracking in one place.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300">Search everywhere • Bulk actions • Smart filters</div>
      </div>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {adminStats.map((stat) => (
          <div key={stat.label} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">{stat.label}</p>
            <h2 className="mt-4 text-4xl font-semibold text-white">{stat.value}</h2>
            <p className="mt-2 text-sm text-zinc-400">{stat.trend}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Analytics</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Revenue and reservation momentum</h2>
            </div>
            <div className="rounded-full bg-accent/10 px-4 py-2 text-sm text-accent">Monthly view</div>
          </div>
          <div className="mt-6">
            <RevenueChart />
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-black/35 p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Core modules</p>
          <div className="mt-5 space-y-4">
            {[
              { icon: CalendarRange, title: "Reservation calendar", text: "Daily, weekly, and monthly visibility with conflicts and ending-soon logic." },
              { icon: UsersRound, title: "User management", text: "Suspend, ban, inspect spend history, and review reservation behavior." },
              { icon: FileCheck2, title: "Contracts & invoices", text: "PDF-ready documents generated directly from reservation metadata." },
              { icon: Wallet, title: "Expenses & profit", text: "Maintenance, insurance, taxes, and profitability tracked with clean analytics." }
            ].map((item) => (
              <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                <item.icon className="h-5 w-5 text-accent" />
                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-3">
            <CalendarRange className="h-5 w-5 text-accent" />
            <h2 className="text-2xl font-semibold text-white">Reservation board</h2>
          </div>
          <div className="mt-6 space-y-3">
            {reservationBoard.map((item) => (
              <div key={item.car} className="flex items-center justify-between rounded-[24px] border border-white/10 bg-black/25 px-4 py-4">
                <div>
                  <p className="font-medium text-white">{item.car}</p>
                  <p className="text-sm text-zinc-400">{item.window}</p>
                </div>
                <span className={`rounded-full px-4 py-2 text-sm ${statusStyles[item.status]}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-black/35 p-6">
          <div className="flex items-center gap-3">
            <Receipt className="h-5 w-5 text-accent" />
            <h2 className="text-2xl font-semibold text-white">Operational checklist</h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "Add / edit / delete cars",
              "Dynamic pricing and discounts",
              "Approve, reject, cancel reservations",
              "Payment status tracking",
              "PDF invoice export",
              "PDF contract generation",
              "Expense categories and analytics",
              "Notification triggers"
            ].map((item) => (
              <div key={item} className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-zinc-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
