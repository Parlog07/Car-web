import { Router } from "express";
import { z } from "zod";
import { UserStatus } from "@prisma/client";

import { users } from "../data/mock-data.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    items: users
  });
});

router.patch("/:id/status", (req, res) => {
  const payload = z.object({ status: z.nativeEnum(UserStatus) }).parse(req.body);

  res.json({
    id: req.params.id,
    status: payload.status
  });
});

export default router;
