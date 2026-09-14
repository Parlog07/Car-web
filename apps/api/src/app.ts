import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";

import { env } from "./config/env.js";
import { getStorageMode } from "./lib/user-store.js";
import { requireAdmin, requireAuth } from "./middleware/auth.js";
import { errorHandler } from "./middleware/error-handler.js";
import adminRoutes from "./routes/admin.routes.js";
import authRoutes from "./routes/auth.routes.js";
import categoriesRoutes from "./routes/categories.routes.js";
import eventsRoutes from "./routes/events.routes.js";
import favoritesRoutes from "./routes/favorites.routes.js";
import reservationsRoutes from "./routes/reservations.routes.js";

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
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", storage: getStorageMode() });
});

app.use("/api/auth", authRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/reservations", requireAuth, reservationsRoutes);
app.use("/api/favorites", requireAuth, favoritesRoutes);
app.use("/api/admin", requireAuth, requireAdmin, adminRoutes);

app.use(errorHandler);
