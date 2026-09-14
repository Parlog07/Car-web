"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Bookmark, Calendar, MapPin, Ticket, Users } from "lucide-react";

import { type EventItem } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export function EventCard({ event }: { event: EventItem }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  const formattedDate = new Date(event.startDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  const priceDisplay = Number(event.price) === 0 ? "FREE" : formatCurrency(Number(event.price));

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiking(true);
    try {
      const res = await fetch(`/api/favorites/${event.id}`, { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setIsFavorited(data.favorited);
      } else {
        setIsFavorited(!isFavorited);
      }
    } catch {
      setIsFavorited(!isFavorited);
    } finally {
      setIsLiking(false);
    }
  };

  const isSoldOut = event.availableSpots <= 0;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="group relative flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-panel shadow-panel"
    >
      <div className="relative h-60 w-full overflow-hidden bg-black/40">
        <Image
          src={event.thumbnailUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent/90 px-3 py-1 text-xs font-bold text-black backdrop-blur-md">
            {event.category?.name || "Event"}
          </span>
          {event.isVirtual ? (
            <span className="rounded-full border border-sky-400/30 bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-200 backdrop-blur-md">
              Virtual Event
            </span>
          ) : (
            <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-medium text-zinc-300 backdrop-blur-md">
              In-Person
            </span>
          )}
        </div>

        <button
          onClick={toggleFavorite}
          disabled={isLiking}
          className={`absolute right-4 top-4 rounded-full border border-white/10 p-2.5 backdrop-blur-md transition ${
            isFavorited ? "bg-accent text-black" : "bg-black/40 text-white hover:bg-white/20"
          }`}
          title="Save event"
        >
          <Bookmark className={`h-4 w-4 ${isFavorited ? "fill-current" : ""}`} />
        </button>

        <div className="absolute bottom-3 left-4 flex items-center gap-2 text-xs font-medium text-white/90">
          <Calendar className="h-3.5 w-3.5 text-accent" />
          <span>{formattedDate}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            <span className="truncate">{event.venueName}, {event.location}</span>
          </div>
          <h3 className="mt-2 text-xl font-bold leading-snug text-white transition group-hover:text-accent">
            {event.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-zinc-400">
            {event.shortDescription}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-xs text-zinc-300">
            <div className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-accent" />
              <span>
                {isSoldOut ? (
                  <span className="font-semibold text-rose-400">Sold Out</span>
                ) : (
                  <span>
                    <strong className="text-white">{event.availableSpots}</strong> / {event.capacity} spots left
                  </span>
                )}
              </span>
            </div>
            <div className="font-semibold text-white">
              {priceDisplay}
            </div>
          </div>

          <div className="flex gap-2">
            <Link
              href={`/reserve?event=${event.slug}`}
              className={`flex-1 rounded-full px-4 py-2.5 text-center text-sm font-bold transition ${
                isSoldOut
                  ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                  : "bg-accent text-black hover:brightness-110"
              }`}
            >
              <Ticket className="mr-1.5 inline h-4 w-4" />
              {isSoldOut ? "Full" : "Reserve Ticket"}
            </Link>
            <Link
              href={`/events/${event.slug}`}
              className="inline-flex items-center justify-center rounded-full border border-white/10 px-3.5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Details
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export { EventCard as CarCard };
