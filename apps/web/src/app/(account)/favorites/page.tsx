"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Sparkles, Ticket } from "lucide-react";
import { EventCard } from "@/components/event-card";
import { mockEvents, type EventItem } from "@/lib/data";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadFavorites() {
      setIsLoading(true);
      try {
        const res = await fetch("/api/favorites");
        if (res.ok) {
          const data = await res.json();
          setFavorites(data);
        } else {
          setFavorites(mockEvents.slice(0, 2));
        }
      } catch {
        setFavorites(mockEvents.slice(0, 2));
      } finally {
        setIsLoading(false);
      }
    }
    loadFavorites();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Saved Bookmarks</p>
        <h1 className="mt-2 text-4xl font-extrabold text-white">Your Bookmarked Events</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Saved events ready for instant ticket reservation.
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-96 rounded-[28px] border border-white/10 bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[32px] border border-white/10 bg-white/5 p-12 text-center space-y-4">
          <Bookmark className="h-12 w-12 text-accent/40" />
          <div>
            <h3 className="text-2xl font-bold text-white">No Favorites Saved</h3>
            <p className="mt-2 text-sm text-zinc-400 max-w-md">
              Click the bookmark icon on any event card to add it to your personal shortlist.
            </p>
          </div>
          <Link
            href="/events"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-black hover:brightness-110"
          >
            Explore Events
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {favorites.map((evt) => (
            <EventCard key={evt.id} event={evt} />
          ))}
        </div>
      )}
    </div>
  );
}
