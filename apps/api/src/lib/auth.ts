import type { CookieOptions, Response } from "express";
import { UserRole, UserStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { createUser, getUserByEmail, type AppUser } from "./user-store.js";

export const AUTH_COOKIE_NAME = "pr_auth";
export const ROLE_COOKIE_NAME = "pr_role";

export type AuthTokenPayload = {
  sub: string;
  email: string;
  role: UserRole;
  status: UserStatus;
};

const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: env.isProduction,
  path: "/",
  maxAge: 1000 * 60 * 60 * 24 * 7
};

const roleCookieOptions: CookieOptions = {
  httpOnly: false,
  sameSite: "lax",
  secure: env.isProduction,
  path: "/",
  maxAge: 1000 * 60 * 60 * 24 * 7
};

export function signAuthToken(user: Pick<AppUser, "id" | "email" | "role" | "status">) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
      status: user.status
    } satisfies AuthTokenPayload,
    env.jwtSecret,
    { expiresIn: "7d" }
  );
}

export function setAuthCookies(res: Response, token: string, role: UserRole) {
  res.cookie(AUTH_COOKIE_NAME, token, cookieOptions);
  res.cookie(ROLE_COOKIE_NAME, role, roleCookieOptions);
}

export function clearAuthCookies(res: Response) {
  res.clearCookie(AUTH_COOKIE_NAME, cookieOptions);
  res.clearCookie(ROLE_COOKIE_NAME, roleCookieOptions);
}

export async function verifyPassword(password: string, passwordHash: string) {
  return bcrypt.compare(password, passwordHash);
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export function sanitizeUser(user: Pick<AppUser, "id" | "fullName" | "email" | "phone" | "role" | "status" | "createdAt">) {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    status: user.status,
    createdAt: user.createdAt
  };
}

export async function ensureDefaultAdmin() {
  const adminEmail = env.adminEmail.toLowerCase();

  const existingAdmin = await getUserByEmail(adminEmail);

  if (existingAdmin) {
    return existingAdmin;
  }

  return createUser({
    fullName: env.adminFullName,
    email: adminEmail,
    phone: env.adminPhone,
    passwordHash: await hashPassword(env.adminPassword),
    role: UserRole.ADMIN,
    status: UserStatus.ACTIVE
  });
}
