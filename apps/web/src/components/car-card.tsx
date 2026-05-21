"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Users, Fuel, Gauge, ArrowUpRight } from "lucide-react";

import { type Car } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

const badgeStyles: Record<Car["availability"], string> = {
  Available: "bg-emerald-500/15 text-emerald-300",
  Reserved: "bg-amber-500/15 text-amber-200",
  Maintenance: "bg-rose-500/15 text-rose-200"
};

export function CarCard({ car }: { car: Car }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="overflow-hidden rounded-[28px] border border-white/10 bg-panel shadow-panel"
    >
      <div className="relative h-64 overflow-hidden">
        <Image src={car.heroImage} alt={`${car.brand} ${car.model}`} fill className="object-cover transition duration-500 hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${badgeStyles[car.availability]}`}>{car.availability}</span>
          <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-zinc-200">{car.category}</span>
        </div>
        <button className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/30 p-2 text-white backdrop-blur hover:bg-white/10">
          <Heart className="h-4 w-4" />
        </button>
      </div>
      <div className="space-y-5 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">{car.brand}</p>
            <h3 className="text-2xl font-semibold text-white">{car.model}</h3>
            <p className="text-sm text-zinc-400">{car.year} • {car.color}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-zinc-400">From</p>
            <p className="text-2xl font-semibold text-white">{formatCurrency(car.pricePerDay)}</p>
            <p className="text-xs text-zinc-500">per day</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 rounded-3xl border border-white/5 bg-white/5 p-4 text-sm text-zinc-300">
          <div className="flex items-center gap-2">
            <Gauge className="h-4 w-4 text-accent" />
            {car.transmission}
          </div>
          <div className="flex items-center gap-2">
            <Fuel className="h-4 w-4 text-accent" />
            {car.fuel}
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-accent" />
            {car.seats} seats
          </div>
        </div>
        <div className="flex gap-3">
          <Link
            href={`/reserve?car=${car.slug}`}
            className="flex-1 rounded-full bg-accent px-4 py-3 text-center text-sm font-semibold text-black transition hover:scale-[1.02]"
          >
            Quick reserve
          </Link>
          <Link
            href={`/cars/${car.slug}`}
            className="inline-flex items-center justify-center rounded-full border border-white/10 px-4 py-3 text-sm text-white transition hover:bg-white/10"
          >
            View details
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
