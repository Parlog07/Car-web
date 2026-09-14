"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CalendarDays, Filter, MapPin, Search, ShieldCheck, Sparkles, Ticket } from "lucide-react";

import { eventCategories } from "@/lib/data";

export function HeroEvents() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [priceType, setPriceType] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    if (priceType !== "all") params.set("priceType", priceType);
    router.push(`/events?${params.toString()}`);
  };

  return (
    <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      <div className="space-y-8 rounded-[36px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8 shadow-2xl backdrop-blur-2xl sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent uppercase tracking-widest">
          <Sparkles className="h-4 w-4" />
          The Premier Event Discovery Platform
        </div>
        <div className="space-y-5">
          <h1 className="max-w-3xl text-5xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.1]">
            Unforgettable Live Experiences.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent via-emerald-300 to-teal-200 mt-2">
              Discovered & Reserved.
            </span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
            From tech summits & music festivals to gourmet dining masterclasses and startup forums. Book your tickets in under 60 seconds with instant confirmation.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-300">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-accent" />
            Verified Organizers
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur">
            <Ticket className="h-4 w-4 text-accent" />
            Instant Digital Tickets
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur">
            <CalendarDays className="h-4 w-4 text-accent" />
            Live Capacity Tracking
          </span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="rounded-[32px] border border-white/10 bg-black/70 p-7 shadow-glow backdrop-blur-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-accent font-bold">Quick Finder</p>
            <h2 className="mt-1 text-2xl font-bold text-white">Find Your Next Event</h2>
          </div>
          <div className="rounded-full bg-accent/10 p-3 text-accent">
            <Search className="h-5 w-5" />
          </div>
        </div>

        <form onSubmit={handleSearch} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              Search by Keyword / Venue
            </label>
            <div className="relative">
              <Search className="absolute left-4 top-3.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                placeholder="AI Summit, Festival, San Francisco, Miami..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent focus:bg-white/10"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-accent focus:bg-white/10"
              >
                <option value="" className="bg-panel text-white">All Categories</option>
                {eventCategories.map((cat) => (
                  <option key={cat.id} value={cat.slug} className="bg-panel text-white">
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Price Filter
              </label>
              <select
                value={priceType}
                onChange={(e) => setPriceType(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-accent focus:bg-white/10"
              >
                <option value="all" className="bg-panel text-white">All Prices</option>
                <option value="free" className="bg-panel text-white">Free Events</option>
                <option value="paid" className="bg-panel text-white">Paid Tickets</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 text-sm font-bold text-black transition hover:brightness-110 hover:scale-[1.01] shadow-lg shadow-accent/20"
          >
            <Filter className="h-4 w-4" />
            Explore Matching Events
          </button>
        </form>
      </motion.div>
    </section>
  );
}

export { HeroEvents as HeroBooking };
