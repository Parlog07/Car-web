import { Router } from "express";
import { z } from "zod";

import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { cars } from "../data/mock-data.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    items: cars,
    filters: ["price", "brand", "transmission", "fuelType", "seats", "category", "availability"],
    sorting: ["cheapest", "most premium", "newest", "popular"]
  });
});

router.get("/:id", (req, res) => {
  const car = cars.find((item) => item.id === req.params.id);

  if (!car) {
    return res.status(404).json({ message: "Car not found" });
  }

  return res.json(car);
});

router.post("/", requireAuth, requireAdmin, (req, res) => {
  const payload = z
    .object({
      brand: z.string(),
      model: z.string(),
      year: z.number(),
      category: z.string(),
      pricePerDay: z.number(),
      mileage: z.string().optional(),
      transmission: z.string(),
      fuelType: z.string(),
      seats: z.number(),
      color: z.string().optional(),
      description: z.string().optional(),
      features: z.array(z.string()).optional(),
      insuranceDetails: z.string().optional(),
      depositAmount: z.number().optional(),
      status: z.enum(["available", "reserved", "maintenance"]),
      thumbnailUrl: z.string().url().optional(),
      imageUrls: z.array(z.string().url()).optional()
    })
    .parse(req.body);

  return res.status(201).json({
    id: crypto.randomUUID(),
    ...payload
  });
});

export default router;
