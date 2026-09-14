import type { NextFunction, Request, Response } from "express";
import { UserRole, UserStatus } from "@prisma/client";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { AUTH_COOKIE_NAME, type AuthTokenPayload } from "../lib/auth.js";
import { getUserById } from "../lib/user-store.js";

declare global {
  namespace Express {
    interface Request {
      auth?: AuthTokenPayload;
    }
  }
}

function getTokenFromRequest(req: Request) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return req.cookies[AUTH_COOKIE_NAME];
  }

  return authHeader.replace("Bearer ", "");
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = getTokenFromRequest(req);

  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret) as AuthTokenPayload;
    const user = await getUserById(payload.sub);

    if (!user) {
      return res.status(401).json({ message: "Session is no longer valid" });
    }

    if (user.status !== UserStatus.ACTIVE) {
      return res.status(403).json({ message: `Account is ${user.status.toLowerCase()}` });
    }

    req.auth = {
      sub: user.id,
      email: user.email,
      role: user.role,
      status: user.status
    };

    return next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.auth?.role !== UserRole.ADMIN) {
    return res.status(403).json({ message: "Admin access required" });
  }

  return next();
}

export function requireClient(req: Request, res: Response, next: NextFunction) {
  if (req.auth?.role !== UserRole.CLIENT) {
    return res.status(403).json({ message: "Client access required" });
  }

  return next();
}
