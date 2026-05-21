"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, ShieldCheck, Sparkles } from "lucide-react";

import { cities } from "@/lib/data";

export function HeroBooking() {
  return (
    <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
      <div className="space-y-8 rounded-[36px] border border-white/10 bg-gradient-to-br from-white/8 to-white/0 p-8 shadow-panel backdrop-blur-xl sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm text-accent">
          <Sparkles className="h-4 w-4" />
          Premium car rental in Morocco
        </div>
        <div className="space-y-5">
          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Rent premium cars in Morocco.
            <span className="block text-zinc-400">Fast. Secure. Luxury.</span>
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-400">
            From executive sedans to iconic performance cars, reserve in under a minute with concierge delivery,
            instant confirmation, and contract-ready checkout.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-300">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <ShieldCheck className="h-4 w-4 text-accent" />
            Verified drivers
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <MapPin className="h-4 w-4 text-accent" />
            Airport delivery
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <CalendarDays className="h-4 w-4 text-accent" />
            Flexible schedules
          </span>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="rounded-[32px] border border-white/10 bg-black/60 p-6 shadow-glow backdrop-blur-xl"
      >
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Quick Booking</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Reserve in less than 1 minute</h2>
        </div>
        <form className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-zinc-300">
              Pickup city
              <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent">
                {cities.map((city) => (
                  <option key={city} className="bg-panel" value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-zinc-300">
              Car category
              <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent">
                <option className="bg-panel">Luxury SUV</option>
                <option className="bg-panel">Performance</option>
                <option className="bg-panel">Executive</option>
                <option className="bg-panel">Family Luxury</option>
              </select>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-zinc-300">
              Pickup date
              <input type="date" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
            <label className="space-y-2 text-sm text-zinc-300">
              Return date
              <input type="date" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-accent" />
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300">
              <input type="checkbox" className="h-4 w-4 accent-accent" />
              Airport delivery
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300">
              <input type="checkbox" className="h-4 w-4 accent-accent" />
              Driver option
            </label>
          </div>
          <Link
            href="/reserve"
            className="inline-flex w-full items-center justify-center rounded-full bg-accent px-4 py-4 text-sm font-semibold text-black transition hover:scale-[1.02]"
          >
            Search premium cars
          </Link>
        </form>
      </motion.div>
    </section>
  );
}
