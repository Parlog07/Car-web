import "dotenv/config";

export const env = {
  port: Number(process.env.PORT ?? 4000),
  jwtSecret: process.env.JWT_SECRET ?? "change-me-in-production",
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:3000"
};
