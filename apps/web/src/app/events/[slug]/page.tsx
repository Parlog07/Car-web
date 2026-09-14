import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bookmark, Calendar, CheckCircle2, Clock, Globe, MapPin, ShieldCheck, Ticket, Users } from "lucide-react";

import { mockEvents, type EventItem } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { EventReservationModal } from "@/components/event-reservation-modal";

async function getEventData(slug: string): Promise<EventItem | null> {
  try {
    const res = await fetch(`http://localhost:4000/api/events/${slug}`, {
      cache: "no-store"
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Fall back to mock lookup
  }
  const match = mockEvents.find((e) => e.slug === slug || e.id === slug);
  return match || null;
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventData(slug);

  if (!event) {
    notFound();
  }

  const startDate = new Date(event.startDate).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const startTime = new Date(event.startDate).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit"
  });

  const endTime = new Date(event.endDate).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit"
  });

  const isSoldOut = event.availableSpots <= 0;
  const spotsPercentage = Math.round(((event.capacity - event.availableSpots) / event.capacity) * 100);

  return (
    <div className="space-y-10">
      <Link href="/events" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition">
        <ArrowLeft className="h-4 w-4 text-accent" />
        Back to Event Catalog
      </Link>

      {/* Main Cover & Header Grid */}
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-6">
          <div className="relative h-80 sm:h-[420px] w-full overflow-hidden rounded-[32px] border border-white/10 bg-black/40 shadow-2xl">
            <Image
              src={event.thumbnailUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"}
              alt={event.title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute left-6 top-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-accent px-4 py-1.5 text-xs font-extrabold text-black shadow-lg">
                {event.category?.name || "Event"}
              </span>
              {event.isVirtual && (
                <span className="rounded-full border border-sky-400/30 bg-sky-500/20 px-4 py-1.5 text-xs font-semibold text-sky-200 backdrop-blur-md">
                  Virtual Event
                </span>
              )}
            </div>
          </div>

          {/* Additional Gallery Thumbnails */}
          {event.imageUrls && event.imageUrls.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {event.imageUrls.map((img, idx) => (
                <div key={idx} className="relative h-24 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                  <Image src={img} alt={`Gallery ${idx + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Sticky Reservation Box */}
        <div className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-2xl shadow-glow">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Ticket Information</span>
            <span className="text-2xl font-extrabold text-white">
              {Number(event.price) === 0 ? "FREE" : formatCurrency(Number(event.price))}
            </span>
          </div>

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white leading-tight">
              {event.title}
            </h1>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              {event.shortDescription}
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-white/5 bg-black/40 p-5 text-sm">
            <div className="flex items-center gap-3 text-zinc-300">
              <Calendar className="h-5 w-5 text-accent shrink-0" />
              <div>
                <p className="font-semibold text-white">{startDate}</p>
                <p className="text-xs text-zinc-400">{startTime} - {endTime}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-zinc-300">
              <MapPin className="h-5 w-5 text-accent shrink-0" />
              <div>
                <p className="font-semibold text-white">{event.venueName}</p>
                <p className="text-xs text-zinc-400">{event.location}</p>
              </div>
            </div>

            {event.isVirtual && event.virtualLink && (
              <div className="flex items-center gap-3 text-zinc-300">
                <Globe className="h-5 w-5 text-sky-400 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Online Access</p>
                  <p className="text-xs text-sky-300 underline truncate">{event.virtualLink}</p>
                </div>
              </div>
            )}
          </div>

          {/* Capacity Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-zinc-400">Available Capacity</span>
              <span className={isSoldOut ? "text-rose-400 font-bold" : "text-white"}>
                {isSoldOut ? "Sold Out" : `${event.availableSpots} of ${event.capacity} spots left`}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full transition-all duration-500 ${
                  isSoldOut ? "bg-rose-500" : "bg-gradient-to-r from-accent to-emerald-400"
                }`}
                style={{ width: `${Math.min(100, spotsPercentage)}%` }}
              />
            </div>
          </div>

          {/* Interactive Reservation Trigger */}
          <EventReservationModal event={event} />
        </div>
      </section>

      {/* Description & Agenda Details */}
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8 rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <div>
            <h2 className="text-2xl font-bold text-white">About This Event</h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 whitespace-pre-line">
              {event.description}
            </p>
          </div>

          {event.tags && event.tags.length > 0 && (
            <div className="space-y-3 pt-6 border-t border-white/10">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Topics & Tags</h3>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-zinc-300">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Organizer & Venue Card */}
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-black/40 p-7 backdrop-blur-xl">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Event Organizer</h3>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-accent font-bold text-xl">
                {event.organizer?.fullName?.charAt(0) || "O"}
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">{event.organizer?.fullName || "Verified Host"}</h4>
                <p className="text-xs text-zinc-400">{event.organizer?.email || "organizer@eventflow.com"}</p>
              </div>
            </div>
            {event.organizer?.bio && (
              <p className="mt-4 text-xs text-zinc-400 leading-relaxed italic">
                &quot;{event.organizer.bio}&quot;
              </p>
            )}
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl space-y-4">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Venue Location</h3>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-white">{event.venueName}</h4>
                <p className="text-xs text-zinc-400 mt-1">{event.location}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-zinc-400 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
              Check-in requirements & digital barcode will be provided upon ticket confirmation.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
