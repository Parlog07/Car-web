import { Router } from "express";
import { EventStatus, UserRole } from "@prisma/client";
import { z } from "zod";

import { createEvent, deleteEvent, getEventByIdOrSlug, listEvents, updateEvent } from "../lib/event-store.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Public: Browse events with query filters
router.get("/", async (req, res) => {
  const { q, category, priceType, status, organizerId } = req.query;

  const events = await listEvents({
    q: typeof q === "string" ? q : undefined,
    category: typeof category === "string" ? category : undefined,
    priceType: priceType === "free" || priceType === "paid" ? priceType : "all",
    status: typeof status === "string" ? (status as EventStatus) : undefined,
    organizerId: typeof organizerId === "string" ? organizerId : undefined
  });

  return res.json(events);
});

// Public: Get single event by id or slug
router.get("/:idOrSlug", async (req, res) => {
  const idOrSlug = req.params.idOrSlug as string;
  const event = await getEventByIdOrSlug(idOrSlug);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  return res.json(event);
});

const createEventSchema = z.object({
  title: z.string().trim().min(3, "Title is required"),
  shortDescription: z.string().trim().min(10, "Short description is required"),
  description: z.string().trim().min(20, "Detailed description is required"),
  categoryId: z.string().min(1, "Category is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  location: z.string().trim().min(2, "Location is required"),
  venueName: z.string().trim().min(2, "Venue name is required"),
  isVirtual: z.boolean().optional(),
  virtualLink: z.string().optional(),
  price: z.number().min(0, "Price cannot be negative"),
  capacity: z.number().int().min(1, "Capacity must be at least 1"),
  thumbnailUrl: z.string().url("Valid thumbnail URL is required"),
  imageUrls: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  status: z.nativeEnum(EventStatus).optional()
});

// Protected: Create event (ORGANIZER or ADMIN)
router.post("/", requireAuth, async (req, res) => {
  if (req.auth!.role !== UserRole.ADMIN && req.auth!.role !== UserRole.ORGANIZER) {
    return res.status(403).json({ message: "Only organizers or admins can create events" });
  }

  const payload = createEventSchema.parse(req.body);

  const event = await createEvent({
    title: payload.title,
    shortDescription: payload.shortDescription,
    description: payload.description,
    categoryId: payload.categoryId,
    startDate: new Date(payload.startDate),
    endDate: new Date(payload.endDate),
    location: payload.location,
    venueName: payload.venueName,
    isVirtual: payload.isVirtual,
    virtualLink: payload.virtualLink,
    price: payload.price,
    capacity: payload.capacity,
    thumbnailUrl: payload.thumbnailUrl,
    imageUrls: payload.imageUrls,
    tags: payload.tags,
    status: payload.status,
    organizerId: req.auth!.sub
  });

  return res.status(201).json({
    message: "Event created successfully",
    event
  });
});

// Protected: Update event (ORGANIZER or ADMIN)
router.put("/:id", requireAuth, async (req, res) => {
  if (req.auth!.role !== UserRole.ADMIN && req.auth!.role !== UserRole.ORGANIZER) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const eventId = req.params.id as string;
  const existing = await getEventByIdOrSlug(eventId);
  if (!existing) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (req.auth!.role !== UserRole.ADMIN && existing.organizerId !== req.auth!.sub) {
    return res.status(403).json({ message: "You can only edit your own events" });
  }

  const payload = createEventSchema.partial().parse(req.body);

  const updated = await updateEvent(existing.id, {
    title: payload.title,
    shortDescription: payload.shortDescription,
    description: payload.description,
    categoryId: payload.categoryId,
    location: payload.location,
    venueName: payload.venueName,
    isVirtual: payload.isVirtual,
    virtualLink: payload.virtualLink,
    price: payload.price,
    capacity: payload.capacity,
    thumbnailUrl: payload.thumbnailUrl,
    imageUrls: payload.imageUrls,
    tags: payload.tags,
    status: payload.status,
    startDate: payload.startDate ? new Date(payload.startDate) : undefined,
    endDate: payload.endDate ? new Date(payload.endDate) : undefined
  });

  return res.json({
    message: "Event updated successfully",
    event: updated
  });
});

// Protected: Change status (publish / unpublish / cancel)
router.patch("/:id/status", requireAuth, async (req, res) => {
  if (req.auth!.role !== UserRole.ADMIN && req.auth!.role !== UserRole.ORGANIZER) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const eventId = req.params.id as string;
  const { status } = z.object({ status: z.nativeEnum(EventStatus) }).parse(req.body);

  const updated = await updateEvent(eventId, { status });
  if (!updated) {
    return res.status(404).json({ message: "Event not found" });
  }

  return res.json({
    message: `Event status updated to ${status}`,
    event: updated
  });
});

// Protected: Delete event
router.delete("/:id", requireAuth, async (req, res) => {
  if (req.auth!.role !== UserRole.ADMIN && req.auth!.role !== UserRole.ORGANIZER) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const eventId = req.params.id as string;
  const existing = await getEventByIdOrSlug(eventId);
  if (!existing) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (req.auth!.role !== UserRole.ADMIN && existing.organizerId !== req.auth!.sub) {
    return res.status(403).json({ message: "You can only delete your own events" });
  }

  await deleteEvent(existing.id);

  return res.json({ message: "Event deleted successfully" });
});

export default router;
