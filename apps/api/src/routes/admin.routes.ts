import { Router } from "express";

import { cars, expenses, reservations, users } from "../data/mock-data.js";

const router = Router();

router.get("/dashboard", (_req, res) => {
  res.json({
    totalCars: cars.length,
    availableCars: cars.filter((car) => car.status === "available").length,
    reservedCars: cars.filter((car) => car.status === "reserved").length,
    revenue: 42000,
    monthlyReservations: 98,
    activeClients: users.filter((user) => user.role === "client").length,
    recentReservations: reservations,
    monthlyExpenses: expenses.reduce((total, expense) => total + expense.amount, 0)
  });
});

router.get("/calendar", (_req, res) => {
  res.json({
    views: ["daily", "weekly", "monthly"],
    colors: {
      available: "green",
      reserved: "red",
      endingSoon: "yellow"
    },
    reservations
  });
});

router.get("/expenses", (_req, res) => {
  const monthlyExpenses = expenses.reduce((total, expense) => total + expense.amount, 0);

  res.json({
    items: expenses,
    analytics: {
      monthlyExpenses,
      profitEstimate: 42000 - monthlyExpenses
    }
  });
});

export default router;
