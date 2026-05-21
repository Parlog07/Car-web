import Link from "next/link";
import { ArrowRight, BarChart3, CalendarClock, ShieldCheck, Star } from "lucide-react";

import { CarCard } from "@/components/car-card";
import { HeroBooking } from "@/components/hero-booking";
import { SectionHeading } from "@/components/section-heading";
import { cars, reservationSteps } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="space-y-20">
      <HeroBooking />

      <section className="grid gap-6 md:grid-cols-3">
        {[
          { icon: CalendarClock, title: "Instant reservation flow", text: "Dates, car, and delivery in a single elegant flow with contract-ready confirmation." },
          { icon: ShieldCheck, title: "Premium trust layer", text: "Identity-ready onboarding, secure sessions, deposits, and polished invoice generation." },
          { icon: BarChart3, title: "Fleet intelligence", text: "Revenue, reservation analytics, usage visibility, and calendar control for the admin team." }
        ].map((item) => (
          <div key={item.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <item.icon className="h-9 w-9 text-accent" />
            <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-zinc-400">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured fleet"
            title="High-end vehicles presented like a luxury storefront"
            description="Every vehicle card is designed for quick trust: availability, pricing, specs, reserve CTA, details, and favorites with minimal friction."
          />
          <Link href="/cars" className="inline-flex items-center gap-2 text-sm text-white">
            Explore full fleet
            <ArrowRight className="h-4 w-4 text-accent" />
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {cars.slice(0, 4).map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-[36px] border border-white/10 bg-white/5 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
        <SectionHeading
          eyebrow="Reservation flow"
          title="Designed to get a user from discovery to confirmation in under a minute"
          description="The checkout path reduces decisions, keeps totals visible, and makes account creation feel like part of the journey instead of a blocker."
        />
        <div className="space-y-4">
          {reservationSteps.map((item) => (
            <div key={item.step} className="rounded-[28px] border border-white/10 bg-black/30 p-6">
              <div className="text-sm uppercase tracking-[0.3em] text-accent">{item.step}</div>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-zinc-400">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[36px] border border-white/10 bg-gradient-to-br from-accent/10 to-transparent p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-accent">Admin excellence</p>
          <h2 className="mt-4 max-w-xl text-4xl font-semibold text-white">A SaaS-grade control center for fleet, pricing, contracts, invoices, and expenses.</h2>
          <p className="mt-4 max-w-xl text-zinc-400">
            Operators get clean tables, smart filters, bulk actions, reservation calendar views, usage visibility, and financial analytics without dashboard clutter.
          </p>
          <Link
            href="/admin"
            className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]"
          >
            Open admin preview
          </Link>
        </div>
        <div className="rounded-[36px] border border-white/10 bg-black/40 p-8">
          <div className="flex items-center gap-2 text-amber-300">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <blockquote className="mt-5 text-2xl font-medium leading-10 text-white">
            “Luxury booking should feel effortless. This platform makes the digital experience feel as premium as the car delivery.”
          </blockquote>
          <p className="mt-6 text-sm uppercase tracking-[0.25em] text-zinc-500">Operations Director • Casablanca</p>
        </div>
      </section>
    </div>
  );
}
