import Link from "next/link";
import { headers } from "next/headers";
import { Bookmark, Calendar, CheckCircle2, MapPin, Ticket, User, XCircle } from "lucide-react";

import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { UserCancelTicketButton } from "@/components/user-cancel-ticket-button";

async function getMyReservations(cookieHeader: string) {
  try {
    const headerStore = await headers();
    const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
    const protocol = headerStore.get("x-forwarded-proto") ?? "http";
    const res = await fetch(`${protocol}://${host}/api/reservations/my-reservations`, {
      headers: { cookie: cookieHeader },
      cache: "no-store"
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // fallback empty array
  }
  return [];
}

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const headerStore = await headers();
  const cookieHeader = headerStore.get("cookie") || "";
  const reservations = await getMyReservations(cookieHeader);

  const activeReservations = reservations.filter((r: any) => r.status !== "CANCELLED");
  const cancelledReservations = reservations.filter((r: any) => r.status === "CANCELLED");

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Attendee Dashboard</p>
          <h1 className="mt-2 text-4xl font-extrabold text-white">Welcome back, {user.fullName}!</h1>
          <p className="mt-2 text-sm text-zinc-400">
            View your active ticket passes, reservation history, and saved event bookmarks.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/profile"
            className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
          >
            Edit Profile
          </Link>
          <Link
            href="/events"
            className="rounded-full bg-accent px-5 py-2.5 text-xs font-extrabold text-black transition hover:brightness-110"
          >
            Browse More Events
          </Link>
        </div>
      </div>

      <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        {/* User Card & Stats */}
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-2xl space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 text-accent font-bold text-2xl">
                {user.fullName.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{user.fullName}</h3>
                <p className="text-xs text-zinc-400">{user.email}</p>
                <span className="mt-2 inline-block rounded-full bg-accent/15 px-3 py-1 text-[10px] font-bold text-accent">
                  Role: {user.role}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <p className="text-zinc-500 uppercase tracking-wider font-semibold">Active Tickets</p>
                <p className="mt-2 text-2xl font-bold text-white">{activeReservations.length}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <p className="text-zinc-500 uppercase tracking-wider font-semibold">Status</p>
                <p className="mt-2 text-2xl font-bold text-emerald-400">{user.status}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reservations Roster */}
        <div className="space-y-6 rounded-[32px] border border-white/10 bg-black/50 p-7 backdrop-blur-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Your Event Passes</h2>
            <span className="text-xs font-semibold text-zinc-400">
              {reservations.length} Total Registered
            </span>
          </div>

          {reservations.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-10 text-center space-y-4">
              <Ticket className="h-10 w-10 text-accent/40" />
              <div>
                <h3 className="text-lg font-bold text-white">No Tickets Found</h3>
                <p className="mt-1 text-xs text-zinc-400">You haven&apos;t registered for any events yet.</p>
              </div>
              <Link
                href="/events"
                className="rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-black hover:brightness-110"
              >
                Find Events Now
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {reservations.map((res: any) => {
                const isCancelled = res.status === "CANCELLED";
                const event = res.event;
                const startDateStr = event?.startDate
                  ? new Date(event.startDate).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric"
                    })
                  : "Upcoming";

                return (
                  <div
                    key={res.id}
                    className={`rounded-2xl border p-5 transition ${
                      isCancelled ? "border-rose-500/20 bg-rose-500/5 opacity-70" : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="rounded-full border border-dashed border-accent/40 bg-accent/10 px-3 py-0.5 text-xs font-mono font-bold text-accent">
                            {res.reservationCode}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              isCancelled ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/20 text-emerald-300"
                            }`}
                          >
                            {res.status}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-white">
                          {event?.title || "Event Registration"}
                        </h3>
                        <p className="text-xs text-zinc-400">
                          {startDateStr} &bull; {event?.venueName || "Venue"}, {event?.location || "Location"}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        {!isCancelled && (
                          <UserCancelTicketButton reservationId={res.id} />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
