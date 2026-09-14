import "dotenv/config";

export const env = {
  port: Number(process.env.PORT ?? 4000),
  jwtSecret: process.env.JWT_SECRET ?? "change-me-in-production",
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:3000",
  isProduction: process.env.NODE_ENV === "production",
  adminEmail: process.env.ADMIN_EMAIL ?? "admin@premier-rentals.com",
  adminPassword: process.env.ADMIN_PASSWORD ?? "Admin12345!",
  adminFullName: process.env.ADMIN_FULL_NAME ?? "Platform Administrator",
  adminPhone: process.env.ADMIN_PHONE ?? "+212600000000"
};
