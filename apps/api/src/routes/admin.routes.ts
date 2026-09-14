import { Router } from "express";
import { UserStatus } from "@prisma/client";
import { z } from "zod";

import { listEvents } from "../lib/event-store.js";
import { listAllReservations } from "../lib/reservation-store.js";
import { listAllUsers, updateUserStatus } from "../lib/user-store.js";

const router = Router();

// GET /api/admin/stats
router.get("/stats", async (_req, res) => {
  const events = await listEvents();
  const reservations = await listAllReservations();
  const users = await listAllUsers();

  const now = new Date();
  const upcomingEvents = events.filter((e) => new Date(e.startDate) >= now);
  const completedEvents = events.filter((e) => new Date(e.endDate) < now);

  const totalTicketRevenue = reservations.reduce((acc, r: any) => acc + Number(r.totalAmount || 0), 0);

  const monthlyMap = new Map<string, { label: string; registrations: number; revenue: number }>();

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleString("default", { month: "short" });
    monthlyMap.set(key, { label, registrations: 0, revenue: 0 });
  }

  for (const r of reservations) {
    const rDate = new Date(r.createdAt);
    const key = `${rDate.getFullYear()}-${String(rDate.getMonth() + 1).padStart(2, "0")}`;
    if (monthlyMap.has(key)) {
      const item = monthlyMap.get(key)!;
      item.registrations += (r as any).ticketCount || 1;
      item.revenue += Number(r.totalAmount || 0);
    }
  }

  const revenueTrend = Array.from(monthlyMap.values());

  return res.json({
    summary: {
      totalEvents: events.length,
      upcomingEvents: upcomingEvents.length,
      completedEvents: completedEvents.length,
      totalReservations: reservations.length,
      totalUsers: users.length,
      totalRevenue: totalTicketRevenue
    },
    revenueTrend,
    recentReservations: reservations.slice(0, 8),
    recentEvents: events.slice(0, 6)
  });
});

// GET /api/admin/users
router.get("/users", async (_req, res) => {
  const users = await listAllUsers();
  return res.json(users);
});

// PATCH /api/admin/users/:id/status
router.patch("/users/:id/status", async (req, res) => {
  const userId = req.params.id as string;
  const { status } = z.object({ status: z.nativeEnum(UserStatus) }).parse(req.body);
  const updated = await updateUserStatus(userId, status);

  if (!updated) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.json({ message: `User status updated to ${status}`, user: updated });
});

// GET /api/admin/reservations
router.get("/reservations", async (_req, res) => {
  const reservations = await listAllReservations();
  return res.json(reservations);
});

export default router;
