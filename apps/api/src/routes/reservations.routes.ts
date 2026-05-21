import { Router } from "express";
import { z } from "zod";

import { reservations } from "../data/mock-data.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    items: reservations,
    statuses: ["pending", "confirmed", "active", "completed", "cancelled"]
  });
});

router.post("/", (req, res) => {
  const payload = z
    .object({
      carId: z.string(),
      pickupDate: z.string(),
      returnDate: z.string(),
      pickupLocation: z.string(),
      returnLocation: z.string(),
      insurance: z.string(),
      depositAmount: z.number(),
      totalPrice: z.number()
    })
    .parse(req.body);

  return res.status(201).json({
    id: `RES-${Date.now()}`,
    status: "pending",
    paymentStatus: "pending",
    ...payload
  });
});

router.patch("/:id/status", (req, res) => {
  const payload = z.object({ status: z.enum(["pending", "confirmed", "active", "completed", "cancelled"]) }).parse(req.body);

  return res.json({
    id: req.params.id,
    status: payload.status
  });
});

export default router;
