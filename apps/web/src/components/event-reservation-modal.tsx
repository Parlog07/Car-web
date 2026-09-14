"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, AlertCircle, Ticket, X } from "lucide-react";
import { type EventItem } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export function EventReservationModal({ event }: { event: EventItem }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [ticketCount, setTicketCount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<any | null>(null);

  const isSoldOut = event.availableSpots <= 0;
  const unitPrice = Number(event.price);
  const totalPrice = unitPrice * ticketCount;

  const handleReserve = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: event.id,
          ticketCount
        })
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 401) {
          router.push(`/login?redirect=/events/${event.slug}`);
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

  const closeModal = () => {
    setIsOpen(false);
    setErrorMsg(null);
    setConfirmation(null);
    if (confirmation) {
      router.refresh();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        disabled={isSoldOut}
        className={`w-full rounded-full py-4 text-center text-sm font-extrabold transition shadow-lg ${
          isSoldOut
            ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
            : "bg-accent text-black hover:brightness-110 hover:scale-[1.01] shadow-accent/20"
        }`}
      >
        {isSoldOut ? "Event Sold Out" : "Reserve Tickets Now"}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-lg overflow-hidden rounded-[32px] border border-white/10 bg-panel p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
            <button
              onClick={closeModal}
              className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/5 p-2 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {!confirmation ? (
              <form onSubmit={handleReserve} className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Ticket Checkout</span>
                  <h3 className="mt-1 text-2xl font-bold text-white">{event.title}</h3>
                  <p className="mt-1 text-xs text-zinc-400">{event.venueName}, {event.location}</p>
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs font-semibold text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {errorMsg}
                  </div>
                )}

                <div className="space-y-3 rounded-2xl border border-white/10 bg-black/40 p-4 text-sm">
                  <div className="flex items-center justify-between text-zinc-300">
                    <span>Ticket Price</span>
                    <span className="font-semibold text-white">
                      {unitPrice === 0 ? "FREE" : formatCurrency(unitPrice)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-zinc-300 font-medium">Quantity</label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/15"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-bold text-white">{ticketCount}</span>
                      <button
                        type="button"
                        onClick={() => setTicketCount(Math.min(event.availableSpots, ticketCount + 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/15"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-base font-bold text-white">
                    <span>Total Amount</span>
                    <span className="text-accent">
                      {totalPrice === 0 ? "FREE" : formatCurrency(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 rounded-full border border-white/10 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 rounded-full bg-accent py-3 text-sm font-extrabold text-black hover:brightness-110 disabled:opacity-50"
                  >
                    {isSubmitting ? "Confirming..." : "Confirm Ticket"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">Reservation Confirmed!</h3>
                  <p className="mt-1 text-xs text-zinc-400">Your ticket code has been generated</p>
                </div>

                <div className="rounded-2xl border border-dashed border-accent/40 bg-accent/10 p-5 text-center">
                  <p className="text-xs uppercase tracking-widest text-accent font-semibold">Reservation Code</p>
                  <p className="mt-2 text-2xl font-mono font-extrabold tracking-wider text-white">
                    {confirmation.reservationCode}
                  </p>
                </div>

                <div className="text-xs text-zinc-400 space-y-1">
                  <p><strong className="text-white">Event:</strong> {event.title}</p>
                  <p><strong className="text-white">Tickets:</strong> {confirmation.ticketCount || ticketCount}</p>
                  <p><strong className="text-white">Venue:</strong> {event.venueName}, {event.location}</p>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => {
                      closeModal();
                      router.push("/dashboard");
                    }}
                    className="flex-1 rounded-full bg-accent py-3 text-sm font-bold text-black hover:brightness-110"
                  >
                    View My Tickets
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
