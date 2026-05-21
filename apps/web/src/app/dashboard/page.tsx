import { Bell, Download, Heart, Settings } from "lucide-react";

import { dashboardReservations } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-accent">Client dashboard</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">A premium account area for reservations, documents, and favorites</h1>
        </div>
        <div className="flex gap-3">
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300"><Bell className="mr-2 inline h-4 w-4 text-accent" />Notifications</div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300"><Settings className="mr-2 inline h-4 w-4 text-accent" />Profile settings</div>
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
          <h2 className="text-2xl font-semibold text-white">Profile summary</h2>
          <div className="mt-6 space-y-4 text-sm text-zinc-300">
            {["Name: Yassine El Idrissi", "Email: yassine@client.com", "Phone: +212 600 000 000", "Documents: License verified"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4">{item}</div>
            ))}
          </div>
          <div className="mt-6 rounded-[24px] border border-accent/20 bg-accent/10 p-5">
            <div className="flex items-center gap-3">
              <Heart className="h-5 w-5 text-accent" />
              <div>
                <h3 className="text-lg font-semibold text-white">Favorite vehicles</h3>
                <p className="text-sm text-zinc-300">3 saved cars ready for fast rebooking.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-black/35 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">My reservations</h2>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">Active • Upcoming • Past</div>
          </div>
          <div className="mt-6 space-y-4">
            {dashboardReservations.map((reservation) => (
              <div key={reservation.id} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">{reservation.id}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{reservation.car}</h3>
                    <p className="mt-2 text-sm text-zinc-400">{reservation.dates} • {reservation.location}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <span className="rounded-full bg-accent/10 px-4 py-2 text-sm text-accent">{reservation.status}</span>
                    <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300">{reservation.paymentStatus}</span>
                    <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300"><Download className="mr-2 inline h-4 w-4 text-accent" />Invoice</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
