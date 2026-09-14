import { Router } from "express";
import { listCategories } from "../lib/category-store.js";

const router = Router();

router.get("/", async (_req, res) => {
  const categories = await listCategories();
  return res.json(categories);
});

export default router;
