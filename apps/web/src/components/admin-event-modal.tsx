"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, X } from "lucide-react";
import { eventCategories, type EventItem } from "@/lib/data";

export function AdminEventModal({
  eventToEdit,
  isOpen,
  onClose
}: {
  eventToEdit?: EventItem | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const isEditing = Boolean(eventToEdit);

  const [title, setTitle] = useState(eventToEdit?.title || "");
  const [shortDescription, setShortDescription] = useState(eventToEdit?.shortDescription || "");
  const [description, setDescription] = useState(eventToEdit?.description || "");
  const [categoryId, setCategoryId] = useState(eventToEdit?.categoryId || eventCategories[0]?.id || "cat-1");
  const [location, setLocation] = useState(eventToEdit?.location || "");
  const [venueName, setVenueName] = useState(eventToEdit?.venueName || "");
  const [isVirtual, setIsVirtual] = useState(eventToEdit?.isVirtual || false);
  const [virtualLink, setVirtualLink] = useState(eventToEdit?.virtualLink || "");
  const [startDate, setStartDate] = useState(
    eventToEdit?.startDate ? new Date(eventToEdit.startDate).toISOString().slice(0, 16) : ""
  );
  const [endDate, setEndDate] = useState(
    eventToEdit?.endDate ? new Date(eventToEdit.endDate).toISOString().slice(0, 16) : ""
  );
  const [price, setPrice] = useState<number>(eventToEdit?.price ? Number(eventToEdit.price) : 0);
  const [capacity, setCapacity] = useState<number>(eventToEdit?.capacity || 100);
  const [thumbnailUrl, setThumbnailUrl] = useState(
    eventToEdit?.thumbnailUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"
  );
  const [tags, setTags] = useState<string>(eventToEdit?.tags ? eventToEdit.tags.join(", ") : "");
  const [status, setStatus] = useState<"PUBLISHED" | "DRAFT" | "CANCELLED" | "COMPLETED">(
    eventToEdit?.status || "PUBLISHED"
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const tagArray = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title,
      shortDescription,
      description,
      categoryId,
      location,
      venueName,
      isVirtual,
      virtualLink: isVirtual ? virtualLink : undefined,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
      price: Number(price),
      capacity: Number(capacity),
      thumbnailUrl,
      imageUrls: [thumbnailUrl],
      tags: tagArray,
      status
    };

    try {
      const url = isEditing ? `/api/events/${eventToEdit!.id}` : "/api/events";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Failed to save event.");
      } else {
        onClose();
        router.refresh();
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overflow-y-auto">
      <div className="relative my-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[32px] border border-white/10 bg-panel p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/5 p-2 text-zinc-400 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Organizer Control</span>
          <h2 className="mt-1 text-2xl font-extrabold text-white">
            {isEditing ? "Edit Event Details" : "Create New Event"}
          </h2>
        </div>

        {errorMsg && (
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs font-semibold text-rose-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300">Event Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. AI & Cloud Architecture Summit 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300">Category *</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
              >
                {eventCategories.map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-panel text-white">
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300">Status *</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
              >
                <option value="PUBLISHED" className="bg-panel text-white">PUBLISHED</option>
                <option value="DRAFT" className="bg-panel text-white">DRAFT</option>
                <option value="CANCELLED" className="bg-panel text-white">CANCELLED</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300">Short Summary *</label>
            <input
              type="text"
              required
              placeholder="Catchy single sentence description..."
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300">Detailed Description *</label>
            <textarea
              rows={4}
              required
              placeholder="Full event overview, keynotes, schedule, speakers..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300">Venue Name *</label>
              <input
                type="text"
                required
                placeholder="Convention Center / Mainstage"
                value={venueName}
                onChange={(e) => setVenueName(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300">City / Location *</label>
              <input
                type="text"
                required
                placeholder="San Francisco, CA"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300">Start Date & Time *</label>
              <input
                type="datetime-local"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300">End Date & Time *</label>
              <input
                type="datetime-local"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300">Ticket Price ($ USD) *</label>
              <input
                type="number"
                min="0"
                step="0.01"
                required
                placeholder="0 for Free"
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300">Capacity (Spots) *</label>
              <input
                type="number"
                min="1"
                required
                placeholder="500"
                value={capacity}
                onChange={(e) => setCapacity(parseInt(e.target.value) || 1)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300">Thumbnail Image URL *</label>
            <input
              type="url"
              required
              placeholder="https://images.unsplash.com/..."
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300">Tags (comma separated)</label>
            <input
              type="text"
              placeholder="AI, Machine Learning, Cloud, Developer"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-white/10 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-full bg-accent py-3.5 text-sm font-extrabold text-black hover:brightness-110 disabled:opacity-50"
            >
              {isSubmitting ? "Saving Event..." : isEditing ? "Update Event" : "Create Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
