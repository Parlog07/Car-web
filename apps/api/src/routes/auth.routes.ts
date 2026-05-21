import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";

import { env } from "../config/env.js";

const router = Router();

const registerSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(8),
  password: z.string().min(8)
});

router.post("/register", async (req, res) => {
  const payload = registerSchema.parse(req.body);
  const passwordHash = await bcrypt.hash(payload.password, 12);

  return res.status(201).json({
    message: "User registration scaffolded successfully",
    user: {
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      passwordHash
    }
  });
});

router.post("/login", (req, res) => {
  const payload = z.object({ email: z.string().email(), password: z.string().min(8) }).parse(req.body);

  const token = jwt.sign({ sub: payload.email, role: payload.email.includes("admin") ? "admin" : "client" }, env.jwtSecret, {
    expiresIn: "1d"
  });

  return res.json({
    token,
    session: {
      email: payload.email,
      role: payload.email.includes("admin") ? "admin" : "client"
    }
  });
});

export default router;
