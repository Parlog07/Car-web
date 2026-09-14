"use client";

import { Suspense, useEffect, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, Search, Sparkles, X } from "lucide-react";

import { EventCard } from "@/components/event-card";
import { SectionHeading } from "@/components/section-heading";
import { eventCategories, mockEvents, type EventItem } from "@/lib/data";

function EventsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  const initialQuery = searchParams.get("q") || "";
  const initialPriceType = searchParams.get("priceType") || "all";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceType, setPriceType] = useState(initialPriceType);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [, startTransition] = useTransition();

  useEffect(() => {
    async function fetchEvents() {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        if (query) params.set("q", query);
        if (selectedCategory) params.set("category", selectedCategory);
        if (priceType !== "all") params.set("priceType", priceType);

        const res = await fetch(`/api/events?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setEvents(data);
        } else {
          setEvents(filterMockEvents(query, selectedCategory, priceType));
        }
      } catch {
        setEvents(filterMockEvents(query, selectedCategory, priceType));
      } finally {
        setIsLoading(false);
      }
    }

    startTransition(() => {
      fetchEvents();
    });
  }, [query, selectedCategory, priceType]);

  function filterMockEvents(qStr: string, catStr: string, priceStr: string) {
    let list = [...mockEvents];
    if (catStr) {
      list = list.filter((e) => e.category?.slug === catStr || e.categoryId === catStr);
    }
    if (priceStr === "free") {
      list = list.filter((e) => Number(e.price) === 0);
    } else if (priceStr === "paid") {
      list = list.filter((e) => Number(e.price) > 0);
    }
    if (qStr) {
      const lower = qStr.toLowerCase();
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(lower) ||
          e.description.toLowerCase().includes(lower) ||
          e.location.toLowerCase().includes(lower) ||
          e.venueName.toLowerCase().includes(lower)
      );
    }
    return list;
  }

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory("");
    setPriceType("all");
  };

  const hasActiveFilters = Boolean(query || selectedCategory || priceType !== "all");

  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Event Catalog"
        title="Discover & Filter Upcoming Experiences"
        description="Filter by category, search by title or venue, and check real-time ticket availability."
      />

      <section className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
        <div className="grid gap-4 md:grid-cols-[1fr_240px_180px]">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by event title, location, or tag..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent focus:bg-white/10"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
          >
            <option value="" className="bg-panel text-white">All Categories</option>
            {eventCategories.map((cat) => (
              <option key={cat.id} value={cat.slug} className="bg-panel text-white">
                {cat.name}
              </option>
            ))}
          </select>

          <select
            value={priceType}
            onChange={(e) => setPriceType(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
          >
            <option value="all" className="bg-panel text-white">All Ticket Prices</option>
            <option value="free" className="bg-panel text-white">Free Admission</option>
            <option value="paid" className="bg-panel text-white">Paid Tickets</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5">
          <button
            onClick={() => setSelectedCategory("")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              selectedCategory === ""
                ? "bg-accent text-black"
                : "border border-white/10 bg-white/5 text-zinc-400 hover:text-white"
            }`}
          >
            All Categories
          </button>
          {eventCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(selectedCategory === cat.slug ? "" : cat.slug)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat.slug
                  ? "bg-accent text-black"
                  : "border border-white/10 bg-white/5 text-zinc-400 hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs text-rose-400 hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </section>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-96 rounded-[28px] border border-white/10 bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[32px] border border-white/10 bg-white/5 p-12 text-center">
          <Sparkles className="h-12 w-12 text-accent/40 mb-4" />
          <h3 className="text-2xl font-bold text-white">No Matching Events Found</h3>
          <p className="mt-2 text-sm text-zinc-400 max-w-md">
            We couldn&apos;t find any events matching your criteria. Try adjusting your search keywords or clearing your category filters.
          </p>
          <button
            onClick={clearFilters}
            className="mt-6 rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-black hover:brightness-110"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((evt) => (
            <EventCard key={evt.id} event={evt} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-zinc-400">Loading Catalog...</div>}>
      <EventsContent />
    </Suspense>
  );
}
