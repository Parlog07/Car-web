import Link from "next/link";
import { ArrowRight, BarChart3, CalendarClock, ShieldCheck, Sparkles, Star, Ticket } from "lucide-react";

import { EventCard } from "@/components/event-card";
import { HeroEvents } from "@/components/hero-events";
import { SectionHeading } from "@/components/section-heading";
import { eventCategories, mockEvents, reservationSteps, type EventItem } from "@/lib/data";

async function getFeaturedEvents(): Promise<EventItem[]> {
  try {
    const res = await fetch("http://localhost:4000/api/events", {
      cache: "no-store"
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    }
  } catch {
    // Fall back to static mock data if API is loading
  }
  return mockEvents;
}

export default async function HomePage() {
  const events = await getFeaturedEvents();

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <HeroEvents />

      {/* Categories Bar */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold">Explore Categories</p>
          <Link href="/events" className="text-xs font-semibold text-zinc-400 hover:text-white transition flex items-center gap-1">
            View All Categories <ArrowRight className="h-3.5 w-3.5 text-accent" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {eventCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/events?category=${cat.slug}`}
              className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 text-center transition hover:border-accent/40 hover:bg-white/10 group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent transition group-hover:scale-110 group-hover:bg-accent group-hover:text-black">
                <Ticket className="h-5 w-5" />
              </div>
              <span className="mt-3 text-xs font-semibold text-white group-hover:text-accent transition">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: CalendarClock,
            title: "Instant Ticket Issuance",
            text: "Reserve your place in under 60 seconds with digital confirmation codes and instant calendar sync."
          },
          {
            icon: ShieldCheck,
            title: "Verified Trust & Capacity",
            text: "Real-time spot counting prevents overbooking while identity verification guarantees legit organizer events."
          },
          {
            icon: BarChart3,
            title: "Organizer Control Center",
            text: "Complete analytics, attendee rosters, ticket sales tracking, and event editing tools for event hosts."
          }
        ].map((item) => (
          <div key={item.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:border-white/20 transition">
            <item.icon className="h-9 w-9 text-accent" />
            <h3 className="mt-5 text-xl font-bold text-white">{item.title}</h3>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </section>

      {/* Featured Events Grid */}
      <section className="space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Live Showcase"
            title="Featured Events & Conferences"
            description="Hand-curated summits, music festivals, design masterclasses, and networking forums with real-time ticket availability."
          />
          <Link href="/events" className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent transition">
            Explore All Events
            <ArrowRight className="h-4 w-4 text-accent" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {events.slice(0, 4).map((evt) => (
            <EventCard key={evt.id} event={evt} />
          ))}
        </div>
      </section>

      {/* How Reservation Works */}
      <section className="grid gap-8 rounded-[36px] border border-white/10 bg-white/5 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
        <SectionHeading
          eyebrow="Ticketing Flow"
          title="Designed to get you from discovery to ticket confirmation in under a minute"
          description="A friction-free reservation path: search by interest, pick ticket count, confirm attendee details, and manage your digital pass."
        />
        <div className="space-y-4">
          {reservationSteps.map((item) => (
            <div key={item.step} className="rounded-[28px] border border-white/10 bg-black/40 p-6">
              <div className="text-xs font-bold uppercase tracking-[0.3em] text-accent">{item.step}</div>
              <h3 className="mt-2 text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Organizer & Admin Banner */}
      <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[36px] border border-white/10 bg-gradient-to-br from-accent/15 via-white/5 to-transparent p-8 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Hosting an Event?</p>
          <h2 className="mt-4 max-w-xl text-3xl font-extrabold text-white sm:text-4xl">
            A SaaS-grade control center for event creation, capacity control, and attendee ticketing.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300">
            Organizers and platform staff get real-time statistics, attendee rosters, ticket sales charts, publish/unpublish toggles, and event management without clutter.
          </p>
          <Link
            href="/admin"
            className="mt-8 inline-flex items-center rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-black transition hover:brightness-110 hover:scale-[1.02] shadow-lg shadow-accent/20"
          >
            Open Admin Control Center
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
        <div className="rounded-[36px] border border-white/10 bg-black/50 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-300">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-6 text-2xl font-semibold leading-relaxed text-white">
              “EventFlow transformed our tech conference ticketing. The instant confirmation and live spot counter give our attendees total confidence.”
            </blockquote>
          </div>
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.25em] text-accent font-bold">Global Tech Summit Operations</p>
            <p className="text-xs text-zinc-500 mt-1">San Francisco, CA</p>
          </div>
        </div>
      </section>
    </div>
  );
}
