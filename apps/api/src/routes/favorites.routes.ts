import { Router } from "express";
import { getUserFavorites, toggleFavorite } from "../lib/favorite-store.js";

const router = Router();

router.get("/", async (req, res) => {
  const favorites = await getUserFavorites(req.auth!.sub);
  return res.json(favorites);
});

router.post("/:eventId", async (req, res) => {
  const eventId = req.params.eventId as string;
  try {
    const result = await toggleFavorite(req.auth!.sub, eventId);
    return res.json(result);
  } catch (error: any) {
    if (error.message === "EVENT_NOT_FOUND") {
      return res.status(404).json({ message: "Event not found" });
    }
    throw error;
  }
});

export default router;
