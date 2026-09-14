import { Router } from "express";
import { z } from "zod";

import { cancelReservation, createReservation, getUserReservations } from "../lib/reservation-store.js";

const router = Router();

const reserveSchema = z.object({
  eventId: z.string().min(1, "Event ID is required"),
  ticketCount: z.number().int().min(1, "At least 1 ticket is required").optional().default(1)
});

// Create a reservation for logged-in user
router.post("/", async (req, res) => {
  const payload = reserveSchema.parse(req.body);

  try {
    const reservation = await createReservation({
      userId: req.auth!.sub,
      eventId: payload.eventId,
      ticketCount: payload.ticketCount
    });

    return res.status(201).json({
      message: "Reservation confirmed successfully",
      reservation
    });
  } catch (error: any) {
    if (error.message === "EVENT_NOT_FOUND") {
      return res.status(404).json({ message: "Event not found" });
    }
    if (error.message === "CAPACITY_FULL") {
      return res.status(400).json({ message: "Sorry, this event is fully booked" });
    }
    if (error.message === "DUPLICATE_RESERVATION") {
      return res.status(409).json({ message: "You already have an active reservation for this event" });
    }
    throw error;
  }
});

// Get user's own reservations
router.get("/my-reservations", async (req, res) => {
  const reservations = await getUserReservations(req.auth!.sub);
  return res.json(reservations);
});

// Cancel a reservation
router.delete("/:id", async (req, res) => {
  const reservationId = req.params.id as string;
  try {
    const cancelled = await cancelReservation(reservationId, req.auth!.sub);
    return res.json({
      message: "Reservation cancelled successfully",
      reservation: cancelled
    });
  } catch (error: any) {
    if (error.message === "RESERVATION_NOT_FOUND") {
      return res.status(404).json({ message: "Reservation not found" });
    }
    if (error.message === "UNAUTHORIZED") {
      return res.status(403).json({ message: "You cannot cancel this reservation" });
    }
    throw error;
  }
});

export default router;
