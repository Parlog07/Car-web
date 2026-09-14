"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Calendar, CheckCircle2, MapPin, ShieldCheck, Ticket } from "lucide-react";

import { mockEvents, type EventItem } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

function ReserveContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const eventSlugParam = searchParams.get("event") || "";

  const [events, setEvents] = useState<EventItem[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<string>("");
  const [ticketCount, setTicketCount] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<any | null>(null);

  useEffect(() => {
    async function loadEvents() {
      setIsLoading(true);
      try {
        const res = await fetch("/api/events");
        if (res.ok) {
          const data = await res.json();
          setEvents(data);
          if (data.length > 0) {
            const match = data.find((e: EventItem) => e.slug === eventSlugParam || e.id === eventSlugParam);
            setSelectedEventId(match ? match.id : (data[0]?.id ?? ""));
          }
        } else {
          setEvents(mockEvents);
          const match = mockEvents.find((e) => e.slug === eventSlugParam || e.id === eventSlugParam);
          setSelectedEventId(match ? match.id : (mockEvents[0]?.id ?? ""));
        }
      } catch {
        setEvents(mockEvents);
        const match = mockEvents.find((e) => e.slug === eventSlugParam || e.id === eventSlugParam);
        setSelectedEventId(match ? match.id : (mockEvents[0]?.id ?? ""));
      } finally {
        setIsLoading(false);
      }
    }
    loadEvents();
  }, [eventSlugParam]);

  const selectedEvent = events.find((e) => e.id === selectedEventId) || events[0];
  const unitPrice = selectedEvent ? Number(selectedEvent.price) : 0;
  const totalPrice = unitPrice * ticketCount;
  const isSoldOut = selectedEvent ? selectedEvent.availableSpots <= 0 : false;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: selectedEvent.id,
          ticketCount
        })
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 401) {
          router.push(`/login?redirect=/reserve?event=${selectedEvent.slug}`);
          return;
        }
        setErrorMsg(data.message || "Reservation failed. Please try again.");
      } else {
        setConfirmation(data.reservation);
      }
    } catch {
      setErrorMsg("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Ticket Reservation</p>
        <h1 className="mt-2 text-4xl font-extrabold text-white">Instant Event Checkout</h1>
        <p className="mt-2 max-w-3xl text-sm text-zinc-400">
          Select an event, choose your ticket quantity, and receive your digital access code instantly.
        </p>
      </div>

      {!confirmation ? (
        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-2xl shadow-panel">
            {errorMsg && (
              <div className="flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs font-semibold text-rose-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Select Event
                </label>
                <select
                  value={selectedEventId}
                  onChange={(e) => {
                    setSelectedEventId(e.target.value);
                    setTicketCount(1);
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-white outline-none transition focus:border-accent"
                >
                  {events.map((evt) => (
                    <option key={evt.id} value={evt.id} className="bg-panel text-white">
                      {evt.title} &mdash; {evt.location} ({Number(evt.price) === 0 ? "FREE" : formatCurrency(Number(evt.price))})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Ticket Quantity
                </label>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-5 py-3.5">
                  <span className="text-sm font-semibold text-white">Number of Tickets</span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/15"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-lg font-bold text-white">{ticketCount}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setTicketCount(
                          Math.min(selectedEvent ? selectedEvent.availableSpots : 10, ticketCount + 1)
                        )
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/15"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-zinc-300 space-y-2">
                <div className="flex items-center gap-2 text-accent font-semibold">
                  <ShieldCheck className="h-4 w-4" />
                  Official Event Partner Guaranteed
                </div>
                <p className="text-zinc-400">
                  Your ticket confirmation code will be saved in your Attendee Portal and can be presented at check-in.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSoldOut || isLoading}
                className={`w-full rounded-full py-4 text-center text-sm font-extrabold transition shadow-lg ${
                  isSoldOut
                    ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                    : "bg-accent text-black hover:brightness-110 hover:scale-[1.01] shadow-accent/20"
                }`}
              >
                {isSubmitting ? "Processing Reservation..." : isSoldOut ? "Event Sold Out" : "Confirm Ticket Reservation"}
              </button>
            </form>
          </div>

          {selectedEvent && (
            <aside className="space-y-6 rounded-[32px] border border-white/10 bg-black/50 p-7 backdrop-blur-2xl">
              <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={selectedEvent.thumbnailUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"}
                  alt={selectedEvent.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest font-bold text-accent">Order Summary</span>
                <h3 className="mt-1 text-2xl font-bold text-white">{selectedEvent.title}</h3>
              </div>

              <div className="space-y-3 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent" />
                  <span>
                    {new Date(selectedEvent.startDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric"
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent" />
                  <span>{selectedEvent.venueName}, {selectedEvent.location}</span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Price per ticket</span>
                  <span className="text-white font-semibold">
                    {unitPrice === 0 ? "FREE" : formatCurrency(unitPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Quantity</span>
                  <span className="text-white font-semibold">{ticketCount}</span>
                </div>
                <div className="flex justify-between rounded-2xl border border-accent/30 bg-accent/10 p-4 text-base font-extrabold text-white">
                  <span>Total Amount</span>
                  <span className="text-accent">
                    {totalPrice === 0 ? "FREE" : formatCurrency(totalPrice)}
                  </span>
                </div>
              </div>
            </aside>
          )}
        </section>
      ) : (
        <section className="mx-auto max-w-xl rounded-[36px] border border-white/10 bg-black/60 p-8 text-center shadow-2xl backdrop-blur-2xl space-y-6">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Ticket Confirmed</span>
            <h2 className="mt-2 text-3xl font-extrabold text-white">You&apos;re Going!</h2>
            <p className="mt-2 text-sm text-zinc-400">Your spot is reserved for {selectedEvent?.title}.</p>
          </div>

          <div className="rounded-2xl border border-dashed border-accent/40 bg-accent/10 p-6">
            <p className="text-xs uppercase tracking-widest text-accent font-bold">Ticket Code</p>
            <p className="mt-2 text-3xl font-mono font-extrabold tracking-wider text-white">
              {confirmation.reservationCode}
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-4 sm:flex-row">
            <Link
              href="/dashboard"
              className="flex-1 rounded-full bg-accent py-3.5 text-center text-sm font-extrabold text-black transition hover:brightness-110"
            >
              Go to My Tickets
            </Link>
            <Link
              href="/events"
              className="flex-1 rounded-full border border-white/10 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Browse More Events
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default function ReservePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-zinc-400">Loading Checkout...</div>}>
      <ReserveContent />
    </Suspense>
  );
}
