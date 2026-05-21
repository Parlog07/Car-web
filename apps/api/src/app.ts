import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";

import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";
import { requireAdmin, requireAuth } from "./middleware/auth.js";
import adminRoutes from "./routes/admin.routes.js";
import authRoutes from "./routes/auth.routes.js";
import carsRoutes from "./routes/cars.routes.js";
import documentsRoutes from "./routes/documents.routes.js";
import reservationsRoutes from "./routes/reservations.routes.js";
import usersRoutes from "./routes/users.routes.js";

export const app = express();

app.use(
  cors({
    origin: env.clientOrigin,
    credentials: true
  })
);
app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 150,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/cars", carsRoutes);
app.use("/api/reservations", requireAuth, reservationsRoutes);
app.use("/api/users", requireAuth, requireAdmin, usersRoutes);
app.use("/api/admin", requireAuth, requireAdmin, adminRoutes);
app.use("/api/documents", requireAuth, documentsRoutes);

app.use(errorHandler);
