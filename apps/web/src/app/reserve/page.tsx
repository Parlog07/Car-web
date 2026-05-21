import { Lock, ReceiptText, UserRoundCheck } from "lucide-react";

import { cars } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function ReservePage() {
  const featuredCar = cars[0]!;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-accent">Reservation flow</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Ultra-simple premium checkout</h1>
        <p className="mt-3 max-w-3xl text-zinc-400">
          The flow is structured around fast confirmation: schedule first, account second, final review third, then success state with invoice and contract access.
        </p>
      </div>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-6">
          <div className="rounded-[28px] border border-accent/20 bg-accent/5 p-5">
            <p className="text-sm uppercase tracking-[0.35em] text-accent">Step 1</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Choose dates and locations</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {["Pickup city", "Return city", "Pickup date", "Return date", "Airport delivery", "Driver option"].map((label) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 text-sm text-zinc-300">{label}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-black/20 p-5">
            <div className="flex items-center gap-3">
              <UserRoundCheck className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Step 2</p>
                <h2 className="text-2xl font-semibold text-white">Login or register</h2>
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {["Full name", "Email", "Phone number", "Password"].map((label) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-zinc-300">{label}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-black/20 p-5">
            <div className="flex items-center gap-3">
              <ReceiptText className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Step 3</p>
                <h2 className="text-2xl font-semibold text-white">Confirm reservation</h2>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm text-zinc-300">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Vehicle selected</span><span>{featuredCar.model}</span></div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Total days</span><span>4</span></div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Insurance</span><span>{featuredCar.insurance}</span></div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Deposit</span><span>{formatCurrency(featuredCar.deposit)}</span></div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-gradient-to-r from-white/10 to-transparent p-5">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Step 4</p>
                <h2 className="text-2xl font-semibold text-white">Reservation success</h2>
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {["Reservation ID: RES-2026-0412", "Download invoice", "Download contract", "Contact support"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 text-sm text-zinc-300">{item}</div>
              ))}
            </div>
          </div>
        </div>

        <aside className="rounded-[32px] border border-white/10 bg-black/40 p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-accent">Pricing summary</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">{featuredCar.brand} {featuredCar.model}</h2>
          <div className="mt-6 space-y-3 text-sm text-zinc-300">
            <div className="flex justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Daily rate</span><span>{formatCurrency(featuredCar.pricePerDay)}</span></div>
            <div className="flex justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Rental duration</span><span>4 days</span></div>
            <div className="flex justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Insurance</span><span>Included</span></div>
            <div className="flex justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Deposit</span><span>{formatCurrency(featuredCar.deposit)}</span></div>
            <div className="flex justify-between rounded-2xl border border-accent/20 bg-accent/10 px-4 py-4 text-base font-semibold text-white">
              <span>Final total</span>
              <span>{formatCurrency(featuredCar.pricePerDay * 4)}</span>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
